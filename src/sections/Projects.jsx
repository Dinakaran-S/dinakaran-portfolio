import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import ProjectRunner from "../components/ProjectRunner";
import DemoVideo from "../components/DemoVideo";
import projects from "../content/projects.json"; // edit it at /admin/
import { track } from "../track";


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
