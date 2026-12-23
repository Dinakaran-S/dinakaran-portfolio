import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Fog Mode",
    description:
      "Finds every route between two stations, watches the riskiest train connection and suggests an alternative when it's at risk. Treats missing train data as uncertainty.",
    tech: ["React", "TypeScript", "Python"],
    link: "https://github.com/Dinakaran-S/fog-mode",
  },
  {
    title: "Sentry",
    description:
      "AI-assisted application security and website monitoring platform. Combines repository analysis, deterministic security checks and AI explanations.",
    tech: ["React", "Supabase", "AI", "Security"],
    link: "https://github.com/Dinakaran-S/sentry-1.0",
  },
  {
    title: "SENTINEL AI",
    description:
      "Industrial safety intelligence platform. Ten cooperating agents correlate sensor, permit and maintenance data to predict incidents before they happen.",
    tech: ["Python", "FastAPI", "Machine Learning"],
    link: "https://github.com/Dinakaran-S/safety-platform",
  },
  {
    title: "Pāṭhaka",
    description:
      "Manuscript reader for the Mahābhārata and Rāmāyaṇa with narration, characters, a timeline and a quiz in English, Hindi, Tamil and Telugu.",
    tech: ["JavaScript", "PWA", "AI"],
    link: "https://github.com/Dinakaran-S/pathaka",
  },
  {
    title: "PQC Hospital Mitigation Planning",
    description:
      "Planning for post-quantum cryptography migration in hospital systems.",
    tech: ["Cryptography", "Research"],
    link: "https://github.com/Dinakaran-S/pqc-hospital-mitigation-planning",
  },
  {
    title: "Obsidian",
    description: "A physics project.",
    tech: ["Physics"],
    link: "https://github.com/Dinakaran-S/obsidian",
  },
  {
    title: "WWE Site",
    description: "A WWE fan website.",
    tech: ["Web"],
    link: "https://github.com/Dinakaran-S/WWE",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <p className="section-label">02 / PROJECTS</p>
      <h2 className="section-title">Things I've been building.</h2>

      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.a
            className="project-card"
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="project-top">
              <h3>{project.title}</h3>
              <ArrowUpRight size={20} />
            </div>

            <p>{project.description}</p>

            <div className="project-tech">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

export default Projects;