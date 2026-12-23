// Everything on the resume page. Edit the text here.
// A line that is "" does not show on the page, so fill it in when you are ready.
export default {
  name: "Dinakaran S",
  headline: "B.Tech Computer Science student looking for an internship",
  location: "Chennai, India",
  email: "dinakaran2417@gmail.com",
  phone: "",

  education: {
    degree: "B.Tech, Computer Science and Engineering (2nd year)",
    college: "Amrita Vishwa Vidyapeetham, Chennai",
    dates: "", // for example "2025 – 2029"
    cgpa: "", // for example "CGPA 8.5 / 10"
  },

  // Your best work first. Four or five fit on one page.
  projects: [
    {
      title: "Fog Mode",
      tech: "React, TypeScript, Python, AWS Lambda, DynamoDB",
      link: "https://dinakaran.cv/projects/fog-mode/",
      points: [
        "Warns train passengers when a connection is at risk and suggests which train to take instead.",
        "Runs on AWS and has 86 backend tests, 18 of them for security.",
      ],
    },
    {
      title: "Sentry",
      tech: "React, TypeScript, Supabase, PostgreSQL, AI",
      link: "https://dinakaran.cv/projects/sentry/",
      points: [
        "Scans code for security problems and monitors a website's uptime, certificate and speed.",
        "Drops any AI finding that does not quote the real code.",
      ],
    },
    {
      title: "SENTINEL AI",
      tech: "Python, FastAPI, scikit-learn, NetworkX",
      link: "https://dinakaran.cv/projects/sentinel-ai/",
      points: [
        "Industrial safety dashboard where ten agents combine sensor, permit and maintenance data.",
        "Raised no serious alerts in 250 single-sensor tests, and caught all 100 combined risks (simulated data).",
      ],
    },
    {
      title: "BriefReady (team of two)",
      tech: "React, TypeScript, Supabase, Gemini",
      link: "https://dinakaran.cv/projects/briefready/",
      points: [
        "Turns a vague client message into a clear project brief. I worked on research and front end, and suggested its AI second opinion.",
      ],
    },
    {
      title: "Pāṭhaka (team of four)",
      tech: "JavaScript, Node.js, Gemini, PWA",
      link: "https://dinakaran.cv/projects/pathaka/",
      points: [
        "Reads and explains the Mahābhārata and Rāmāyaṇa in four languages. I was the backend developer.",
      ],
    },
  ],

  skills: [
    { label: "Languages", text: "Python, JavaScript, TypeScript, SQL, C" },
    { label: "Frontend", text: "React, Vite, Tailwind CSS, Framer Motion" },
    { label: "Backend and data", text: "AWS, FastAPI, Node.js, Supabase, NetworkX" },
    { label: "Security and AI", text: "Cybersecurity, Cryptography, Machine Learning, LLM apps" },
  ],

  events: [
    { title: "Winter Hacks, Bharat Builds Tour (WeMakeDevs × AWS Builder Center)", date: "Dec 2026" },
    { title: "Adobe University Hackathon", date: "Aug 2026" },
    { title: "System Siege, 24-hour hackathon (GeeksforGeeks Campus Body)", date: "Jul 2026" },
    { title: "Tantrotsav, Flash 2.0 (national-level tech fest)", date: "Feb 2026" },
  ],
};
