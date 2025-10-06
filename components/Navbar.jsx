import React from "react";
import { Link } from "react-scroll";

import "./Navbar.css"

function Navbar() {
  return (
    <nav className="navbar">
      <div className="profile-container">
       <img src="/profile.jpg" alt="Profile" className="profile-pic" />
        <span className="profile-name">Mohan Raj</span>
      </div>
      <div className="nav-links">
        <Link to="intro" smooth={true} duration={500}>Home</Link>
        <Link to="about" smooth={true} duration={500}>About</Link>
        <Link to="skills" smooth={true} duration={500}>Skills</Link>
        <Link to="projects" smooth={true} duration={500}>Projects</Link>
        <Link to="contact" smooth={true} duration={500}>Contact</Link>
      </div>
      <div className="social-icons">
        <a 
          className="github"
          href="https://github.com/Mohanraj0395" 
          target="_blank" 
          rel="noreferrer"
        >
          <i className="bi bi-github"></i>
        </a>
        <a 
          className="linkedin"
          href="https://www.linkedin.com/in/mohan-raj-b-35814731b" 
          target="_blank" 
          rel="noreferrer"
        >
          <i className="bi bi-linkedin"></i>
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
