import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import ProjectRunner from "../components/ProjectRunner";
import DemoVideo from "../components/DemoVideo";
import { track } from "../track";

// image: a file in public/projects/ (leave it out if there is no screenshot)
// video: a short silent video in public/videos/ (leave it out if there is none)
// demo:  the live site (leave it out if there is none)
// run:   true if the demo can run inside this page. Some sites block this.
// code:  the GitHub repo (leave it out if the repo is private)
// story: the name of its page in projects/ (leave it out if there is none)
// featured: true shows it large at the top. Use it for your best few.
// types: which filter buttons show this project
const projects = [
  {
    title: "Fog Mode",
    featured: true,
    types: ["Web"],
    description:
      "Protects your train connections. It checks every direct and one-change route, warns you when a connection is at risk and suggests which train to take instead. The online demo uses simulated trains.",
    tech: ["React", "TypeScript", "Python", "AWS"],
    image: "fog-mode.webp",
    video: "fog-mode.mp4",
    demo: "https://a4uvx1glb0.execute-api.ap-south-1.amazonaws.com/",
    code: "https://github.com/Dinakaran-S/fog-mode",
    story: "fog-mode",
  },
  {
    title: "Sentry",
    featured: true,
    types: ["Web", "AI", "Security"],
    description:
      "Upload a zip of your code and Sentry finds security problems, quoting the exact line for each one. It also watches the health of your website.",
    tech: ["React", "Supabase", "AI", "Security"],
    image: "sentry.webp",
    video: "sentry.mp4",
    // Hidden until the guest report is online, because the live site starts at a login.
    // When https://sentry-1-0.vercel.app/demo opens, remove the // from these two lines:
    // demo: "https://sentry-1-0.vercel.app/demo",
    // run: true,
    code: "https://github.com/Dinakaran-S/sentry-1.0",
    story: "sentry",
  },
  {
    title: "SENTINEL AI",
    featured: true,
    types: ["AI"],
    description:
      "Industrial safety platform. Ten cooperating agents combine sensor, permit and maintenance data to spot dangerous situations before they become incidents.",
    tech: ["Python", "FastAPI", "Machine Learning"],
    image: "sentinel-ai.webp",
    video: "sentinel-ai.mp4",
    code: "https://github.com/Dinakaran-S/safety-platform",
    story: "sentinel-ai",
  },
  {
    title: "BriefReady",
    types: ["Web", "AI"],
    description:
      "Turns a vague client message into a clear brief, and shows what is confirmed, unclear or missing. A two-person hackathon project. I worked on research and front end, and suggested its AI second opinion.",
    tech: ["React", "TypeScript", "Supabase", "Gemini"],
    image: "briefready.webp",
    demo: "https://brief-ready-livid-iota.vercel.app/",
    code: "https://github.com/Siddu3457/BriefReady",
    story: "briefready",
  },
  {
    title: "Pāṭhaka",
    types: ["Web", "AI"],
    description:
      "Read, hear and explore the Mahābhārata and Rāmāyaṇa, with narration, characters, a timeline and a quiz in four languages. Built by a team of four. I was the backend developer.",
    tech: ["JavaScript", "PWA", "AI"],
    image: "pathaka.webp",
    demo: "https://dinakaran-s.github.io/pathaka/",
    run: true,
    code: "https://github.com/Dinakaran-S/pathaka",
    story: "pathaka",
  },
  {
    title: "Neutron Stars & Cosmic Collisions",
    types: ["Web", "Research"],
    description:
      "University physics project by a team, on how neutron stars form and merge, with an interactive gravitational wave simulation based on the GW170817 event, and a quiz.",
    tech: ["JavaScript", "Physics", "Simulation"],
    image: "neutron-stars.webp",
    demo: "https://dinakaran-s.github.io/obsidian/",
    run: true,
    code: "https://github.com/Dinakaran-S/obsidian",
    story: "neutron-stars",
  },
  {
    title: "WWE Universe",
    types: ["Web"],
    description:
      "Fan site for exploring WWE superstars, comparing them side by side, and browsing events and championships.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "wwe-universe.webp",
    demo: "https://dinakaran-s.github.io/WWE/",
    run: true,
    code: "https://github.com/Dinakaran-S/WWE",
    story: "wwe-universe",
  },
  {
    title: "PQC Hospital Mitigation Planning",
    types: ["Security", "Research"],
    description:
      "Planning how hospitals can move to quantum-safe encryption before today's encryption can be broken.",
    tech: ["Cryptography", "Research"],
  },
];

const filters = ["All", "Web", "AI", "Security", "Research"];

function ProjectCard({ project, index, onRun }) {
  const picture = project.image && (
    <img
      className="project-image"
      src={`/projects/${project.image}`}
      alt={`Screenshot of ${project.title}`}
      width="960"
      height="600"
      loading="lazy"
    />
  );

  return (
    <motion.article
      className={project.featured ? "project-card project-featured" : "project-card project-small"}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1 }}
    >
      {project.video ? (
        <DemoVideo video={project.video} title={project.title}>
          {picture}
        </DemoVideo>
      ) : (
        picture
      )}

      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <div className="project-tech">
          {project.tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="project-links">
          {project.run && (
            <button
              className="project-run"
              onClick={() => {
                onRun(project);
                track("run", project.title);
              }}
              aria-label={`Run here: ${project.title}`}
            >
              Run here <Play size={16} />
            </button>
          )}
          {project.demo && (
            <a
              className={project.run ? "project-demo phone-only" : "project-demo"}
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              onClick={() => track("demo", project.title)}
              aria-label={`Live demo of ${project.title}`}
            >
              Live demo <ArrowUpRight size={16} />
            </a>
          )}
          {project.code && (
            <a
              href={project.code}
              target="_blank"
              rel="noreferrer"
              onClick={() => track("code", project.title)}
              aria-label={`Code for ${project.title}`}
            >
              Code <ArrowUpRight size={16} />
            </a>
          )}
          {project.story && (
            <a
              href={`/projects/${project.story}/`}
              aria-label={`Read the story of ${project.title}`}
            >
              Story <ArrowRight size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const [running, setRunning] = useState(null); // the project in the pop-up

  const visible = projects.filter(
    (project) => filter === "All" || project.types.includes(filter)
  );
  const featured = visible.filter((project) => project.featured);
  const others = visible.filter((project) => !project.featured);

  return (
    <section className="projects" id="projects">
      <p className="section-label">02 / PROJECTS</p>
      <h2 className="section-title">Things I've been building.</h2>

      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map((name) => (
          <button
            key={name}
            onClick={() => setFilter(name)}
            aria-pressed={filter === name}
          >
            {name}
          </button>
        ))}
      </div>

      {featured.length > 0 && (
        <div className="project-list">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              onRun={setRunning}
            />
          ))}
        </div>
      )}

      {others.length > 0 && (
        <>
          {featured.length > 0 && <p className="project-more">More projects</p>}
          <div className="project-list project-list-small">
            {others.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                onRun={setRunning}
              />
            ))}
          </div>
        </>
      )}

      {running && (
        <ProjectRunner project={running} onClose={() => setRunning(null)} />
      )}
    </section>
  );
}

export default Projects;
