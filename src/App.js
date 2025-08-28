import React from 'react';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', margin: '20px' }}>
      <h1>My Portfolio</h1>
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
