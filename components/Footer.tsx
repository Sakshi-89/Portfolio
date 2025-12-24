
import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Dribbble, Mail, Send } from 'lucide-react';
import MagneticButton from './MagneticButton';

const Footer: React.FC = () => {
  const email = 'sakshi.2003yr@gmail.com';

  return (
    <footer id="contact" className="relative py-32 px-6 mt-32 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full -z-10"></div>
      
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-7xl font-extrabold mb-12 tracking-tight">
            Let's create something <span className="text-blue-500 italic">extraordinary</span> together.
          </h2>
          
          <div className="flex flex-col items-center gap-12">
            <MagneticButton>
              <a 
                href={`mailto:${email}`}
                className="flex items-center gap-3 px-10 py-5 bg-white text-gray-950 rounded-full font-bold text-xl hover:bg-gray-200 transition-all shadow-xl hover:shadow-white/10"
              >
                <Send size={24} />
                Contact Me
              </a>
            </MagneticButton>

            <div className="flex items-center gap-8">
              {[
                { icon: <Linkedin size={24} />, href: 'https://www.linkedin.com/in/sakshi-585027230/' },
                { icon: <Dribbble size={24} />, href: 'https://dribbble.com/sakshi-2003yr' },
                { icon: <Mail size={24} />, href: `mailto:${email}` },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, color: '#3b82f6' }}
                  className="text-gray-400 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="mt-32 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm gap-4">
          <p>© 2024 Sakshi Design. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
