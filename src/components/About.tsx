import React from "react";
import "./About.css";

const About = () => {
  return (
    <div>
      <section id="about" className="portfolio-section about-section">
        <h2>About Me</h2>
        <p>
          Hi, I'm <strong>Mithunupriyan</strong> — a passionate and
          detail-oriented
          <strong> Full Stack Developer</strong> with hands-on experience in
          building scalable and dynamic web applications. I specialize in
          crafting intuitive user interfaces using <strong>React</strong> and
          creating powerful, secure backends using <strong>Node.js</strong> and{" "}
          <strong>Express</strong>.
        </p>

        <p>
          Over the past few years, I’ve worked on projects ranging from student
          management systems and e-commerce sites to network dashboards. I enjoy
          turning complex challenges into elegant, high-performance solutions.
          My development philosophy centers around writing clean, reusable code
          and focusing on the end-user experience.
        </p>

        <p>
          On the frontend, I love working with{" "}
          <strong>React, TypeScript, Redux Toolkit,</strong>
          and <strong>Framer Motion</strong> to build responsive, modern
          interfaces. On the backend, I’m comfortable managing RESTful APIs,
          authentication systems (like JWT), and database operations with{" "}
          <strong>MongoDB</strong>.
        </p>

        <p>
          I also have strong skills in <strong>network troubleshooting</strong>
          and automation — identifying issues, monitoring IPs, and optimizing
          systems for smooth performance.
        </p>

        <p>
          When I’m not coding, I like exploring new tech trends, sharing
          knowledge with peers, and continuously improving my technical and
          creative abilities.
        </p>

        <blockquote className="about-quote">
          “Code is not just logic — it’s creativity with structure.”
        </blockquote>
      </section>
    </div>
  );
};

export default About;
