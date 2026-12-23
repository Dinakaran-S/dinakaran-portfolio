import { motion } from "framer-motion";

const research = [
  {
    year: "2026",
    title: "Post-Quantum Cryptography in Hospitals",
    description:
      "Planning how healthcare systems can migrate to quantum-safe encryption before current standards become breakable.",
    tags: ["Cryptography", "Healthcare"],
  },
  {
    year: "2026",
    title: "Context-Aware Industrial Safety",
    description:
      "Combining sensor data with permits and maintenance context to predict incidents instead of reacting to single alarms.",
    tags: ["Machine Learning", "Safety"],
  },
  {
    year: "2026",
    title: "Evidence-First Application Security",
    description:
      "Using deterministic analysis as the foundation and AI only to explain and prioritise findings.",
    tags: ["Cybersecurity", "AI"],
  },
];

function Research() {
  return (
    <section className="research" id="research">
      <p className="section-label">03 / RESEARCH</p>
      <h2 className="section-title">Exploring the future of technology.</h2>

      <div className="research-list">
        {research.map((item, index) => (
          <motion.div
            className="research-item"
            key={item.title}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <span className="research-year">{item.year}</span>

            <div className="research-body">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="project-tech">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Research;