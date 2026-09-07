import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Vamsi.</div>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#Projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#OpenSource">Open Source</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
