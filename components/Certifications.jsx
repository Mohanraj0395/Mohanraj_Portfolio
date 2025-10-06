import React from "react";

const certifications = [
  {
    title: "Deep Learning",
    platform: "NVIDIA",
    year: "2024",
    topics: ["Neural Networks", "CNNs", "Computer Vision"],
    value: "Hands-on AI project experience",
    icon: "bi-cpu-fill"
  },
  {
    title: "UiPath Automation Implementation Methodology Fundamentals",
    platform: "UIPath",
    year: "2024",
    topics: ["RPA Basics", "Workflow Automation", "Process Optimization"],
    value: "Built automation workflows and improved efficiency",
    icon: "bi-robot"
  },
  {
    title: "MySQL for Data Analytics and Business Intelligence",
    platform: "Udemy",
    year: "2025",
    topics: ["SQL Queries", "Data Analysis", "Business Intelligence"],
    value: "Analyzed real-world datasets and generated reports",
    icon: "bi-database-fill"
  },
  {
    title:"Bootcamp - Salesforce Developer",
    platform:"Innovalley Works",
    year:"2025",
    topics: ["CRM", "Apex Programming", "Lightning Components"],
    value: "Developed custom Salesforce applications",
    icon: "bi-cloud-fill"
  }
];

function Certifications() {
  return (
    <section id="certifications">
      <h2>Certifications</h2>
      <div className="certifications-container">
        {certifications.map((cert, index) => (
          <div className="cert-card" key={index}>
            <div className="cert-icon">
              <i className={`bi ${cert.icon}`}></i>
            </div>
            <h3>{cert.title}</h3>
            <p className="platform">{cert.platform} - {cert.year}</p>
            <ul className="topics">
              {cert.topics.map((topic, i) => (
                <li key={i}>{topic}</li>
              ))}
            </ul>
            <p className="value">{cert.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
