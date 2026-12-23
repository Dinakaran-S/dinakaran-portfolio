import { motion } from "framer-motion";

const skillGroups = [
  {
    category: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "C", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend & Data",
    items: ["FastAPI", "Node.js", "Supabase", "NetworkX"],
  },
  {
    category: "Security & AI",
    items: ["Cybersecurity", "Cryptography", "Machine Learning", "LLM apps"],
  },
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <p className="section-label">03 / SKILLS</p>
      <h2 className="section-title">Tools I work with.</h2>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.div
            className="skill-group"
            key={group.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <h3>{group.category}</h3>
            <div className="project-tech">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;