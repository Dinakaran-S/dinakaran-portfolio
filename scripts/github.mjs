// Gets your public repos and your commits from the last 27 weeks.
// Run it with: npm run stats
import { readFile } from "node:fs/promises";
import { saveIfChanged } from "./save.mjs";

const FILE = new URL("../src/data/github.json", import.meta.url);
const API = process.env.GITHUB_API ?? "https://api.github.com";
const { username } = JSON.parse(await readFile(FILE, "utf8"));

const headers = { accept: "application/vnd.github+json" };
// GitHub Actions gives us a token. Without one, 60 requests an hour are allowed.
if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function get(path) {
  const response = await fetch(API + path, { headers });
  if (response.status === 409) return []; // a repo with no commits yet
  if (!response.ok) throw new Error(`GitHub answered ${response.status} for ${path}`);
  return response.json();
}

// A date like 2026-12-23, using Indian time
const toDay = (time) => new Date(time).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

const since = new Date(Date.now() - 27 * 7 * 24 * 60 * 60 * 1000).toISOString();
const repos = (await get(`/users/${username}/repos?per_page=100&sort=pushed`)).filter(
  (repo) => !repo.fork
);

const days = {};
for (const repo of repos) {
  if (repo.pushed_at < since) continue;

  for (let page = 1; ; page++) {
    const commits = await get(
      `/repos/${username}/${repo.name}/commits?author=${username}&since=${since}&per_page=100&page=${page}`
    );
    for (const { commit } of commits) {
      const day = toDay(commit.author.date);
      days[day] = (days[day] ?? 0) + 1;
    }
    if (commits.length < 100) break;
  }
}

const saved = await saveIfChanged(FILE, {
  username,
  updated: toDay(Date.now()),
  repos: repos.map((repo) => ({
    name: repo.name,
    language: repo.language ?? "Other",
    pushed: toDay(repo.pushed_at),
  })),
  days: Object.fromEntries(Object.entries(days).sort()),
});
console.log(saved ? "GitHub: saved new numbers." : "GitHub: nothing changed.");
