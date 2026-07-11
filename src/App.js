import React from 'react';
import './App.css';
import Navbar from './components/Navbar.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="content">
        <About />
        <Skills />
        <Projects />
      </main>
      <footer className="footer">
        <p>© 2026 Mehrooz Zehra.</p>
      </footer>
    </div>
  );
}

export default App;