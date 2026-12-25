import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import PhotoFrame from "../components/PhotoFrame";
import profile from "../content/profile.json"; // edit it at /admin/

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
          {profile.badge}
        </div>

        <p className="hero-intro">HELLO, I'M</p>

        <h1>
          Dinakaran<span>.</span>
        </h1>

        <h2>
          Building <span>what's next.</span>
        </h2>

        <p className="hero-description">{profile.intro}</p>

        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            My work <ArrowUpRight size={18} />
          </a>
          <a href="#contact" className="secondary-button">
            Contact
          </a>
          <a href="/resume/" className="secondary-button resume-button">
            <FileText size={18} /> Resume
          </a>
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
        {profile.photo ? (
          <PhotoFrame src={`/photos/${profile.photo}`} name="Dinakaran S" />
        ) : (
          <div className="photo-frame">
            <p>Person unavailable</p>
          </div>
        )}
      </motion.div>
    </section>
  );
}

export default Hero;
