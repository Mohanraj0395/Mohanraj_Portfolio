import React from "react";

function About() {
  const facts = [
    { title: "Projects", value: "10 (Academic & Personal projects)", icon: "bi-folder-fill" },
    { title: "Current Role", value: "Aspiring Full Stack Developer", icon: "bi-person-badge-fill" },
    { title: "Specialization", value: "React & Node.js / Full Stack Development", icon: "bi-tools" },
    { title: "Education", value: "B.E CSE(AI&ML)  Dr.Mahalingam College of Engineering and Technology", icon: "bi-mortarboard-fill" },
  ];

  return (
    <section id="about" className="about-section">
      <div className="about-content">
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            I am a passionate and motivated Full Stack Developer with hands-on experience in React, Node.js, and modern web technologies. I have worked on several academic and personal projects that showcase my ability to design and develop scalable, user-friendly applications. I enjoy tackling challenging problems, learning new technologies, and continuously improving my skills to create innovative solutions that have real-world impact. My goal is to contribute effectively to dynamic teams and build applications that provide excellent user experiences.
          </p>

          <div className="facts-container">
            {facts.map((fact) => (
              <div key={fact.title} className="fact-card">
                <div className="fact-icon">
                  <i className={`bi ${fact.icon}`}></i>
                </div>
                <h1>{fact.title}</h1>
                <p>{fact.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-pic-container">
  <img src="/front.jpg" alt="front" className="about-pic" />
</div>

      </div>
    </section>
  );
}

export default About;
