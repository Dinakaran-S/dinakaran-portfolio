import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import projects from "../content/projects.json";
import skillGroups from "../content/skills.json"; // edit both at /admin/

// The projects that prove a skill. A project that was renamed or removed is skipped.
function projectsFor(skill) {
  return projects.filter((project) => skill.usedIn.includes(project.title));
}

// The best page to show for a project
function linkFor(project) {
  return project.story ? `/projects/${project.story}/` : project.demo || project.code;
}

function SkillGroup({ group, index }) {
  // Each box starts with its first proven skill open, so people see what a click does
  const [selected, setSelected] = useState(() =>
    group.items.find((item) => projectsFor(item).length > 0)
  );

  return (
    <motion.div
      className="skill-group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <h3>{group.category}</h3>

      <div className="project-tech">
        {group.items.map((item) =>
          projectsFor(item).length > 0 ? (
            <button
              key={item.name}
              onClick={() => setSelected(item)}
              aria-pressed={selected === item}
            >
              {item.name}
            </button>
          ) : (
            <span key={item.name}>{item.name}</span>
          )
        )}
      </div>

      {selected && (
        <div className="skill-proof" aria-live="polite">
          <p>{selected.name} is used in</p>
          <ul>
            {projectsFor(selected).map((project) => (
              <li key={project.title}>
                {linkFor(project) ? (
                  <a href={linkFor(project)}>
                    {project.title} <ArrowRight size={16} />
                  </a>
                ) : (
                  <strong>{project.title}</strong>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
}

function Skills() {
  return (
    <section className="skills" id="skills">
      <p className="section-label">03 / SKILLS</p>
      <h2 className="section-title">Tools I work with.</h2>
      <p className="skills-hint">Pick a skill to see where I used it.</p>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <SkillGroup key={group.category} group={group} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Skills;
