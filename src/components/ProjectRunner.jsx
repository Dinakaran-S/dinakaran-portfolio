import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

// Shows a live project in a pop-up, inside your portfolio.
// project: the project to run. onClose: what to do when it closes.
function ProjectRunner({ project, onClose }) {
  const dialogRef = useRef(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const dialog = dialogRef.current;

    // showModal() is built into the browser. It keeps the keyboard inside
    // the pop-up and closes it when you press Esc.
    if (!dialog.open) dialog.showModal();

    // Stop the page behind from scrolling while the pop-up is open
    document.documentElement.classList.add("runner-open");
    return () => document.documentElement.classList.remove("runner-open");
  }, []);

  function closeOnBackdrop(event) {
    // A click on the dark area around the window lands on the dialog itself
    if (event.target === dialogRef.current) dialogRef.current.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="runner"
      aria-label={`${project.title}, running`}
      onClose={onClose}
      onClick={closeOnBackdrop}
    >
      <div className="runner-window">
        <div className="runner-bar">
          <strong>{project.title}</strong>

          <a href={project.demo} target="_blank" rel="noreferrer">
            Open in new tab <ArrowUpRight size={16} />
          </a>

          <button onClick={() => dialogRef.current.close()} aria-label="Close project">
            <X size={20} />
          </button>
        </div>

        <div className="runner-screen">
          {loading && <p role="status">Starting {project.title}...</p>}
          <iframe
            src={project.demo}
            title={project.title}
            allow="autoplay; fullscreen; clipboard-write"
            onLoad={() => setLoading(false)}
          />
        </div>
      </div>
    </dialog>
  );
}

export default ProjectRunner;
