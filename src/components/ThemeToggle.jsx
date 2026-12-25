import { useState } from "react";
import { Moon, Sun } from "lucide-react";

function ThemeToggle() {
  // index.html sets data-theme before the page appears, so start from that.
  // There is no document while scripts/prerender.mjs writes the pages.
  const [theme, setTheme] = useState(
    () => globalThis.document?.documentElement.dataset.theme || "dark"
  );
  const isDark = theme === "dark";

  function toggle() {
    const next = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);

    try {
      localStorage.setItem("theme", next); // remembered for the next visit
    } catch {
      // storage can be blocked in private windows; the toggle still works
    }
  }

  return (
    <button
      className="theme-button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}

export default ThemeToggle;
