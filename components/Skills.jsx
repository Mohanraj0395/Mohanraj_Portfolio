import React, { useEffect } from "react";

export default function Skills() {
  const skills = {
    "Programming Languages": [
      { name: "JavaScript", level: 90 },
      {name:"Java",level:70},
      {name:"C", level:65},
      { name: "Python", level: 80 },
      { name: "Dart", level: 75 },
      {name:"HTML5",level:95},
      {name:"CSS3",level:95}
    ],
    "Frameworks & Libraries": [
      { name: "React", level: 90 },
      { name: "Node.js", level: 80 },
      {name:"Express.js", level:85},
      {name:"Tailwind CSS",level:90},
      {name:"Flutter",level:70},
      {name:"Bootstrap",level:85}
    ],
    "Database & Storage":[
      {name:"MySQL",level:80},
      {name:"MongoDB",level:95},
      {name:"Firebase",level:60}
    ],
    // "Cloud & Devops":[
    //   {name:"AWS",level:65},
    //   {name:"EC2",level:70},
    //   {name:"SC3",level:70},
    //   {name:"Linux",level:80},
    //   {name:"Docker",level:60}
    // ]
  };

  useEffect(() => {
    const bars = document.querySelectorAll(".skill-bar span");
    const options = { threshold: 0.5 }; 

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.style.width = entry.target.dataset.level + "%";
        }
      });
    }, options);

    bars.forEach(bar => {
      observer.observe(bar);
    });

  }, []);

  return (
    <section id="skills">
      <h2> Skills</h2>
      <div className="skills-container">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="skill-category">
            <h3>{category}</h3>
            {items.map(skill => (
              <div key={skill.name} className="skill-bar">
                <span data-level={skill.level}>{skill.name} - {skill.level}%</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
