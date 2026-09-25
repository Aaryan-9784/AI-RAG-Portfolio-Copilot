import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';

function App() {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-[#a3e635] selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Certifications />
        <Contact />
      </main>
      <Chatbot />
    </div>
  );
}

export default App;
