
import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

const PROJECTS = [
  {
    id: 1,
    title: 'Portfolio Website Design',
    summary: 'A minimalist personal brand prototype focused on content hierarchy and clean grid systems.',
    link: 'https://shorturl.at/xyz1',
    image: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    title: 'Weather Forecast App',
    summary: 'A user-centric mobile interface transforming complex data into intuitive, real-time visualizations.',
    link: 'https://shorturl.at/xyz2',
    image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    title: 'Coffee Shop Website',
    summary: 'An interactive prototype focusing on frictionless ordering flows and tactile micro-interactions.',
    link: 'https://shorturl.at/xyz3',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 4,
    title: 'Musical Event Poster',
    summary: 'A Swiss-style modular design exploring graphic design theory and futuristic modularity.',
    link: 'https://shorturl.at/xyz4',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800'
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center lg:text-left"
      >
        <h2 className="text-4xl md:text-6xl font-extrabold mb-4">Selected Work</h2>
        <p className="text-xl text-gray-400">A collection of digital experiences and experiments.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
