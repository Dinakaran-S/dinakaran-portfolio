import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import CountUp from "../components/CountUp";
import github from "../data/github.json"; // refresh it with: npm run stats

const WEEKS = 26;
const DAY = 24 * 60 * 60 * 1000;

// Dates are handled as UTC midnights, so time zones can't shift a square
const today = new Date(new Date().toISOString().slice(0, 10));
const firstDay = new Date(today - (today.getUTCDay() + (WEEKS - 1) * 7) * DAY); // a Sunday

// One square per day, from the first Sunday until today
const squares = [];
for (let time = firstDay.getTime(); time <= today.getTime(); time += DAY) {
  const date = new Date(time).toISOString().slice(0, 10);
  squares.push({ date, commits: github.days[date] ?? 0 });
}

const totalCommits = squares.reduce((sum, day) => sum + day.commits, 0);
const activeDays = squares.filter((day) => day.commits > 0).length;

// 0 = no commits, 4 = a very busy day
function level(commits) {
  if (commits === 0) return 0;
  if (commits < 3) return 1;
  if (commits < 6) return 2;
  if (commits < 10) return 3;
  return 4;
}

function showDate(date) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function GitHub() {
  return (
    <section className="github" id="github">
      <p className="section-label">06 / GITHUB</p>
      <h2 className="section-title">What I've been working on.</h2>

      <div className="lc-grid">
        <div className="lc-card gh-activity">
          <div className="gh-numbers">
            <p><strong><CountUp value={totalCommits} /></strong> commits</p>
            <p><strong><CountUp value={activeDays} /></strong> active days</p>
            <p>in the last {WEEKS} weeks</p>
          </div>

          <motion.div
            className="gh-squares"
            role="img"
            aria-label={`${totalCommits} commits on ${activeDays} days in the last ${WEEKS} weeks`}
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.3 }}
          >
            {squares.map((day, index) => (
              <motion.span
                key={day.date}
                className={`gh-level-${level(day.commits)}`}
                title={`${showDate(day.date)}: ${day.commits} commits`}
                variants={{ hidden: { opacity: 0, scale: 0 }, shown: { opacity: 1, scale: 1 } }}
                transition={{ duration: 0.25, delay: Math.floor(index / 7) * 0.04 }}
              />
            ))}
          </motion.div>
        </div>

        <ul className="gh-repos">
          {github.repos.slice(0, 4).map((repo, index) => (
            <motion.li
              key={repo.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <a
                href={`https://github.com/${github.username}/${repo.name}`}
                target="_blank"
                rel="noreferrer"
              >
                <strong>{repo.name} <ArrowUpRight size={16} /></strong>
                <span>{repo.language}</span>
                <span>Updated {showDate(repo.pushed)}</span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default GitHub;
