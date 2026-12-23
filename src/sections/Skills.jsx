import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// The story page of each project, in projects/
const stories = {
  "Fog Mode": "fog-mode",
  Sentry: "sentry",
  "SENTINEL AI": "sentinel-ai",
  BriefReady: "briefready",
  Pāṭhaka: "pathaka",
  "Neutron Stars": "neutron-stars",
  "WWE Universe": "wwe-universe",
};

// usedIn: the projects that prove the skill. Only list a project if the skill is
// really in its code. Leave usedIn out and the skill shows as plain text.
const skillGroups = [
  {
    category: "Languages",
    items: [
      { name: "Python", usedIn: ["Fog Mode", "SENTINEL AI"] },
      { name: "JavaScript", usedIn: ["Pāṭhaka", "Neutron Stars", "WWE Universe"] },
      { name: "TypeScript", usedIn: ["Fog Mode", "Sentry", "BriefReady"] },
      { name: "SQL", usedIn: ["Sentry", "BriefReady"] },
      { name: "C" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React", usedIn: ["Fog Mode", "Sentry", "BriefReady"] },
      { name: "Vite", usedIn: ["Fog Mode", "Sentry", "BriefReady"] },
      { name: "Tailwind CSS", usedIn: ["Fog Mode", "Sentry", "BriefReady"] },
      { name: "Framer Motion", usedIn: ["Fog Mode"] },
    ],
  },
  {
    category: "Backend & Data",
    items: [
      { name: "AWS", usedIn: ["Fog Mode"] },
      { name: "FastAPI", usedIn: ["SENTINEL AI"] },
      { name: "Node.js", usedIn: ["Pāṭhaka"] },
      { name: "Supabase", usedIn: ["Sentry", "BriefReady"] },
      { name: "NetworkX", usedIn: ["SENTINEL AI"] },
    ],
  },
  {
    category: "Security & AI",
    items: [
      { name: "Cybersecurity", usedIn: ["Sentry"] },
      { name: "Machine Learning", usedIn: ["SENTINEL AI"] },
      { name: "LLM apps", usedIn: ["Sentry", "BriefReady", "Pāṭhaka"] },
      { name: "Cryptography" },
    ],
  },
];

function SkillGroup({ group, index }) {
  // Each box starts with its first skill open, so people see what a click does
  const [selected, setSelected] = useState(group.items[0]);

  return (
    <motion.div
      className="skill-group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <h3>{group.category}</h3>

      <div className="project-tech">
        {group.items.map((item) =>
          item.usedIn ? (
            <button
              key={item.name}
              onClick={() => setSelected(item)}
              aria-pressed={selected === item}
            >
              {item.name}
            </button>
          ) : (
            <span key={item.name}>{item.name}</span>
          )
        )}
      </div>

      <div className="skill-proof" aria-live="polite">
        <p>{selected.name} is used in</p>
        <ul>
          {selected.usedIn.map((project) => (
            <li key={project}>
              <a href={`/projects/${stories[project]}/`}>
                {project} <ArrowRight size={16} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function Skills() {
  return (
    <section className="skills" id="skills">
      <p className="section-label">03 / SKILLS</p>
      <h2 className="section-title">Tools I work with.</h2>
      <p className="skills-hint">Pick a skill to see where I used it.</p>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <SkillGroup key={group.category} group={group} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Skills;
