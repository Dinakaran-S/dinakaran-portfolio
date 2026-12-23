export default {
  title: "Pāṭhaka",
  tagline: "Read, hear and explore the Mahābhārata and Rāmāyaṇa in four languages.",
  credit: "Built by a team of four. I was the backend developer.",
  team: true,
  image: "pathaka.webp",
  demo: "https://dinakaran-s.github.io/pathaka/",
  code: "https://github.com/Dinakaran-S/pathaka",
  tech: ["JavaScript", "Node.js", "Gemini", "PWA"],
  facts: [
    { value: "4", label: "languages: English, Hindi, Tamil and Telugu" },
    { value: "40", label: "characters to meet" },
    { value: "3", label: "quiz levels" },
  ],
  problem: [
    "The Mahābhārata and Rāmāyaṇa are huge. For someone new, it is hard to know who is who and what happened when.",
    "Old manuscripts are even harder. The pages are scanned online, but few people can read the scripts they are written in.",
  ],
  built: [
    "Short retold passages with a narrator that reads them aloud and highlights each sentence.",
    "Character pages, a timeline, and a quiz where you choose, type or read a passage to answer.",
    "A manuscript reader that uses AI to transcribe a page and translate it.",
    "It can be installed like an app, and the main pages work offline.",
  ],
  diagram: [
    { title: "Page", text: "A photo of a manuscript page" },
    { title: "Clean up", text: "Straighten, sharpen and crop it" },
    { title: "Read", text: "AI writes down each line" },
    { title: "Check", text: "A second pass compares the lines with the picture" },
    { title: "Result", text: "Text and translation, with doubtful lines marked" },
  ],
  hard: [
    {
      title: "Giving Tamil and Telugu a voice",
      text: "Many laptops have no Tamil or Telugu voice, so the narrator stayed silent. Now it notices this and switches to an online voice.",
    },
    {
      title: "Trusting an AI reader",
      text: "The AI writes each line in two scripts. If the two don't match, the line is marked as low confidence instead of being shown as correct.",
    },
    {
      title: "Keeping the AI key private",
      text: "A key inside a web page can be copied by anyone. A small server can hold the key and pass requests on, so the browser never sees it.",
    },
  ],
  learned: [
    "Test on ordinary devices. A feature can work on one laptop and be silent on another.",
    "When AI is unsure, the page should say so.",
    "Four languages touch everything: text, voices, quiz answers and layout.",
  ],
};
