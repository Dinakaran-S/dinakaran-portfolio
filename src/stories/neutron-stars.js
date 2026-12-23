export default {
  title: "Neutron Stars",
  tagline: "What happens when two dead stars crash into each other, shown in your browser.",
  credit: "A university physics project by our team, Core Collapse Crew.",
  team: true,
  image: "neutron-stars.webp",
  demo: "https://dinakaran-s.github.io/obsidian/",
  code: "https://github.com/Dinakaran-S/obsidian",
  tech: ["JavaScript", "Canvas", "Three.js", "Web Audio"],
  facts: [
    { value: "6", label: "stages from giant star to remnant" },
    { value: "4", label: "views of the merger simulation" },
    { value: "2017", label: "the year of the real merger it is based on" },
  ],
  problem: [
    "A neutron star packs more mass than the Sun into a ball the size of a city. That is hard to picture from a formula.",
    "In 2017, detectors on Earth picked up two of them merging. The event is called GW170817, and we wanted people to see and hear it.",
  ],
  built: [
    "An animation of how a massive star collapses into a neutron star, in six stages.",
    "Sliders for the two masses and the distance between them, with a wave that changes as you move them.",
    "A button that plays the rising sound of the merger, called a chirp.",
    "A 3D star to turn around, spoken explanations and a quiz.",
  ],
  diagram: [
    { title: "Choose", text: "Set two masses and a distance" },
    { title: "Calculate", text: "Use gravity formulas to get the orbit speed" },
    { title: "Shrink", text: "Move the stars closer, step by step" },
    { title: "Draw", text: "Turn the orbit into a wave" },
    { title: "Listen", text: "Hear the pitch rise until they merge" },
  ],
  hard: [
    {
      title: "Turning physics into sound",
      text: "The chirp is not a recording. The page builds it from the formula, one sample at a time, sweeping from 23 Hz up past 1,000 Hz.",
    },
    {
      title: "Matching the voice to the animation",
      text: "The page listens for each word the narrator speaks, and moves the star to the next stage at the right phrase.",
    },
    {
      title: "Many animations on one page",
      text: "The stars, waves, pulsar and explosion are all drawn with code, so each one needs its own canvas and its own timing.",
    },
  ],
  learned: [
    "Moving a slider explains a formula faster than a paragraph does.",
    "Real numbers need care. The units have to be right before the picture can be.",
    "Sound makes an idea easier to remember.",
  ],
};
