import { motion } from "framer-motion";

const facts = [
  { label: "Based in", value: "Chennai, India" },
  { label: "Studying", value: "Computer Science Engineering" },
  { label: "Interests", value: "Software, Cybersecurity, Research" },
];

function About() {
  return (
    <section className="about" id="about">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <p className="section-label">01 / ABOUT</p>
        <h2 className="section-title">More than just writing code.</h2>

        <p className="about-text">
          I'm a Computer Science Engineering student who enjoys turning
          ideas into working software. I'm especially curious about
          cybersecurity and emerging technologies, and I learn best by
          building things and breaking them.
        </p>

        <div className="about-facts">
          {facts.map((fact) => (
            <div className="fact-card" key={fact.label}>
              <span>{fact.label}</span>
              <strong>{fact.value}</strong>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default About;