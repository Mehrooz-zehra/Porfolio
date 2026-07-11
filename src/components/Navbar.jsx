import React from 'react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="brand">Mehrooz Zehra</span>
      <div className="links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
      </div>
    </nav>
  );
}