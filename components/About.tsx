
import React from 'react';
import { motion } from 'framer-motion';
import { Figma, Search, Layout, Database, Sparkles } from 'lucide-react';

const About: React.FC = () => {
  const skills = [
    { name: 'Figma', icon: <Figma className="w-8 h-8 text-pink-400" /> },
    { name: 'User Research', icon: <Search className="w-8 h-8 text-blue-400" /> },
    { name: 'Wireframing', icon: <Layout className="w-8 h-8 text-emerald-400" /> },
    { name: 'Design Systems', icon: <Database className="w-8 h-8 text-violet-400" /> },
  ];

  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 text-blue-500 font-bold tracking-widest uppercase text-sm mb-4">
            <Sparkles size={16} />
            About Me
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            I specialize in iterative prototyping and cross-functional collaboration.
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed font-light">
            I believe that great design starts with deep user empathy. 
            I focus on converting detailed wireframing into beautiful and functional digital products 
            that ship on time and drive measurable impact.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 gap-6"
        >
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="group p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl hover:border-blue-500/50 hover:bg-white/10 transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>
              <h3 className="text-lg font-semibold">{skill.name}</h3>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
