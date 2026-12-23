import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// Newest first. To show a certificate image, put the file in
// public/certificates/ and set `image` to its name (or leave it as "").
// preview is a smaller copy for the card. It is optional.
const achievements = [
  {
    title: "Winter Hacks, Bharat Builds Tour",
    org: "WeMakeDevs × AWS Builder Center",
    date: "17–20 Dec 2026",
    detail:
      "Online hackathon (Event 03 of the Bharat Builds Tour). Built a project on AWS around the winter and festive season theme.",
    tags: ["Hackathon", "AWS", "Participant"],
    image: "winter-hacks.jpg",
    preview: "winter-hacks.webp",
  },
  {
    title: "Adobe University Hackathon",
    org: "Adobe, via Unstop",
    date: "9 Aug 2026",
    detail:
      "Took part in the Adobe University Hackathon, representing Amrita Vishwa Vidyapeetham, Chennai.",
    tags: ["Hackathon", "Adobe", "Participant"],
    image: "adobe-hackathon.jpg",
    preview: "adobe-hackathon.webp",
  },
  {
    title: "System Siege (24-hour hackathon)",
    org: "GeeksforGeeks Campus Body, Amrita Chennai",
    date: "16–17 Jul 2026",
    detail:
      "Competed non-stop for 24 hours as Team FBI Cortex.",
    tags: ["Hackathon", "24 hours", "Participant"],
    image: "system-siege.jpg",
    preview: "system-siege.webp",
  },
  {
    title: "Tantrotsav, Flash 2.0",
    org: "Amrita Vishwa Vidyapeetham, Chennai",
    date: "18–19 Feb 2026",
    detail:
      "Participated in the Flash 2.0 event of Tantrotsav, a national-level tech fest (4th edition).",
    tags: ["Tech fest", "National level", "Participant"],
    image: "tantrotsav.jpg",
    preview: "tantrotsav.webp",
  },
  {
    title: "Hack-A-Ruckus 2.0, Random(Compile) 2.0",
    org: "Amrita Vishwa Vidyapeetham, Chennai",
    date: "Online prelims",
    detail:
      "Took part in the online prelims as Team The Trio.",
    tags: ["Hackathon", "Prelims", "Participant"],
    image: "hack-a-ruckus.jpg",
    preview: "hack-a-ruckus.webp",
  },
];

const SHORT_LIST = 3; // how many show before you press the button

function Achievements() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? achievements : achievements.slice(0, SHORT_LIST);

  return (
    <section className="achievements" id="achievements">
      <p className="section-label">06 / ACHIEVEMENTS</p>
      <h2 className="section-title">Milestones along the way.</h2>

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

            <span className="achievement-date">{item.date}</span>
            <h3>{item.title}</h3>

            <div className="achievement-text">
              <p className="achievement-org">{item.org}</p>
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