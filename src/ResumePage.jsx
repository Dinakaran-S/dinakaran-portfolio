import { ArrowLeft, Download } from "lucide-react";
import ThemeToggle from "./components/ThemeToggle";
import QuickMenu from "./components/QuickMenu";
import Footer from "./components/Footer";
import resume from "./content/resume.json"; // edit it at /admin/
import { track } from "./track";

// The browser's print window can save the page as a PDF
function savePdf() {
  track("resume", "Save as PDF");
  window.print();
}

function ResumePage() {
  return (
    <>
      <header className="navbar">
        <a href="/" className="logo" aria-label="D. Go home">D<span>.</span></a>
        <a href="/" className="story-back">
          <ArrowLeft size={18} /> Home
        </a>
        <QuickMenu />
        <ThemeToggle />
      </header>

      <main className="resume">
        <button className="primary-button resume-save" onClick={savePdf}>
          <Download size={18} /> Save as PDF
        </button>

        <article className="resume-sheet">
          <h1>{resume.name}</h1>
          <p className="resume-headline">{resume.headline}</p>
          <ul className="resume-contact">
            <li>{resume.location}</li>
            <li><a href={`mailto:${resume.email}`}>{resume.email}</a></li>
            {resume.phone && <li>{resume.phone}</li>}
            <li><a href="https://dinakaran.cv">dinakaran.cv</a></li>
            <li><a href="https://github.com/Dinakaran-S">github.com/Dinakaran-S</a></li>
            <li>
              <a href="https://linkedin.com/in/dinakaran-s-14b95b388">
                linkedin.com/in/dinakaran-s-14b95b388
              </a>
            </li>
          </ul>

          <h2>Education</h2>
          <div className="resume-row">
            <h3>{resume.degree}</h3>
            {resume.dates && <span>{resume.dates}</span>}
          </div>
          <p>
            {[resume.college, resume.cgpa].filter(Boolean).join(" · ")}
          </p>

          {resume.experience.length > 0 && <h2>Experience</h2>}
          {resume.experience.map((job) => (
            <section key={job.title}>
              <div className="resume-row">
                <h3>{job.title}</h3>
                <span>{job.dates}</span>
              </div>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          ))}

          <h2>Projects</h2>
          {resume.projects.map((project) => (
            <section key={project.title}>
              <div className="resume-row">
                <h3>
                  {project.link ? <a href={project.link}>{project.title}</a> : project.title}
                </h3>
                <span>{project.tech}</span>
              </div>
              <ul>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          ))}

          <h2>Skills</h2>
          {resume.skills.map((skill) => (
            <p key={skill.label}>
              <strong>{skill.label}:</strong> {skill.text}
            </p>
          ))}

          <h2>Hackathons and events</h2>
          {resume.events.map((event) => (
            <div className="resume-row" key={event.title}>
              <p>{event.title}</p>
              <span>{event.date}</span>
            </div>
          ))}
        </article>
      </main>

      <Footer />
    </>
  );
}

export default ResumePage;
