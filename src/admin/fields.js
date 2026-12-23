// What the admin page can edit. To add a box to a form, add a line here.
//
// kind: text, long, link, commas (a, b, c), lines (one per line), tick,
//       choices (several of a list), picture, or list (items with their own fields)
// need: true if it can't be empty
// newFirst: true puts a new item at the top of its list
const kinds = ["Web", "AI", "Security", "Research"];

export const sections = [
  {
    name: "projects",
    title: "Projects",
    help: "They show on the site in this order. Large ones come first.",
    field: {
      kind: "list",
      item: "project",
      fields: [
        { key: "title", label: "Name", kind: "text", need: true },
        { key: "description", label: "Description", kind: "long", need: true, hint: "Two or three short sentences. Say what it does and what your part was." },
        { key: "tech", label: "Built with", kind: "commas", hint: "Separate them with commas: React, Python, AWS" },
        { key: "types", label: "Filters that show it", kind: "choices", options: kinds },
        { key: "image", label: "Screenshot", kind: "picture", folder: "projects", width: 960, hint: "A wide picture works best." },
        { key: "demo", label: "Live demo link", kind: "link" },
        { key: "code", label: "Code link", kind: "link", hint: "Leave it empty if the repo is private." },
        { key: "featured", label: "Show it large at the top", kind: "tick" },
        { key: "run", label: "Show a \"Run here\" button", kind: "tick", hint: "Opens the demo inside your site. Some sites block this, so test it after saving." },
      ],
    },
  },
  {
    name: "events",
    title: "Hackathons",
    help: "Newest first. The first three show before \"Show all\".",
    field: {
      kind: "list",
      item: "event",
      newFirst: true,
      fields: [
        { key: "title", label: "Name", kind: "text", need: true },
        { key: "org", label: "Organised by", kind: "text" },
        { key: "date", label: "Date", kind: "text", hint: "For example: 9 Aug 2026" },
        { key: "detail", label: "What you did", kind: "long", need: true },
        { key: "tags", label: "Tags", kind: "commas", hint: "Separate them with commas: Hackathon, Winner" },
        { key: "image", label: "Certificate", kind: "picture", folder: "certificates", width: 1600, small: "preview", hint: "Check that it shows nothing private, such as a phone number." },
      ],
    },
  },
  {
    name: "skills",
    title: "Skills",
    help: "Tick the projects that really use a skill. Skills without one show as plain text.",
    field: {
      kind: "list",
      item: "group",
      fields: [
        { key: "category", label: "Group name", kind: "text", need: true },
        {
          key: "items",
          label: "Skills",
          kind: "list",
          item: "skill",
          fields: [
            { key: "name", label: "Skill", kind: "text", need: true },
            { key: "usedIn", label: "Used in", kind: "choices", options: "projects" },
          ],
        },
      ],
    },
  },
  {
    name: "profile",
    title: "Profile",
    help: "Your photo, the first screen and the About section.",
    field: {
      kind: "group",
      fields: [
        { key: "photo", label: "Your photo", kind: "picture", folder: "photos", width: 800, hint: "A tall photo fits best." },
        { key: "badge", label: "Green label", kind: "text", need: true },
        { key: "intro", label: "Short introduction", kind: "long", need: true },
        { key: "about", label: "About you", kind: "lines", need: true, hint: "Each line becomes a paragraph." },
        {
          key: "facts",
          label: "Facts",
          kind: "list",
          item: "fact",
          fields: [
            { key: "label", label: "Label", kind: "text", need: true },
            { key: "value", label: "Text", kind: "text", need: true },
          ],
        },
      ],
    },
  },
  {
    name: "resume",
    title: "Resume",
    help: "Everything here is public. Empty boxes don't show on the page.",
    field: {
      kind: "group",
      fields: [
        { key: "name", label: "Name", kind: "text", need: true },
        { key: "headline", label: "Line under your name", kind: "text", need: true },
        { key: "location", label: "Place", kind: "text", need: true },
        { key: "email", label: "Email", kind: "text", need: true },
        { key: "phone", label: "Phone", kind: "text", hint: "Anyone on the internet can see it, so it is safer to leave it empty." },
        { key: "degree", label: "Degree", kind: "text", need: true },
        { key: "college", label: "College", kind: "text", need: true },
        { key: "dates", label: "College years", kind: "text", hint: "For example: 2025 – 2029" },
        { key: "cgpa", label: "CGPA", kind: "text", hint: "For example: CGPA 8.5 / 10" },
        {
          key: "experience",
          label: "Experience",
          kind: "list",
          item: "job",
          fields: [
            { key: "title", label: "Role and company", kind: "text", need: true },
            { key: "dates", label: "Dates", kind: "text" },
            { key: "points", label: "What you did", kind: "lines", hint: "One point per line." },
          ],
        },
        {
          key: "projects",
          label: "Projects",
          kind: "list",
          item: "project",
          fields: [
            { key: "title", label: "Name", kind: "text", need: true },
            { key: "tech", label: "Built with", kind: "text" },
            { key: "link", label: "Link", kind: "link" },
            { key: "points", label: "What it does", kind: "lines", hint: "One point per line." },
          ],
        },
        {
          key: "skills",
          label: "Skills",
          kind: "list",
          item: "line",
          fields: [
            { key: "label", label: "Label", kind: "text", need: true },
            { key: "text", label: "Skills", kind: "text", need: true },
          ],
        },
        {
          key: "events",
          label: "Hackathons and events",
          kind: "list",
          item: "event",
          fields: [
            { key: "title", label: "Name", kind: "text", need: true },
            { key: "date", label: "Date", kind: "text" },
          ],
        },
      ],
    },
  },
];

