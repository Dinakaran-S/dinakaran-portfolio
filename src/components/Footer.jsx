function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Dinakaran. All rights reserved.</p>

      <div className="footer-links">
        <a href="https://github.com/Dinakaran-S" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/dinakaran-s-14b95b388"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}

export default Footer;