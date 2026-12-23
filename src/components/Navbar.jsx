import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import QuickMenu from "./QuickMenu";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#achievements", label: "Hackathons" },
  { href: "/resume/", label: "Resume" },
  { href: "#contact", label: "Contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(""); // the section on screen, like "#about"

  useEffect(() => {
    // Watches a thin line across the middle of the screen.
    // The section that touches it is the one you are reading.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          if (entry.isIntersecting) setCurrent(href);
          else setCurrent((old) => (old === href ? "" : old));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    for (const link of links) {
      if (!link.href.startsWith("#")) continue; // the resume is a page, not a section
      const section = document.querySelector(link.href);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <a href="#" className="logo" aria-label="D. Back to top">D<span>.</span></a>

      <div className={open ? "nav-links open" : "nav-links"}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            aria-current={current === link.href ? "true" : undefined}
          >
            {link.label}
          </a>
        ))}
      </div>

      <a href="#contact" className="nav-button">
        Let's talk <ArrowUpRight size={16} />
      </a>

      <QuickMenu />
      <ThemeToggle />

      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
    </motion.nav>
  );
}

export default Navbar;
