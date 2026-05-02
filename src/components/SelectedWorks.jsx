import React from 'react';
import { motion } from 'framer-motion';

const SelectedWorks = () => {
  const projects = [
    {
      title: "Fintech Cloud Dashboard",
      description: "Real-time analytics and asset management platform for institutional investors.",
      tags: ["React", "Node.js"],
      tagColors: ["bg-tertiary/10 text-tertiary", "bg-primary/10 text-primary"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDu69vaQOEY7UK3o0HUoM5htjaHlk1OnM7fJHGDiFK9ZuxHnm4eAWtnp8eyZnxuP6PPlCVrlyMiAguQEZoInw74AFaGFZS6sraf783XyNTmMp9cnPCReZSmrjd6gGTCeVoQzdM0CkcMW1jyCEAQaJLkNPiUs43WHvKCs97eoGz1SaOMrUdngLY5SV-BEfTU8ew3TLrP6zGHCLUgJCYT6ICNX1yja96UqvBeJAMJmhT4ye9IMCweQA_lg4uIYcseQLk6UFgOyjcKsbo",
      alt: "A sophisticated financial dashboard interface displayed on a high-resolution screen."
    },
    {
      title: "AI Neural Navigator",
      description: "Generative AI interface for exploring deep learning models and data relationships.",
      tags: ["Next.js", "MongoDB"],
      tagColors: ["bg-tertiary/10 text-tertiary", "bg-secondary/10 text-secondary"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwjnqLW8uM-vnR1i4OKlzEzWAHs06vqcWMVixN7PlQ2f31HbYH0q4HJUO70TKuSPGla6quuQI4QCaN01Z4tUQo8NB-QJjtEMC9bTr-BcQI10SEhOOySt6-4lNDK76K4b1dZpBtbkBau8J1WgS4GdMcBGR3JQqNcBP6D1uDdkxEiHZhULsnqqaysJbkvccWxLhQQ17VGde_rmux_rqfAGH6F7G7JWuHMVvKDQCjadvqdaZvV50Qbzt-q4C1k8uBm0LW7neaRi8unz4",
      alt: "A cutting-edge AI-driven platform interface with intricate neural network visualizations."
    }
  ];

  return (
    <section className="px-margin max-w-7xl mx-auto mb-32 relative">
      {/* Decorative Glow */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-tertiary/5 blur-[100px] pointer-events-none"></div>

      <div className="flex items-center justify-between mb-16">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="font-headline-lg text-4xl md:text-5xl text-white"
        >
          Selected <span className="text-tertiary">Works</span>
        </motion.h2>
        <div className="h-[1px] flex-grow mx-8 bg-white/10 hidden md:block"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ 
              y: -10,
              rotateX: 2,
              rotateY: -2,
              transition: { duration: 0.3 }
            }}
            className="group relative glass bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden neon-border"
          >
            <div className="h-72 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-60 z-10"></div>
              <img 
                alt={project.alt} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
                src={project.image}
              />
              <div className="absolute top-6 left-6 flex gap-2 z-20">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md ${project.tagColors[tagIndex]}`}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="p-10 relative z-20">
              <h3 className="font-headline-md text-2xl text-white mb-4 group-hover:text-tertiary transition-colors">{project.title}</h3>
              <p className="font-body-md text-on-surface-variant mb-8 line-clamp-2">{project.description}</p>
              
              <motion.a 
                whileHover={{ gap: '12px' }}
                className="inline-flex items-center gap-2 text-tertiary font-bold group/link" 
                href="#"
              >
                View Case Study 
                <span className="material-symbols-outlined transition-transform">arrow_forward</span>
              </motion.a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SelectedWorks;
