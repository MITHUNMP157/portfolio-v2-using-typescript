import React from "react";
import "./Project.css";

const Project: React.FC = () => {
  const projectList = [
    {
      title: "Student Management System",
      description:
        "A full-stack web app built using React, Node.js, and MongoDB that allows admins to manage student data efficiently — including registration, updates, and secure authentication.",
      technologies: ["React", "Node.js", "MongoDB", "JWT", "Express"],
    },
    {
      title: "E-Commerce Website",
      description:
        "A fully functional e-commerce platform featuring product listings, cart management, and order tracking with Redux Toolkit for state management.",
      technologies: ["React", "Redux Toolkit", "Node.js", "Express"],
    },
    {
      title: "Network Monitoring Dashboard",
      description:
        "A real-time dashboard that monitors multiple IP devices and displays live connectivity and ping status, designed for efficient troubleshooting.",
      technologies: ["React", "WebSockets", "Chart.js", "Express"],
    },
    {
      title: "Portfolio Website",
      description:
        "A personal portfolio built using React and TypeScript with smooth animations, responsive design, and dark/light mode switching. It showcases skills, projects, and contact details.",
      technologies: ["React", "TypeScript", "Framer Motion", "CSS3"],
    },
    {
      title: "Weather Forecast App",
      description:
        "A React-based weather application that fetches live data from the OpenWeather API, displaying current weather, 7-day forecasts, and dynamic icons for each condition.",
      technologies: ["React", "OpenWeather API", "Axios", "Bootstrap"],
    },
    {
      title: "Expense Tracker",
      description:
        "A responsive frontend web app that helps users track daily income and expenses, visualize spending with charts, and filter transactions by category or date.",
      technologies: ["React", "Chart.js", "LocalStorage", "CSS Modules"],
    },
  ];
  return (
    <div>
      <section id="project" className="portfolio-section projects-section">
        <h2>My Projects</h2>
        <div className="projects-container">
          {projectList.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p>
                <strong>Tech Stack:</strong> {project.technologies.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Project;
