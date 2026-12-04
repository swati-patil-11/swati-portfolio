import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import CodingProfiles from "./components/CodingProfiles";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import { profiles } from "./data/portfolio";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <CodingProfiles />
        <Projects />
        <Certificates />
        <Contact />
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="logo-mark" aria-hidden="true">
              SP
            </span>
            <span>Swati Patil · Kolhapur, Maharashtra</span>
          </div>

          <div className="footer-links">
            <a
              href={profiles.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href={profiles.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href={profiles.leetcode}
              target="_blank"
              rel="noopener noreferrer"
            >
              LeetCode
            </a>
            <a
              href={profiles.codechef}
              target="_blank"
              rel="noopener noreferrer"
            >
              CodeChef
            </a>
            <a
              href={profiles.gfg}
              target="_blank"
              rel="noopener noreferrer"
            >
              GeeksforGeeks
            </a>
            <a href={profiles.email}>Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
