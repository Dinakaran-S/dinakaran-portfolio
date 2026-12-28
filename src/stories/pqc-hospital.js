export default {
  title: "PQC Hospital Mitigation Planning",
  tagline: "How a hospital can spend a limited budget to become quantum-safe, one action per encryption asset.",
  image: "pqc-hospital.webp",
  demo: "https://dinakaran-s.github.io/pqc-hospital-mitigation-planning/explorer.html",
  code: "https://github.com/Dinakaran-S/pqc-hospital-mitigation-planning",
  tech: ["Python", "Cryptography", "Optimization", "Research"],
  facts: [
    { value: "52%", label: "of the do-nothing risk left at a 25% budget" },
    { value: "63%", label: "left by the best plan that can only migrate" },
    { value: "17", label: "planners compared on one open benchmark" },
  ],
  problem: [
    "Attackers can record encrypted traffic today and decrypt it once quantum computers arrive. Hospital data stays sensitive for decades, so it is at risk now.",
    "A hospital cannot replace every system at once, and many are controlled by vendors. Most advice ranks assets and migrates them in order, which ignores cheaper options.",
  ],
  built: [
    "A model that chooses one action per asset under a budget: do nothing, add a compensating control, shorten data retention, hybrid post-quantum key exchange, full migration, or a shared gateway for a group of systems.",
    "An exact optimizer, plus 16 other planners built from published ranking methods, all scored on the same seeded benchmark.",
    "An independent Monte Carlo simulator to check the plans, and a one-command script that reproduces every table and figure.",
    "An in-browser explorer, and an open Python package that others can add their own planners to.",
  ],
  diagram: [
    { title: "Inventory", text: "Encryption assets, how long their data stays sensitive" },
    { title: "Actions", text: "Six kinds, each with a cost and a delay" },
    { title: "Optimize", text: "Best plan within the budget" },
    { title: "Check", text: "Score it with a separate simulator" },
    { title: "Stress test", text: "Find where the advantage disappears" },
  ],
  hard: [
    {
      title: "Catching my own mistake",
      text: "My first model gave every action credit for the whole asset and counted data recorded after quantum computers arrive. Correcting it cut the planner's lead over migrate-only from 0.29 to 0.11. The old number was an error, so I removed it everywhere.",
    },
    {
      title: "Being fair to the other methods",
      text: "Published rankings can only migrate. I gave them the same menu of actions and removed the claim that the optimizer wins every time, since an exact solver cannot lose on its own model.",
    },
    {
      title: "Being honest about the evidence",
      text: "All numbers come from synthetic hospitals and assumed settings. The lead shrinks to 0.03 if the non-migration actions work at half the assumed level, so this is a sensitivity study, not a measurement.",
    },
  ],
  learned: [
    "A good-looking result deserves the hardest check before anyone sees it.",
    "A planner with a bigger menu cannot do worse. What matters is how big the lead is and where it disappears.",
    "The next step needs real data: expert estimates of how well controls work, and a real inventory of a hospital's encryption.",
  ],
};
