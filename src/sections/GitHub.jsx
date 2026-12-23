import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ActivityCalendar from "../components/ActivityCalendar";
import github from "../data/github.json"; // refresh it with: npm run stats

// The repos to show, best first. The daily update fills in their dates.
const chosen = ["fog-mode", "sentry-1.0", "safety-platform", "pathaka"];
const repos = chosen
  .map((name) => github.repos.find((repo) => repo.name === name))
  .filter(Boolean); // skips a repo that was renamed or made private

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
      <p className="section-label">04 / GITHUB</p>
      <h2 className="section-title">What I've been working on.</h2>

      <div className="lc-grid">
        <ActivityCalendar days={github.days} unit="commit" />

        <ul className="gh-repos">
          {repos.map((repo, index) => (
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
