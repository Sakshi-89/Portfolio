
import React from 'react';
import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-4">
          Sakshi <span className="text-blue-500">|</span> UI/UX Designer
        </h1>
        <p className="max-w-2xl mx-auto text-xl md:text-2xl text-gray-400 font-light leading-relaxed mb-12">
          Converting user research insights into impactful, measurable design solutions. 
          <span className="text-white font-medium"> Figma expert with a technical edge.</span>
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <MagneticButton>
          <a
            href="#projects"
            className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20 inline-block"
          >
            View My Work
          </a>
        </MagneticButton>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-px h-12 bg-gradient-to-b from-blue-500 to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
