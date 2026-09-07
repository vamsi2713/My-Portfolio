import React from "react";

const Skills = () => {
  const skillCategories = [
    {
      category: "Languages",
      skills: ["Python", "Java", "JavaScript", "SQL"],
    },

    {
      category: "Frontend",
      skills: ["React", "HTML", "CSS"],
    },

    {
      category: "Backend",
      skills: ["FastAPI", "Flask", "REST APIs"],
    },

    {
      category: "Databases",
      skills: ["MySQL", "PostgreSQL", "Neo4j", "Qdrant"],
    },

    {
      category: "Developer Tools",
      skills: ["Git", "GitHub", "Docker"],
    },

    {
      category: "AI / ML",
      skills: ["RAG", "LangChain", "LangGraph", "XGBoost"],
    },
  ];

  return (
    <section id="skills" className="section">
      <p className="section-label">SKILLS</p>

      <h2>Technical Skills</h2>

      <div className="skills-container">
        {skillCategories.map((item) => (
          <div className="skill-category" key={item.category}>
            <h3>{item.category}</h3>

            <div className="skill-list">
              {item.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
