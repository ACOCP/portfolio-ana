import { useState } from "react";
import { useInView } from "../hooks/useInView";
import "../styles/ProjectsSection.css";

const projects = [
  {
    name: "Project My Portfolio",
    text: "This is my personal portfolio. It began as a project during my course, allowing me the opportunity to do extensive research and develop it just as I envisioned.",
    url: null,
    github: null,
  },
  {
    name: "Projects Front-End & Back-End",
    text: "A collection of projects built throughout my learning journey. Starting with HTML, CSS, and JavaScript fundamentals and version control with GitHub, then evolving into Back-End development with PHP and SQL — including a hosted web app that collects and stores user data — and further expanding into Python, C/C++, and data analysis.",
    url: "http://travelforum.infinityfreeapp.com/",
    github: "https://github.com/ACOCP",
  },
];

export default function ProjectsSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const [ref, inView] = useInView();

  return (
    <section id="projects" ref={ref} className="projects-section">
      <div className="projects-blob-bg" />

      <div className="projects-container">
        <h2 className={`projects-title ${inView ? "visible" : ""}`}>Projects</h2>

        {projects.map((project, i) => (
          <div
            key={i}
            className={`project-item ${inView ? "visible" : ""}`}
            style={{ transitionDelay: `${0.1 * i + 0.3}s` }}
          >
            <button
              className={`project-btn ${openIndex === i ? "active" : ""}`}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              {project.name}
              <span className={`project-icon ${openIndex === i ? "rotated" : ""}`}>+</span>
            </button>

            <div className={`project-body ${openIndex === i ? "open" : ""}`}>
              <p>{project.text}</p>
              <div className="project-links">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    View Project →
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link project-link--github"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
