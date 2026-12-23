export default {
  title: "Sentry",
  tagline: "Security checks for your code and your website, with evidence for every finding.",
  image: "sentry.webp",
  video: "sentry.mp4",
  // Hidden until the guest report is online. Then remove the // from the next line:
  // demo: "https://sentry-1-0.vercel.app/demo",
  code: "https://github.com/Dinakaran-S/sentry-1.0",
  tech: ["React", "TypeScript", "Supabase", "PostgreSQL", "AI"],
  facts: [
    { value: "2", label: "tools in one: code scan and site monitor" },
    { value: "9", label: "AI providers to choose from" },
    { value: "Every", label: "finding must quote your real code" },
  ],
  problem: [
    "Developers use one tool to scan code, another to watch the website and a third to explain what went wrong. None of them talk to each other.",
    "AI can explain a bug well, but it can also invent one. A security report with made-up problems wastes time and loses trust.",
  ],
  built: [
    "Upload your code and get a report with a score, the exact lines, and a suggested fix for each problem.",
    "Switch between Defense and Attack mode to see how to fix an issue, or how someone would use it.",
    "Add a website and Sentry keeps checking its uptime, certificate, DNS, security headers and speed.",
    "You bring your own AI key, so you choose the provider and the model.",
  ],
  diagram: [
    { title: "Your code", text: "A zip file of the project" },
    { title: "Sort", text: "Find the framework and the files that matter" },
    { title: "Scan", text: "Security rules and AI look for problems" },
    { title: "Check", text: "Drop anything that doesn't match the real code" },
    { title: "Report", text: "Score, evidence and fixes" },
  ],
  hard: [
    {
      title: "Stopping the AI from making things up",
      text: "Every finding must quote a piece of the real code. If the quote is not in the file, the finding is thrown away before you see it.",
    },
    {
      title: "Securing the security tool",
      text: "Some API routes did not check who was calling, so anyone could have used up the AI quota. Now each route checks the login and limits how often it can be used.",
    },
    {
      title: "Looking after other people's keys",
      text: "Users trust the app with their AI keys, so saved keys are encrypted instead of being stored as plain text.",
    },
  ],
  learned: [
    "AI is best at explaining evidence, not at being the evidence.",
    "Protecting the page is not enough. Every API route needs its own check.",
    "Limits on usage belong in the first version, not the last.",
  ],
};
