import { motion } from "framer-motion";
import profile from "../content/profile.json"; // edit it at /admin/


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

        {profile.about.map((text) => (
          <p className="about-text" key={text}>
            {text}
          </p>
        ))}

        <div className="about-facts">
          {profile.facts.map((fact) => (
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
