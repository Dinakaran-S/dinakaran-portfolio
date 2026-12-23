import { ArrowRight, House } from "lucide-react";
import Background from "./components/Background";
import Footer from "./components/Footer";
import ThemeToggle from "./components/ThemeToggle";

// Hosts show 404.html when someone opens a link that doesn't exist
function NotFoundPage() {
  return (
    <div className="not-found-page">
      <Background />

      <header className="navbar">
        <a href="/" className="logo" aria-label="D. Go home">D<span>.</span></a>
        <ThemeToggle />
      </header>

      <main className="not-found">
        <p className="not-found-code">404</p>
        <h1>This page doesn't exist.</h1>
        <p>The link may be old or have a typo.</p>

        <div className="hero-actions">
          <a href="/" className="primary-button">
            <House size={18} /> Go home
          </a>
          <a href="/#projects" className="secondary-button">
            See my projects <ArrowRight size={18} />
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default NotFoundPage;
