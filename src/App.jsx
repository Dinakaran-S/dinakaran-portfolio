import { useEffect } from "react";
import "./App.css";
import "./brutalism.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Research from "./sections/Research";
import Skills from "./sections/Skills";
import LeetCode from "./sections/LeetCode";
import GitHub from "./sections/GitHub";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import Background from "./components/Background";
function App() {
  // Coming from a story page, the address ends in #projects. The section only
  // exists once React has drawn it, so scroll there now.
  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
  }, []);

  return (
    <>
      <Background />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Research />
        <Skills />
        <LeetCode />
        <GitHub />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;