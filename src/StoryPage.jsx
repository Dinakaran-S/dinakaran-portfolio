import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./components/ThemeToggle";
import Footer from "./components/Footer";
import stories from "./stories";
import { track } from "./track";

// Blocks slide up when you scroll to them
const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5 },
};

function StoryPage({ name }) {
  const story = stories[name];
  const others = Object.entries(stories).filter(([key]) => key !== name);

  return (
    <>
      <header className="navbar">
        <a href="/" className="logo" aria-label="Home">D<span>.</span></a>
        <a href="/#projects" className="story-back">
          <ArrowLeft size={18} /> All projects
        </a>
        <ThemeToggle />
      </header>

      <main className="story">
        <div className="story-top">
          <div>
            <p className="section-label">PROJECT STORY</p>
            <h1>{story.title}</h1>
            <p className="story-tagline">{story.tagline}</p>

            <div className="project-tech">
              {story.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="project-links">
              {story.demo && (
                <a
                  className="project-demo"
                  href={story.demo}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => track("demo", story.title)}
                >
                  Live demo <ArrowUpRight size={16} />
                </a>
              )}
              <a
                href={story.code}
                target="_blank"
                rel="noreferrer"
                onClick={() => track("code", story.title)}
              >
                Code <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <img
            className="project-image"
            src={`/projects/${story.image}`}
            alt={`Screenshot of ${story.title}`}
            width="960"
            height="600"
          />
        </div>

        <dl className="story-facts">
          {story.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <motion.section {...reveal}>
          <h2>The problem</h2>
          {story.problem.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </motion.section>

        <motion.section {...reveal}>
          <h2>What I built</h2>
          <ul>
            {story.built.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </motion.section>

        <section>
          <h2>How it works</h2>
          <ol className="story-flow">
            {story.diagram.map((step, index) => (
              <motion.li
                key={step.title}
                {...reveal}
                transition={{ duration: 0.4, delay: index * 0.12 }}
              >
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </motion.li>
            ))}
          </ol>
        </section>

        <section>
          <h2>What was hard</h2>
          <div className="story-hard">
            {story.hard.map((item) => (
              <motion.div key={item.title} {...reveal}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <motion.section {...reveal}>
          <h2>What I learned</h2>
          <ul>
            {story.learned.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </motion.section>

        <nav className="story-next" aria-label="More project stories">
          {others.map(([key, other]) => (
            <a key={key} href={`/projects/${key}/`}>
              {other.title} <ArrowRight size={20} />
            </a>
          ))}
        </nav>
      </main>

      <Footer />
    </>
  );
}

export default StoryPage;
