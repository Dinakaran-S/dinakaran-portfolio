export default {
  title: "WWE Universe",
  tagline: "A fan site to explore, compare and listen to WWE superstars.",
  credit: "A fan project for learning. It is not connected to WWE.",
  image: "wwe-universe.webp",
  demo: "https://dinakaran-s.github.io/WWE/",
  code: "https://github.com/Dinakaran-S/WWE",
  tech: ["HTML", "CSS", "JavaScript"],
  facts: [
    { value: "28", label: "superstars to explore" },
    { value: "12", label: "championships" },
    { value: "0", label: "frameworks used" },
  ],
  problem: [
    "Superstars, titles and events are usually spread over many pages. Comparing two superstars means jumping back and forth.",
    "The goal was one page that does it all, built with plain HTML, CSS and JavaScript.",
  ],
  built: [
    "Superstar cards with search, filters and a profile for each one.",
    "A comparison that puts two superstars side by side and marks who wins each row.",
    "A music player with shuffle, for their entrance themes.",
    "Accounts, favourites, and dark and light mode.",
  ],
  diagram: [
    { title: "Data", text: "One list holds every superstar" },
    { title: "Filter", text: "Search and filters pick who to show" },
    { title: "Draw", text: "JavaScript builds a card for each one" },
    { title: "Click", text: "Open a profile, compare or play music" },
    { title: "Remember", text: "Favourites are saved in the browser" },
  ],
  hard: [
    {
      title: "Comparing things that are text",
      text: "A height like 6'3\" is text, so the computer can't compare it. The code turns it into inches first, and then picks the taller one.",
    },
    {
      title: "Keeping a heavy page quick",
      text: "The photos are large, so each one loads only when you scroll near it.",
    },
    {
      title: "Keeping every part in step",
      text: "Cards, favourites and the player all show the same superstars. Without a framework, I had to update each one myself.",
    },
  ],
  learned: [
    "Keep the data in one list, and let the page draw itself from it.",
    "Accounts saved in the browser are fine for practice. A real login needs a server.",
    "Updating every part by hand shows why frameworks like React exist.",
  ],
};
