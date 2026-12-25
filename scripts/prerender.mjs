// Runs after the build. Writes each page's text into its HTML file, so search
// engines and link previews can read it without running any JavaScript.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const DIST = new URL("../dist/", import.meta.url);

// The text is invisible until JavaScript fades it in. Show it if there is no JavaScript.
const noScript =
  '<noscript><style>#root [style*="opacity:0"]{opacity:1!important;transform:none!important}.brutalist-card{opacity:1!important}</style></noscript>';

// Vite can load our .jsx files here, the same way it does in the browser
const vite = await createServer({
  configFile: false,
  root: fileURLToPath(new URL("..", import.meta.url)),
  plugins: [react()],
  appType: "custom",
  logLevel: "error",
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
});

// Tells Google which photo is you. The file name changes when you pick a new
// photo at /admin/, so it is read from the profile here.
async function addPhoto(file) {
  const profile = JSON.parse(
    await readFile(new URL("../src/content/profile.json", import.meta.url), "utf8")
  );
  if (!profile.photo) return;

  const path = new URL(file, DIST);
  const html = await readFile(path, "utf8");
  const filled = html.replace(
    /(<script type="application\/ld\+json">)(.*?)(<\/script>)/s,
    (_, start, facts, end) => {
      const data = JSON.parse(facts);
      const page = data["@graph"].find((item) => item["@type"] === "ProfilePage");
      const photo = `${page.url}photos/${encodeURIComponent(profile.photo)}`;
      page.primaryImageOfPage = { "@type": "ImageObject", url: photo };
      page.mainEntity.image = photo;
      return start + JSON.stringify(data).replaceAll("<", "\\u003c") + end;
    }
  );
  await writeFile(path, filled);
}

async function fill(file, component, props) {
  const { default: Page } = await vite.ssrLoadModule(component);
  const path = new URL(file, DIST);
  const html = await readFile(path, "utf8");
  const text = renderToString(createElement(Page, props));

  const filled = html
    .replace(/(<div id="root"[^>]*>)(<\/div>)/, (_, start, end) => start + text + end)
    .replace("</head>", () => `${noScript}</head>`);
  if (!filled.includes(text)) throw new Error(`${file} has no empty <div id="root">`);
  await writeFile(path, filled);
}

try {
  await fill("index.html", "/src/App.jsx");
  await addPhoto("index.html");
  await fill("resume/index.html", "/src/ResumePage.jsx");

  const stories = await readdir(new URL("projects/", DIST), { withFileTypes: true });
  for (const { name } of stories.filter((entry) => entry.isDirectory())) {
    await fill(`projects/${name}/index.html`, "/src/StoryPage.jsx", { name });
  }
  console.log("✓ wrote the text into every page");
} finally {
  await vite.close();
}
