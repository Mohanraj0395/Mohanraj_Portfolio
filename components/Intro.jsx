import React from "react";
import { motion } from "framer-motion";

import "./Intro.css"

function Intro() {
  return (
    <section id="intro" className="intro-section">
     
     <motion.img
  src="/front.jpg"
  alt="front"
  className="intro-pic"
  initial={{ y: -10 }}
  animate={{ y: 10 }}
  transition={{
    duration: 2,
    repeat: Infinity,
    repeatType: "reverse",
    ease: "easeInOut",
  }}
/>


      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <span className="highlight">Mohan Raj</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        Full Stack Developer | React & Node.js
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        Breaking code, building dreams. I make apps that hit hard and run smooth.
      </motion.p>

      <motion.p
        className="intro-location"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <i className="bi bi-geo-alt-fill"></i> Coimbatore, Tamil Nadu, India
      </motion.p>

      <motion.div
        className="skill-icons"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <div className="intro-skill-item">
          <i className="bi bi-laptop"></i>
          <p>Frontend</p>
        </div>
        <div className="intro-skill-item">
          <i className="bi bi-gear"></i>
          <p>Backend</p>
        </div>
        <div className="intro-skill-item">
          <i className="bi bi-database"></i>
          <p>Database</p>
        </div>
      </motion.div>

      <motion.div
        className="intro-buttons"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
      >
        <motion.a
          href="#contact"
          className="button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Get in Touch
        </motion.a>
        <motion.a
          href="#projects"
          className="button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          My Work
        </motion.a>
      </motion.div>
    </section>
  );
}

export default Intro;
