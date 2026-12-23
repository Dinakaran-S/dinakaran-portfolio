import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

const achievements = [
  {
    title: "Achievement title",
    detail: "Hackathon, competition, certification or recognition, plus the year.",
  },
  {
    title: "Another achievement",
    detail: "A short line about what you did and the result.",
  },
  {
    title: "Third achievement",
    detail: "Replace these three with your real ones.",
  },
];

function Achievements() {
  return (
    <section className="achievements" id="achievements">
      <p className="section-label">05 / ACHIEVEMENTS</p>
      <h2 className="section-title">Milestones along the way.</h2>

      <div className="achievement-list">
        {achievements.map((item, index) => (
          <motion.div
            className="achievement-item"
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Trophy size={22} />
            <div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;