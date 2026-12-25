# dinakaran.cv

My portfolio: projects, skills, LeetCode and GitHub activity, and certificates.

**[Open the site](https://dinakaran.cv/)**

![Preview of dinakaran.cv](https://dinakaran.cv/og-image.png)

## Built with

React, Vite, Framer Motion and plain CSS.

## Things worth a look

- **Animated background:** isometric cubes drawn on a plain canvas, without a 3D library (`src/components/Background.jsx`)
- **Breaking glass photo:** a pane cracks and falls away to show the photo, made with CSS and no extra library (`src/components/PhotoFrame.jsx`)
- **Projects that run inside the page:** "Run here" opens the live app in a pop-up (`src/components/ProjectRunner.jsx`)
- **Demo videos:** recorded from the real apps, played only while on screen (`src/components/DemoVideo.jsx`)
- **Quick menu:** press Ctrl+K to jump anywhere (`src/components/QuickMenu.jsx`)
- **Story pages:** how each project was built, made from one template and one data file each (`src/StoryPage.jsx`, `src/stories/`)
- **Skills with proof:** pick a skill to see the projects that use it (`src/sections/Skills.jsx`)
- **Resume page:** the browser saves it as a one-page PDF (`src/ResumePage.jsx`)
- **Admin page:** I edit the content at `/admin/`. It has no server: it saves by committing to this repo with my own GitHub key, so GitHub decides who can change anything (`src/admin/`)
- **Readable without JavaScript:** the build writes every page's text into its HTML, for search engines (`scripts/prerender.mjs`)
- **Daily stats:** a GitHub Action refreshes the LeetCode and GitHub numbers (`.github/workflows/stats.yml`)
- **Dark and light mode**, and less movement for people who ask for it

## Run it on your computer

You need [Node.js](https://nodejs.org/).

```
git clone https://github.com/Dinakaran-S/dinakaran-portfolio.git
cd dinakaran-portfolio
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site while you work on it |
| `npm run build` | Makes the finished site in `dist/` |
| `npm run lint` | Checks the code for mistakes |
| `npm run stats` | Refreshes the LeetCode and GitHub numbers |

## Where things are

| Path | What it is |
|---|---|
| `src/sections/` | The parts of the home page |
| `src/components/` | Pieces used in more than one place |
| `src/stories/` | The text of each project story |
| `src/content/` | The text shown on the site, edited at `/admin/` |
| `src/admin/` | The admin page |
| `src/data/` | Saved LeetCode and GitHub numbers |
| `scripts/` | Refreshes the numbers and finishes the build |
| `src/brutalism.css` | The theme |
| `public/` | Images, videos, fonts and icons |
