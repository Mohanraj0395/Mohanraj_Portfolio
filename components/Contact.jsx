import React from "react";
import 'bootstrap-icons/font/bootstrap-icons.css';
import "./Contact.css"

function Contact() {
  return (
    <section id="contact">
      <h2>Let's Connect</h2>
      <p>
        Ready to bring your ideas to life? I'm always excited to discuss new opportunities 
        and innovative projects, especially at the intersection of full-stack development .
      </p>

      <div className="contact-info-container">
        <div className="contact-card">
          <h3><i className="bi bi-envelope-fill"></i> Email</h3>
          <p>
            <a href="mailto:20me20mohanraj@gmail.com">
              20me20mohanraj@gmail.com
            </a>
          </p>
        </div>

        <div className="contact-card">
          <h3><i className="bi bi-telephone-fill"></i> Phone</h3>
          <p>
            <a href="tel:+917418043343">+91 7418043343</a>
          </p>
        </div>

        <div className="contact-card">
          <h3><i className="bi bi-geo-alt-fill"></i> Location</h3>
          <p>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Coimbatore,Tamil+Nadu,India" 
              target="_blank" 
              rel="noreferrer"
            >
              Coimbatore, Tamil Nadu, India
            </a>
          </p>
        </div>
      </div>

      <div className="footer-social-icons">
        <a href="https://www.linkedin.com/in/mohan-raj-b-35814731b" target="_blank" rel="noreferrer">
          <i className="bi bi-linkedin"></i>
        </a>
        <a href="https://github.com/Mohanraj0395" target="_blank" rel="noreferrer">
          <i className="bi bi-github"></i>
        </a>
        <a 
    href="https://leetcode.com/u/Mohanraj_0395/" 
    target="_blank" 
    rel="noreferrer"
  >
    <i className="bi bi-code-slash"></i>
  </a>
      </div>

      <p className="quick-response">
        Quick Response: I typically respond to messages within 24 hours. For urgent matters, 
        feel free to reach out via phone.
      </p>
    </section>
  );
}

export default Contact;
