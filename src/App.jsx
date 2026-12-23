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
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import Background from "./components/Background";
function App() {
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
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;