export default {
  title: "SENTINEL AI",
  tagline: "Ten small agents that spot dangerous situations in a factory before they become accidents.",
  image: "sentinel-ai.webp",
  video: "sentinel-ai.mp4",
  code: "https://github.com/Dinakaran-S/safety-platform",
  tech: ["Python", "FastAPI", "scikit-learn", "NetworkX"],
  facts: [
    { value: "10", label: "cooperating agents" },
    { value: "250", label: "simulated sensor spikes, and the safety rule held every time" },
    { value: "100", label: "simulated combined risks, all raised as high" },
  ],
  problem: [
    "A normal gas alarm says one thing: the level is too high. It fires so often that people stop listening.",
    "Real accidents usually need several things at once: gas rising, while someone is welding, during a shift change. Each one looks fine alone.",
  ],
  built: [
    "A live dashboard of a simulated plant with sensors, work permits, maintenance and workers.",
    "Ten agents that each do one job and share messages, such as reading sensors, tracking permits or predicting the next 30 minutes.",
    "When risk is high, it explains the reasons, finds a similar past incident and lists what to do first.",
    "A side-by-side view of how often a simple alarm would have fired, compared with SENTINEL.",
  ],
  diagram: [
    { title: "Sensors", text: "Gas, pressure, heat and vibration" },
    { title: "Context", text: "Permits, maintenance and shifts" },
    { title: "Risk agent", text: "A strict rule first, then a model" },
    { title: "Memory", text: "Finds similar past incidents" },
    { title: "Response", text: "Report and action list" },
  ],
  hard: [
    {
      title: "One strange sensor must not cause panic",
      text: "Before the model runs, a strict rule asks: is there a work permit or maintenance in this zone? If not, the alert stays low. I tested it with 250 random sensor spikes and none became a serious alert.",
    },
    {
      title: "But real danger must still get through",
      text: "A system that never alerts also has no false alarms. So a second test adds real risk factors 100 times, and all 100 were raised as high.",
    },
    {
      title: "Explaining the decision",
      text: "I used a simple model whose reasons can be read, instead of a more complex one that can't explain itself. Each alert shows which factors pushed it up.",
    },
  ],
  learned: [
    "A safety promise is stronger as a rule in the code than as something a model has learned.",
    "Small agents with one job each are easier to test than one big program.",
    "The tests use simulated data, so the next step would be real plant data.",
  ],
};
