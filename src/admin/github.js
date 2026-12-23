// Talks to GitHub. There is no password in this code: you paste your own GitHub key,
// and GitHub refuses to save anything if the key is wrong.
export const OWNER = "Dinakaran-S";
export const REPO = "dinakaran-portfolio";
const BRANCH = "main";
const API = `https://api.github.com/repos/${OWNER}/${REPO}`;

const reasons = {
  401: "GitHub doesn't know this key. It may be mistyped, expired or deleted.",
  403: "This key isn't allowed to change the site. It needs Contents: Read and write for this repo.",
  404: "This key can't reach the site's repo. Check that you picked the right repo for it.",
};

async function ask(key, path, options = {}) {
  let response;
  try {
    response = await fetch(API + path, {
      method: options.method ?? "GET",
      cache: "no-store",
      headers: {
        accept: options.raw ? "application/vnd.github.raw+json" : "application/vnd.github+json",
        authorization: `Bearer ${key}`,
      },
      body: options.body && JSON.stringify(options.body),
    });
  } catch {
    throw new Error("Can't reach GitHub. Check your internet connection and try again.");
  }

  if (!response.ok) {
    const limited = response.headers.get("x-ratelimit-remaining") === "0";
    const error = new Error(
      limited
        ? "GitHub is asking us to slow down. Try again in a few minutes."
        : (reasons[response.status] ?? `GitHub answered with error ${response.status}. Try again.`)
    );
    error.status = response.status;
    throw error;
  }
  return options.raw ? response.text() : response.json();
}

// Checks that the key may write. It stores a tiny piece of text that belongs to no
// file, so the site does not change.
export async function checkKey(key) {
  await ask(key, "/git/blobs", { method: "POST", body: { content: "sign-in check" } });
}

async function latest(key) {
  const { object } = await ask(key, `/git/ref/heads/${BRANCH}`);
  return object.sha;
}

// Reads the content files. Returns the data and the version it came from.
export async function load(key, files) {
  const version = await latest(key);
  const texts = await Promise.all(
    files.map((file) => ask(key, `/contents/${file}?ref=${version}`, { raw: true }))
  );
  return { version, texts };
}

// Saves everything as one commit, so the site never ends up half changed.
// texts: { path: new text }. before: { path: the text you started from }.
// pictures: { path: base64 }
export async function save(key, { texts, before, pictures, message }) {
  const parent = await latest(key);

  // Stop if a file was changed somewhere else, for example on your computer
  for (const path of Object.keys(texts)) {
    const now = await ask(key, `/contents/${path}?ref=${parent}`, { raw: true });
    if (now !== before[path]) {
      throw new Error(
        "This part of the site was changed somewhere else after you opened this page. Copy what you typed, reload the page and add it again."
      );
    }
  }

  const tree = Object.entries(texts).map(([path, content]) => ({
    path,
    mode: "100644",
    type: "blob",
    content,
  }));
  for (const [path, content] of Object.entries(pictures)) {
    const { sha } = await ask(key, "/git/blobs", {
      method: "POST",
      body: { content, encoding: "base64" },
    });
    tree.push({ path, mode: "100644", type: "blob", sha });
  }

  const old = await ask(key, `/git/commits/${parent}`);
  const newTree = await ask(key, "/git/trees", {
    method: "POST",
    body: { base_tree: old.tree.sha, tree },
  });
  const commit = await ask(key, "/git/commits", {
    method: "POST",
    body: { message, tree: newTree.sha, parents: [parent] },
  });

  try {
    await ask(key, `/git/refs/heads/${BRANCH}`, {
      method: "PATCH",
      body: { sha: commit.sha, force: false }, // never overwrite someone else's commit
    });
  } catch (error) {
    if (error.status !== 422 && error.status !== 409) throw error;
    throw new Error("Something else was saved at the same moment. Press Save again.", {
      cause: error,
    });
  }
  return commit.sha;
}
