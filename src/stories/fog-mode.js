export default {
  title: "Fog Mode",
  tagline: "Will I make my next train? An answer you can trust, even when the data is patchy.",
  credit: "The online demo uses simulated trains. Real Boston trains need the version you run yourself.",
  image: "fog-mode.webp",
  video: "fog-mode.mp4",
  demo: "https://a4uvx1glb0.execute-api.ap-south-1.amazonaws.com/",
  code: "https://github.com/Dinakaran-S/fog-mode",
  tech: ["React", "TypeScript", "Python", "AWS Lambda", "DynamoDB"],
  facts: [
    { value: "1,790", label: "real trains in the timetable" },
    { value: "148", label: "stations" },
    { value: "91", label: "automated backend tests" },
  ],
  problem: [
    "Your trip needs two trains, and the first one is running late. Will you still catch the second?",
    "Most apps show a delay and leave the maths to you. The delay itself is often old, or missing completely, and nobody tells you how long the platform change really takes.",
  ],
  built: [
    "You pick a start and a destination. Fog Mode lists every direct and one-change route and watches the safest one.",
    "It labels the connection Safe, At risk or Critical, shows how sure it is, and explains why in one line.",
    "When the connection is at risk, it suggests which train to take instead.",
    "On your own computer it reads live data from Boston's commuter rail. The online demo uses simulated trains instead.",
  ],
  diagram: [
    { title: "Train data", text: "Timetable and live predictions" },
    { title: "Poller", text: "A Lambda function reads the feed every minute" },
    { title: "Database", text: "DynamoDB keeps each update and its age" },
    { title: "Risk check", text: "Compares your spare time with the walk" },
    { title: "You", text: "Live dashboard and alerts" },
  ],
  hard: [
    {
      title: "Missing data is not good news",
      text: "If a train stops reporting, it is tempting to assume it is on time. Fog Mode does the opposite: the older the update, the more minutes it allows for error, and the lower its confidence.",
    },
    {
      title: "A platform change is not one number",
      text: "The same walk takes longer in a crowd. So each change has a typical time and a busy time, and a connection is only Safe if you would make it in the busy one.",
    },
    {
      title: "Alerts that people don't switch off",
      text: "Too many alerts get ignored. The rule became \"bad news fast, good news confirmed\": warn straight away, but wait before saying everything is fine again.",
    },
  ],
  learned: [
    "Showing how sure you are is as useful as the answer itself.",
    "Simple rules that can be explained in one line are easier to test and to trust.",
    "Being able to delay a train on purpose made the app much easier to test and to show.",
  ],
};
