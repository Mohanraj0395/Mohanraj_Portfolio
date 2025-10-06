import React from "react";
import Navbar from "./components/Navbar";
import Intro from "./components/Intro";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Timeline from "./components/Timeline";
import Certifications from "./components/Certifications";
import Resume from "./components/Resume";

function App() {
  return (
    <div>
    
        <Navbar />
        <Intro />
        <About />
        <Skills />
        <Timeline />
        <Projects />
        <Certifications />
        <Resume />
        <Contact />
        <Footer />
      </div>
    
  );
}

export default App;
