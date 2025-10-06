import React from "react";
import "./Footer.css"

function Footer() {
  return (
    <footer id="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h3>Mohan Raj</h3>
          <p>
            Aspiring Full Stack Developer with hands-on experience in React, Node.js, and modern web technologies. Passionate about building innovative solutions that bridge modern web development with practical real-world applications.
          </p>
         <p>
    <i className="bi bi-geo-alt-fill"></i> Coimbatore, Tamil Nadu, India
  </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      <div className="footer-contact">
  <h4>Get In Touch</h4>
  <div className="footer-social-icons">
    <a href="https://www.linkedin.com/in/mohan-raj-b-35814731b" target="_blank" rel="noreferrer">
      <i className="bi bi-linkedin"></i>
    </a>
    <a href="https://www.instagram.com/devil_at_03" target="_blank" rel="noreferrer">
      <i className="bi bi-instagram"></i>
    </a>
  </div>
</div>



      </div>
      <div className="footer-bottom">
        <p>© 2025 Mohan Raj. </p>
      </div>
    </footer>
  );
}

export default Footer;
