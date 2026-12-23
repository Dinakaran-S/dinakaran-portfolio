import { motion } from "framer-motion";
import { ArrowUpRight, Trophy } from "lucide-react";

// Newest first. To show a certificate image, put the file in
// public/certificates/ and set `image` to its name (or leave it as "").
const achievements = [
  {
    title: "Winter Hacks, Bharat Builds Tour",
    org: "WeMakeDevs × AWS Builder Center",
    date: "17–20 Dec 2026",
    detail:
      "Online hackathon (Event 03 of the Bharat Builds Tour). Built a project on AWS around the winter and festive season theme.",
    tags: ["Hackathon", "AWS", "Participant"],
    image: "winter-hacks.png",
  },
  {
    title: "Adobe University Hackathon",
    org: "Adobe, via Unstop",
    date: "9 Aug 2026",
    detail:
      "Took part in the Adobe University Hackathon, representing Amrita Vishwa Vidyapeetham, Chennai.",
    tags: ["Hackathon", "Adobe", "Participant"],
    image: "adobe-hackathon.png",
  },
  {
    title: "System Siege (24-hour hackathon)",
    org: "GeeksforGeeks Campus Body, Amrita Chennai",
    date: "16–17 Jul 2026",
    detail:
      "Competed non-stop for 24 hours as Team FBI Cortex.",
    tags: ["Hackathon", "24 hours", "Participant"],
    image: "system-siege.png",
  },
  {
    title: "Tantrotsav, Flash 2.0",
    org: "Amrita Vishwa Vidyapeetham, Chennai",
    date: "18–19 Feb 2026",
    detail:
      "Participated in the Flash 2.0 event of Tantrotsav, a national-level tech fest (4th edition).",
    tags: ["Tech fest", "National level", "Participant"],
    image: "tantrotsav.png",
  },
  {
    title: "Hack-A-Ruckus 2.0, Random(Compile) 2.0",
    org: "Amrita Vishwa Vidyapeetham, Chennai",
    date: "Online prelims",
    detail:
      "Took part in the online prelims as Team The Trio.",
    tags: ["Hackathon", "Prelims", "Participant"],
    image: "hack-a-ruckus.png",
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

            <div className="achievement-body">
              <div className="achievement-head">
                <h3>{item.title}</h3>
                <span className="achievement-date">{item.date}</span>
              </div>

              <p className="achievement-org">{item.org}</p>
              <p>{item.detail}</p>

              <div className="project-tech">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              {item.image && (
                <a
                  className="achievement-link"
                  href={`/certificates/${item.image}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  View certificate <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;