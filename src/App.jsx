import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = document.querySelectorAll('section');
    const options = {
      root: null,
      rootMargin: '-30% 0px -40% 0px', // Active when taking up a major portion of viewport
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, options);

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#030712] text-gray-100 selection:bg-cyan-500 selection:text-black antialiased overflow-x-hidden">
      
      {/* Dynamic glow circles for ambient backdrop */}
      <div className="fixed top-[-20%] left-[-20%] w-[60vw] h-[60vw] rounded-full bg-cyan-950/10 blur-[150px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-20%] right-[-20%] w-[65vw] h-[65vw] rounded-full bg-purple-950/10 blur-[150px] pointer-events-none z-0"></div>

      {/* Global Navbar */}
      <Navbar activeSection={activeSection} />

      {/* Section Wrappers */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

export default App;
