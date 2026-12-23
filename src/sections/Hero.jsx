import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Download, FileText, Sparkles } from "lucide-react";

// Put your PDF in the public/ folder, then write its name here,
// for example "/Dinakaran-Resume.pdf". The button then downloads it.
// While this is "", the page says "Resume soon".
const RESUME = "";

function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="availability">
          <span className="status-dot" />
          OPEN TO COLLABORATION
        </div>

        <p className="hero-intro">HELLO, I'M</p>

        <h1>
          Dinakaran<span>.</span>
        </h1>

        <h2>
          Building <span>what's next.</span>
        </h2>

        <p className="hero-description">
          2nd year B.Tech CSE student in Chennai.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            My work <ArrowUpRight size={18} />
          </a>
          <a href="#contact" className="secondary-button">
            Contact
          </a>
          {RESUME ? (
            <a href={RESUME} download className="secondary-button resume-button">
              <Download size={18} /> Resume
            </a>
          ) : (
            <span className="resume-pending">
              <FileText size={18} /> Resume soon
            </span>
          )}
        </div>

        <div className="social-links">
          <a href="https://github.com/Dinakaran-S" target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={14} />
          </a>
          <a
            href="https://linkedin.com/in/dinakaran-s-14b95b388"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <ArrowUpRight size={14} />
          </a>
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
          <Code2 size={25} />
        </div>

        <div className="floating-tag tag-one">Software</div>
        <div className="floating-tag tag-two">Research</div>
        <div className="floating-tag tag-three">Cybersecurity</div>
      </motion.div>
    </section>
  );
}

export default Hero;