export const pathOf = (section) => `src/content/${section.name}.json`;

// A new, empty item for a list
export function emptyItem(fields) {
  const empty = { commas: [], lines: [], choices: [], list: [], tick: false };
  return Object.fromEntries(fields.map(({ key, kind }) => [key, empty[kind] ?? ""]));
}

// The name shown for an item in a list
export function nameOf(item, fields) {
  return item[fields[0].key] || "New, no name yet";
}

function isLink(text) {
  return /^https:\/\/[^\s/]+\.[^\s/]+/.test(text) && URL.canParse(text);
}

// Returns a list of problems, such as "Projects > Fog Mode > Code link: ..."
export function findProblems(field, value, where) {
  if (field.kind === "list") {
    const names = value.map((item) => nameOf(item, field.fields));
    return value.flatMap((item, index) => {
      const place = `${where} > ${names[index]}`;
      const problems = field.fields.flatMap((inner) =>
        findProblems(inner, item[inner.key], `${place} > ${inner.label}`)
      );
      // The site uses the first box as the item's id, so two can't be the same
      if (names.indexOf(names[index]) !== index) problems.push(`${place}: this name is used twice.`);
      if (item.run && !item.demo) problems.push(`${place}: "Run here" needs a live demo link.`);
      return problems;
    });
  }
  if (field.kind === "group") {
    return field.fields.flatMap((inner) =>
      findProblems(inner, value[inner.key], `${where} > ${inner.label}`)
    );
  }
  if (field.need && (!value || value.length === 0)) return [`${where}: this can't be empty.`];
  if (field.kind === "link" && value && !isLink(value)) {
    return [`${where}: this must be a full link that starts with https://`];
  }
  return [];
}

// Removes spaces and empty lines that were left while typing
export function tidy(value) {
  if (typeof value === "string") return value.trim();
  if (Array.isArray(value)) {
    const tidied = value.map(tidy).filter((item) => item !== "");
    // The same tag twice would confuse the site
    return tidied.every((item) => typeof item === "string") ? [...new Set(tidied)] : tidied;
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, tidy(inner)]));
  }
  return value;
}
