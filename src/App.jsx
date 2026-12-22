
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Sparkles
} from "lucide-react";

import "./App.css";

function App() {
  return (
    <main>
      <motion.nav
        className="navbar"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <a href="#" className="logo">D<span>.</span></a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#research">Research</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's talk <ArrowUpRight size={16} />
        </a>
      </motion.nav>

      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="availability">
            <span className="status-dot" />
            OPEN TO LEARNING & COLLABORATION
          </div>

          <p className="hero-intro">HELLO, I'M</p>

          <h1>
            Dinakaran<span>.</span>
          </h1>

          <h2>
            Building technology.
            <br />
            Exploring <span>what's next.</span>
          </h2>

          <p className="hero-description">
            Computer Science Engineering student passionate
            about software development, cybersecurity,
            and emerging technologies.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore my work <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-button">
              Get in touch
            </a>
          </div>
<div className="social-links">
  <a
    href="https://github.com/Dinakaran-S"
    target="_blank"
    rel="noreferrer"
  >
    GitHub <ArrowUpRight size={14} />
  </a>

  <a
    href="https://linkedin.com/in/dinakaran-s-14b95b388"
    target="_blank"
    rel="noreferrer"
  >
    LinkedIn <ArrowUpRight size={14} />
  </a>

  <span>CHENNAI, INDIA</span>
</div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <div className="visual-circle circle-one" />
          <div className="visual-circle circle-two" />

          <div className="visual-card">
            <Sparkles size={25} />
            <h3>Think.</h3>
            <h3>Build.</h3>
            <h3>Innovate.</h3>
            <p>Driven by curiosity.</p>
            <Code2 size={25} />
          </div>

          <div className="floating-tag tag-one">Software</div>
          <div className="floating-tag tag-two">Research</div>
          <div className="floating-tag tag-three">Cybersecurity</div>
        </motion.div>
      </section>

      <section className="placeholder-section" id="about">
        <p>01 / ABOUT</p>
        <h2>More than just writing code.</h2>
        <p>My journey in technology starts here.</p>
      </section>

      <section className="placeholder-section" id="projects">
        <p>02 / PROJECTS</p>
        <h2>Things I've been building.</h2>
      </section>

      <section className="placeholder-section" id="research">
        <p>03 / RESEARCH</p>
        <h2>Exploring the future of technology.</h2>
      </section>

      <section className="placeholder-section" id="contact">
        <p>04 / CONTACT</p>
        <h2>Let's create something meaningful.</h2>
      </section>
    </main>
  );
}

export default App;
