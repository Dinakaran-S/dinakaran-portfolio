import { motion } from "framer-motion";

const facts = [
  { label: "Studying", value: "B.Tech CSE, 2nd year" },
  { label: "College", value: "Amrita Vishwa Vidyapeetham, Chennai" },
  { label: "Interests", value: "Software, Cybersecurity, Research" },
  { label: "Looking for", value: "Internships and collaborations" },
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
          I'm a 2nd year B.Tech Computer Science Engineering student at
          Amrita Vishwa Vidyapeetham, Chennai, who enjoys turning ideas into working
          software. I've built a train connection tracker, a code security
          platform and an industrial safety dashboard, and I took part in
          five hackathons and tech events in 2026.
        </p>

        <p className="about-text">
          I'm especially curious about cybersecurity and AI, and I'm looking
          for an internship where I can build real products and keep learning.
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
