import React from "react";
import { motion } from "framer-motion";
import "./Timeline.css"

const timelineData = [
  { 
    year: "2020", 
    title: "High School", 
    desc: "Completed SSLC at Sri Vagiswari Vidya Mandir.",
    icon: "bi-book-half" 
  },
  { 
    year: "2023 (May)", 
    title: "Diploma in Mechanical Engineering", 
    desc: "Completed diploma at NPTC.",
    icon: "bi-mortarboard-fill"
  },
  { 
    year: "2023 (August)", 
    title: "Bachelor's Degree", 
    desc: "Started Bachelor's in Artificial Intelligence and Machine Learning at Dr. MCET.",
    icon: "bi-journal-bookmark-fill" },
  { 
    year: "2025", 
    title: "Full Stack Developer", 
    desc: "Completed 5+ full stack projects and gained strong development skills.",
    icon: "bi-laptop-fill" 
  },
];


function Timeline() {
  return (
    <section id="timeline">
      <h2>Career Timeline</h2>
      <div className="timeline-container">
        {timelineData.map((item, index) => (
          <motion.div
            key={index}
            className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <div className="timeline-content">
              <div className="timeline-year">{item.year}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          <div className="timeline-dot">
  <i className={`bi ${item.icon}`}></i>
</div>

          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Timeline;
