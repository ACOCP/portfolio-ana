import { useState } from "react";
import { useInView } from "../hooks/useInView";
import "../styles/AboutSection.css";

const skills = [
  { name: "HTML" },
  { name: "CSS / SCSS"},
  { name: "JavaScript" },
  { name: "TypeScript" },
  { name: "React"},
  { name: "Angular" },
  { name: "Node.js"},
  { name: "PHP"},
  { name: "Java"},
  { name: "Python" },
  { name: "C / C++" },
  { name: "SQL" },
  { name: "Git" },
  { name: "Docker" },
  { name: "Azure DevOps" },
  { name: "Jest"},
  { name: "REST APIs" },
  { name: "Agile/Scrum" },
  { name: "Data Analysis" },
];

const languages = [
  { name: "Portuguese", level: "C2", description: "Native" },
  { name: "English", level: "B1", description: "Professional working proficiency" },
];

const certifications = [
  { name: "Front-End and Back-End Web Developer", org: "IEFP", year: "2024" },
  { name: "React Fundamentals", org: "Cinel", year: "2024" },
  { name: "Algorithms and Data Structures", org: "Cinel", year: "2025" },
  { name: "Programming in C / C++", org: "Cinel", year: "2025" },
  { name: "Data Analysis", org: "Cesae", year: "2026" },
];

const tabs = ["About", "Experience", "Skills", "Languages", "Courses"];

export default function AboutSection() {
  const [ref, inView] = useInView();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="about" ref={ref} className="about-section">
      <div className="about-blob-bg" />

      <div className="about-container">
        <div className={`about-content ${inView ? "visible" : ""}`}>

          <h2 className="about-title">About <span>me</span></h2>

          {/* Tabs de navegação */}
          <div className="about-tabs">
            {tabs.map((tab, i) => (
              <button
                key={tab}
                className={`about-tab ${activeTab === i ? "active" : ""}`}
                onClick={() => setActiveTab(i)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Conteúdo */}
          <div className="about-tab-content">

            {activeTab === 0 && (
              <p className="about-text">
                Hi! I'm Ana Catarina, a Front-End Web Developer passionate about
                creating clean and functional web experiences. I completed a Full Stack
                course at IEFP in 2024 and have since been continuously growing —
                completing certifications in React, algorithms, and C/C++ at Cinel.
                I'm currently expanding my skills in both web development and data
                analysis, as I believe combining these two areas opens exciting new
                possibilities in the tech world. I'm proactive, detail-oriented, and
                always looking to take on new challenges!
              </p>
            )}

            {activeTab === 1 && (
              <div className="experience-block">
                <div className="exp-header">
                  <div>
                    <p className="exp-role">Front-End Web Developer</p>
                    <p className="exp-company">Bosch — Ovar</p>
                  </div>
                  <span className="exp-date">Sep 2024 – Dec 2025</span>
                </div>
                <ul className="exp-list">
                  <li>Development of web interfaces using React and TypeScript, focusing on component-based architecture, performance, and UX.</li>
                  <li>Integration and consumption of REST APIs with backend services.</li>
                  <li>Active participation in Agile/Scrum teams: dailies, sprint planning, refinements, and retrospectives.</li>
                  <li>Version control with Git, GitHub, and SourceTree.</li>
                  <li>Automated testing with Jest; CI/CD support via Azure DevOps.</li>
                  <li>Collaboration with backend teams using Java and Spring Boot.</li>
                  <li>Bug fixing, code refactoring, and continuous improvement.</li>
                </ul>
              </div>
            )}

            {activeTab === 2 && (
              <div className="skills-list">
                {skills.map((skill, i) => (
                  <span
                    key={skill.name}
                    className={`skill-tag ${inView ? "visible" : ""}`}
                    style={{ transitionDelay: `${0.05 * i + 0.2}s` }}
                  >
                    {skill.icon} {skill.name}
                  </span>
                ))}
              </div>
            )}

            {activeTab === 3 && (
              <div className="languages-list">
                {languages.map((lang) => (
                  <div key={lang.name} className="language-item">
                    <div className="language-info">
                      <span className="language-name">{lang.name}</span>
                      <span className="language-desc">{lang.description}</span>
                    </div>
                    <span className="language-level">{lang.level}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 4 && (
              <div className="certs-list">
                {certifications.map((cert) => (
                  <div key={cert.name} className="cert-item">
                    <div className="cert-info">
                      <span className="cert-name">{cert.name}</span>
                      <span className="cert-org">{cert.org}</span>
                    </div>
                    <span className="cert-year">{cert.year}</span>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
