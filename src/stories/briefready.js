export default {
  title: "BriefReady",
  tagline: "Turns a vague client message into a clear project brief, without guessing.",
  credit:
    "Built with Siddhartha as team No Guess Work for the CodeEncoders hackathon. I worked on research and front end, and suggested the AI second opinion. Siddhartha led the build.",
  team: true,
  image: "briefready.webp",
  demo: "https://brief-ready-livid-iota.vercel.app/",
  code: "https://github.com/Siddu3457/BriefReady",
  tech: ["React", "TypeScript", "Supabase", "Gemini"],
  facts: [
    { value: "13", label: "project decisions checked in every message" },
    { value: "3", label: "ways to write: English, Hindi and Hinglish" },
    { value: "338", label: "automated tests, plus 54 in a real browser" },
  ],
  problem: [
    "Clients send messages like \"Build a modern website quickly\". The pages, budget and deadline are missing, so both sides expect different things.",
    "Tools that fill the gaps can invent details, as if the client had said them.",
  ],
  built: [
    "Paste a message and see what is confirmed, unclear or missing, with the client's own words as proof.",
    "Get a brief you can edit and a ranked list of questions to send back.",
    "Paste the client's reply and the open points fill in.",
    "Upload a WhatsApp chat or an email, and it points out where the client changed their mind.",
    "Try it without signing up: the Sign in page has a demo login.",
  ],
  diagram: [
    { title: "Message", text: "What the client wrote" },
    { title: "Rules", text: "Look for each decision" },
    { title: "Proof", text: "Keep it only if the exact words are there" },
    { title: "Second opinion", text: "AI suggests what the rules missed" },
    { title: "Brief", text: "A clear plan and questions to ask" },
  ],
  hard: [
    {
      title: "Using AI without letting it guess",
      text: "The main check uses fixed rules. AI only makes suggestions, each one must quote the client word for word, and nothing changes until you accept it.",
    },
    {
      title: "Reading Hindi and Hinglish",
      text: "Clients write things like \"2 hafte mein\" for a deadline. Hindi and Hinglish have their own rules and their own test messages.",
    },
    {
      title: "Keeping client details private",
      text: "Emails, phone numbers and amounts are hidden before a message goes to the AI, and you can see exactly what will be sent.",
    },
  ],
  learned: [
    "Saying \"not stated\" is more useful than a confident guess.",
    "AI helped most with messy messages. On clear ones it raised false alarms, so a person has to approve each suggestion.",
    "Test with messages you did not use while writing the rules.",
  ],
};
