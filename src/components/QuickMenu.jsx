import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";

// Everything you can jump to. "/#about" also works from the story pages.
const places = [
  { name: "About", kind: "Section", href: "/#about" },
  { name: "Projects", kind: "Section", href: "/#projects" },
  { name: "Skills", kind: "Section", href: "/#skills" },
  { name: "LeetCode", kind: "Section", href: "/#leetcode" },
  { name: "GitHub activity", kind: "Section", href: "/#github" },
  { name: "Achievements", kind: "Section", href: "/#achievements" },
  { name: "Contact", kind: "Section", href: "/#contact" },
  { name: "Resume", kind: "Page", href: "/resume/" },
  { name: "Fog Mode", kind: "Project", href: "/projects/fog-mode/" },
  { name: "Sentry", kind: "Project", href: "/projects/sentry/" },
  { name: "SENTINEL AI", kind: "Project", href: "/projects/sentinel-ai/" },
  { name: "BriefReady", kind: "Project", href: "/projects/briefready/" },
  { name: "Pāṭhaka", kind: "Project", href: "/projects/pathaka/" },
  { name: "Neutron Stars", kind: "Project", href: "/projects/neutron-stars/" },
  { name: "WWE Universe", kind: "Project", href: "/projects/wwe-universe/" },
  { name: "GitHub profile", kind: "Link", href: "https://github.com/Dinakaran-S" },
  { name: "LinkedIn", kind: "Link", href: "https://linkedin.com/in/dinakaran-s-14b95b388" },
];

// "Pāṭhaka" becomes "pathaka", so people can find it on a normal keyboard
function simplify(text) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function QuickMenu() {
  const dialogRef = useRef(null);
  const [search, setSearch] = useState("");

  const found = places.filter((place) =>
    simplify(`${place.name} ${place.kind}`).includes(simplify(search.trim()))
  );

  function open() {
    setSearch("");
    dialogRef.current.showModal(); // built into the browser, closes with Esc
  }

  useEffect(() => {
    function onKey(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialogRef.current.open) dialogRef.current.close();
        // Another pop-up, such as a running project, may already be open
        else if (!document.querySelector("dialog[open]")) open();
      }
    }
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  // Up and down move through the search box and the results
  function moveFocus(event) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const stops = [...dialogRef.current.querySelectorAll("input, li a")];
    const step = event.key === "ArrowDown" ? 1 : -1;
    const next = stops.indexOf(document.activeElement) + step;
    stops[(next + stops.length) % stops.length].focus();
  }

  function openFirst(event) {
    event.preventDefault();
    dialogRef.current.querySelector("li a")?.click();
  }

  return (
    <>
      <button
        className="theme-button quick-button"
        onClick={open}
        aria-label="Search this site"
        title="Search (Ctrl+K)"
      >
        <Search size={20} />
      </button>

      <dialog
        ref={dialogRef}
        className="quick-menu"
        aria-label="Search this site"
        onKeyDown={moveFocus}
        onClick={(event) => {
          // A click on the dark area around the window lands on the dialog itself
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
      >
        <div className="quick-window">
          <form onSubmit={openFirst}>
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Where to?"
              aria-label="Search sections and projects"
              autoComplete="off"
              autoFocus
            />
            <button
              type="button"
              onClick={() => dialogRef.current.close()}
              aria-label="Close search"
            >
              <X size={20} />
            </button>
          </form>

          <ul>
            {found.map((place) => (
              <li key={place.href}>
                <a href={place.href} onClick={() => dialogRef.current.close()}>
                  {place.name} <span>{place.kind}</span>
                </a>
              </li>
            ))}
          </ul>
          <p role="status">{found.length === 0 && "Nothing found."}</p>
        </div>
      </dialog>
    </>
  );
}

export default QuickMenu;
