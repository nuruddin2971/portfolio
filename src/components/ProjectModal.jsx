import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ProjectModal = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header / Image */}
            <div className="relative h-64 md:h-80 w-full overflow-hidden shrink-0">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 w-12 h-12 bg-slate-950/50 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors z-20"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Content Scroll Area */}
            <div className="p-8 md:p-12 overflow-y-auto custom-scrollbar">
              <div className="flex flex-wrap items-center justify-between gap-6 mb-8">
                <div>
                  <h3 className="text-3xl md:text-4xl font-black text-white mb-2">{project.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider rounded-full border border-primary/20">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <a 
                    href={project.liveLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-primary text-slate-950 font-bold rounded-xl flex items-center gap-2 hover:scale-105 transition-transform"
                  >
                    <span className="material-symbols-outlined text-sm">language</span>
                    Live Demo
                  </a>
                  <a 
                    href={project.githubLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-white/5 border border-white/10 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-white/10 transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">code</span>
                    GitHub
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-slate-400 leading-relaxed">
                <div className="space-y-8">
                  <section>
                    <h4 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">description</span>
                      Overview
                    </h4>
                    <p>{project.description}</p>
                  </section>

                  <section>
                    <h4 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
                      <span className="material-symbols-outlined text-tertiary">warning</span>
                      Challenges Faced
                    </h4>
                    <p>{project.challenges}</p>
                  </section>
                </div>

                <div className="space-y-8">
                  <section>
                    <h4 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary">update</span>
                      Future Plans
                    </h4>
                    <p>{project.futurePlans}</p>
                  </section>

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                    <h4 className="text-white font-bold mb-4">Tech Stack Highlights</h4>
                    <div className="flex flex-wrap gap-4">
                      {project.techIcons.map((icon, i) => (
                        <div key={i} className="flex flex-col items-center gap-1">
                          <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                            <span className="material-symbols-outlined text-white/50 text-xl">{icon}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
