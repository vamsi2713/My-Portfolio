import React from "react";
import projects from "../data/projects";

const Projects = () => {
  return (
    <section id="projects" className="section">
      <p className="section-label">PROJECTS</p>

      <h2>Selected Work</h2>

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-stack">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-links">
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub →
              </a>

              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Live Demo →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
