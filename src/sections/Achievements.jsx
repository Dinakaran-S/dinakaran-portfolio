import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import achievements from "../content/events.json"; // edit it at /admin/


const SHORT_LIST = 3; // how many show before you press the button

function Achievements() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? achievements : achievements.slice(0, SHORT_LIST);

  return (
    <section className="achievements" id="achievements">
      <p className="section-label">06 / HACKATHONS</p>
      <h2 className="section-title">Hackathons and events.</h2>

      {/* The project-* classes are shared with the Projects section,
          so both sets of cards look the same */}
      <div className="project-grid">
        {visible.map((item, index) => (
          <motion.article
            className="project-card achievement-card"
            key={item.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
          >
            {item.image && (
              <img
                className="project-image certificate-image"
                src={`/certificates/${item.preview || item.image}`}
                alt={`Certificate for ${item.title}`}
                width="1600"
                height="1131"
                loading="lazy"
              />
            )}

            {item.date && <span className="achievement-date">{item.date}</span>}
            <h3>{item.title}</h3>

            <div className="achievement-text">
              {item.org && <p className="achievement-org">{item.org}</p>}
              <p>{item.detail}</p>
            </div>

            <div className="project-tech">
              {item.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            {item.image && (
              <div className="project-links">
                <a
                  className="project-demo"
                  href={`/certificates/${item.image}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View certificate for ${item.title}`}
                >
                  View certificate <ArrowUpRight size={16} />
                </a>
              </div>
            )}
          </motion.article>
        ))}
      </div>

      {achievements.length > SHORT_LIST && (
        <button
          className="secondary-button show-all"
          onClick={() => setShowAll(!showAll)}
          aria-expanded={showAll}
        >
          {showAll ? "Show fewer" : `Show all ${achievements.length}`}
        </button>
      )}
    </section>
  );
}

export default Achievements;