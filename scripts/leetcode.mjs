// Gets your latest public LeetCode stats and saves them for the website.
// Run it with: npm run stats
import { readFile } from "node:fs/promises";
import { saveIfChanged } from "./save.mjs";

const FILE = new URL("../src/data/leetcode.json", import.meta.url);
const { username } = JSON.parse(await readFile(FILE, "utf8"));

const query = `
  query ($username: String!) {
    allQuestionsCount { difficulty count }
    matchedUser(username: $username) {
      userCalendar { submissionCalendar }
      submitStatsGlobal { acSubmissionNum { difficulty count } }
      languageProblemCount { languageName problemsSolved }
      tagProblemCounts {
        advanced { tagName problemsSolved }
        intermediate { tagName problemsSolved }
        fundamental { tagName problemsSolved }
      }
    }
  }`;

const response = await fetch("https://leetcode.com/graphql", {
  method: "POST",
  headers: {
    "content-type": "application/json",
    referer: "https://leetcode.com/",
  },
  body: JSON.stringify({ query, variables: { username } }),
});

if (!response.ok) throw new Error(`LeetCode answered ${response.status}. Try again later.`);

const { data } = await response.json();
const user = data?.matchedUser;
if (!user) throw new Error(`No LeetCode data found for ${username}. The file was not changed.`);

const countOf = (list, difficulty) =>
  list.find((item) => item.difficulty === difficulty).count;

// LeetCode sends each day as seconds since 1970. Turn it into a date like 2026-12-23.
const days = Object.fromEntries(
  Object.entries(JSON.parse(user.userCalendar.submissionCalendar))
    .map(([seconds, count]) => [new Date(seconds * 1000).toISOString().slice(0, 10), count])
    .sort()
);

const biggestFirst = (a, b) => b.solved - a.solved;

const stats = {
  username,
  updated: new Date().toISOString().slice(0, 10),
  solved: ["Easy", "Medium", "Hard"].map((level) => ({
    level,
    solved: countOf(user.submitStatsGlobal.acSubmissionNum, level),
    total: countOf(data.allQuestionsCount, level),
  })),
  languages: user.languageProblemCount
    .map((item) => ({ name: item.languageName, solved: item.problemsSolved }))
    .sort(biggestFirst),
  topics: Object.values(user.tagProblemCounts)
    .flat()
    .map((item) => ({ name: item.tagName, solved: item.problemsSolved }))
    .sort(biggestFirst)
    .slice(0, 6),
  days,
};

const saved = await saveIfChanged(FILE, stats);
console.log(saved ? "LeetCode: saved new numbers." : "LeetCode: nothing changed.");
