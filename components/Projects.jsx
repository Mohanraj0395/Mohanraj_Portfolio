import React from "react";
import "./Projects.css"

function Projects() {
  const projects = [

    {
     name: "Ticket Booking System",
    desc : "A RESTful Ticket Booking System backend with JWT-based authentication, admin-protected event management, ticket booking with seat tracking",
      image: "/assest/tbspic.png",
      tools: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "bcryptjs", "QRCode"],
      link: "https://github.com/Mohanraj0395/Ticket_Booking_System"
    },
    {
     name: "Learning Management System",
    desc : "A fully functional backend system for managing online courses, instructors, and student enrollments.The system uses JWT-based authentication to protect routes.",
      image: "/assest/lmspic.png",
      tools: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "bcryptjs"],
      link: "https://github.com/Mohanraj0395/Learning_Management_System"
    },
    {
      name: "Instagram Clone",
      desc: "A full-stack Instagram clone built to replicate core social media features including post feeds, stories, and profiles. Responsive, clean UI, interactive features.",
      image: "/assest/instagrampc.png",
      tools: ["React", "JavaScript", "Axios", "CSS"],
      link: "https://github.com/Mohanraj0395/Instagram_clone"
    },
    {
      name: "Netflix Clone",
      desc: "A full-stack Netflix clone with dynamic movie & TV browsing experience, secure real-time content fetching, and a responsive interface.",
      image: "/assest/netflixpc.png",
      tools: ["React", "JavaScript", "Axios", "CSS"],
      link: "https://github.com/Mohanraj0395/Netflix_clone"
    },
    {
      name: "Music Player",
      desc: "Responsive music player allowing play, pause, skip tracks, and manage playlists with custom UI.",
      image: "/assest/mspic.png",
      tools: ["React", "CSS"],
      link: "https://github.com/Mohanraj0395/music_player"
    },
    // {
    //   name: "Dice Roller",
    //   desc: "Interactive dice roller with realistic random outcomes and visual animations.",
    //   image: "/assest/drpic.png",
    //   tools: ["HTML", "CSS", "JavaScript"],
    //   link: "https://github.com/Mohanraj0395/diceroller"
    // },
    // {
    //   name: "Tic Tac Toe",
    //   desc: "Browser-based Tic Tac Toe game with responsive grid and turn-based logic.",
    //   image: "/assest/tttpic.png",
    //   tools: ["HTML", "CSS", "JavaScript"],
    //   link: "https://github.com/Mohanraj0395/tictactoe"
    // },
    {
      name: "Rock Paper Scissors",
      desc: "Play Rock Paper Scissors against the computer with interactive buttons and real-time results.",
      image: "/assest/rpspic.png",
      tools: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/Mohanraj0395/rockpaperscissors"
    },
  ];

  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="projects-container">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <img
              src={project.image}
              alt={project.name}
              className="project-img"
            />
            <h3>{project.name}</h3>
            <p>{project.desc}</p>

            <div className="project-footer">
              <div className="tools-tag">
                {project.tools.map((tool, idx) => (
                  <span key={idx} className="tech-item">
                    {tool}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="view-project"
              >
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
