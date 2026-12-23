import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ActivityCalendar from "../components/ActivityCalendar";
import CountUp from "../components/CountUp";
import stats from "../data/leetcode.json"; // refresh it with: npm run stats

const COLORS = { Easy: "var(--green)", Medium: "var(--yellow)", Hard: "var(--accent)" };

const RADIUS = 80;
const CIRCLE = 2 * Math.PI * RADIUS; // length of the full ring

// A level appears once you have solved at least one problem in it
const levels = stats.solved.filter((item) => item.solved > 0);
const totalSolved = levels.reduce((sum, item) => sum + item.solved, 0);

// Each colour takes a share of the ring and starts where the last one ended
const ring = levels.map((item, index) => {
  const before = levels.slice(0, index).reduce((sum, i) => sum + i.solved, 0);
  return {
    level: item.level,
    length: (item.solved / totalSolved) * CIRCLE,
    rotate: (before / totalSolved) * 360 - 90,
  };
});

// One row with a name, a number and a bar that fills up
function Bar({ name, value, percent, color, delay }) {
  const reduceMotion = useReducedMotion();

  return (
    <li>
      <div className="lc-row">
        <span>{name}</span>
        <span>
          <CountUp value={value} />
        </span>
      </div>
      <div className="lc-track">
        <motion.div
          className="lc-fill"
          style={{ background: color, width: `${percent}%`, transformOrigin: "left" }}
          initial={{ scaleX: reduceMotion ? 1 : 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
        />
      </div>
    </li>
  );
}

function LeetCode() {
  const reduceMotion = useReducedMotion();
  const topTopic = Math.max(...stats.topics.map((topic) => topic.solved));

  return (
    <section className="leetcode" id="leetcode">
      <p className="section-label">05 / LEETCODE</p>
      <h2 className="section-title">Practice, one problem at a time.</h2>

      <div className="lc-grid">
        {totalSolved > 0 && (
          <div className="lc-card lc-solved">
            <div className="lc-ring">
              <svg viewBox="0 0 200 200" aria-hidden="true">
                <circle cx="100" cy="100" r={RADIUS} stroke="#000" strokeWidth="32" />
                <circle cx="100" cy="100" r={RADIUS} stroke="#fff" strokeWidth="26" />
                {ring.map((part, index) => (
                  <motion.circle
                    key={part.level}
                    cx="100"
                    cy="100"
                    r={RADIUS}
                    stroke={COLORS[part.level]}
                    strokeWidth="26"
                    transform={`rotate(${part.rotate} 100 100)`}
                    initial={{ strokeDasharray: `${reduceMotion ? part.length : 0} ${CIRCLE}` }}
                    whileInView={{ strokeDasharray: `${part.length} ${CIRCLE}` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.5, ease: "easeOut" }}
                  />
                ))}
              </svg>
              <p>
                <strong><CountUp value={totalSolved} /></strong> solved
              </p>
            </div>

            <ul className="lc-bars">
              {levels.map((item, index) => (
                <Bar
                  key={item.level}
                  name={item.level}
                  value={item.solved}
                  percent={(item.solved / totalSolved) * 100}
                  color={COLORS[item.level]}
                  delay={index * 0.15}
                />
              ))}
            </ul>
          </div>
        )}

        <ActivityCalendar days={stats.days} unit="submission" showStreak />

        <div className="lc-card lc-topics">
          <h3>Top topics</h3>
          <ul className="lc-bars">
            {stats.topics.map((topic, index) => (
              <Bar
                key={topic.name}
                name={topic.name}
                value={topic.solved}
                percent={(topic.solved / topTopic) * 100}
                color="#000"
                delay={index * 0.1}
              />
            ))}
          </ul>
        </div>

        <div className="lc-card lc-languages">
          <h3>Solved in</h3>
          <ul>
            {stats.languages.map((language) => (
              <li key={language.name}>
                <strong><CountUp value={language.solved} /></strong>
                {language.name}
              </li>
            ))}
          </ul>
          <div className="project-links">
            <a
              className="project-demo"
              href={`https://leetcode.com/u/${stats.username}/`}
              target="_blank"
              rel="noreferrer"
            >
              LeetCode profile <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeetCode;
