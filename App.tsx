
import React, { useEffect } from 'react';
import InteractiveBackground from './components/InteractiveBackground';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import DesignGame from './components/DesignGame';
import Footer from './components/Footer';

const App: React.FC = () => {
  useEffect(() => {
    // Basic smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const href = anchor.getAttribute('href');
        if (href) {
          const target = document.querySelector(href);
          target?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-gray-950 text-white selection:bg-blue-500/30">
      {/* 3D Background layer */}
      <InteractiveBackground />

      {/* Content layers */}
      <main className="relative z-10 overflow-x-hidden">
        <Hero />
        <About />
        <Projects />
        <DesignGame />
        <Footer />
      </main>

      {/* Global Vignette Overlay */}
      <div className="fixed inset-0 pointer-events-none bg-radial-vignette opacity-50 z-20"></div>
    </div>
  );
};

export default App;
