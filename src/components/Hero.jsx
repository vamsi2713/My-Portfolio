import React from "react";

const Hero = () => {
  return (
    <section className="hero">
      <p className="hero-intro">Hello, I'm</p>
      <h1>Vamsi Prasanna Tamminaina</h1>

      <h2>
        Aspiring Software Engineer building Backend Systems and AI-Powered
        Developer Tools.
      </h2>

      <p className="hero-description">
        I build software using Python, React, and modern AI technologies.
        Currently focused on backend engineering, APIs, distributed systems, and
        developer tools.
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="primary-btn">
          View My Work
        </a>

        <a
          href="https://github.com/vamsi2713"
          target="_blank"
          rel="noreferrer"
          className="secondary-btn"
        >
          GitHub
        </a>
      </div>
    </section>
  );
};

export default Hero;
