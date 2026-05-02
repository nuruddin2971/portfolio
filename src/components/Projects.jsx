import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectModal from './ProjectModal';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "Gadget Heaven",
      description: "A premium e-commerce platform for high-end tech gadgets. Features a seamless cart system, dynamic product filtering, and a wishlist functionality.",
      tech: ["React", "Tailwind CSS", "React Router"],
      techIcons: ["shopping_cart", "filter_list", "favorite", "star"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDu69vaQOEY7UK3o0HUoM5htjaHlk1OnM7fJHGDiFK9ZuxHnm4eAWtnp8eyZnxuP6PPlCVrlyMiAguQEZoInw74AFaGFZS6sraf783XyNTmMp9cnPCReZSmrjd6gGTCeVoQzdM0CkcMW1jyCEAQaJLkNPiUs43WHvKCs97eoGz1SaOMrUdngLY5SV-BEfTU8ew3TLrP6zGHCLUgJCYT6ICNX1yja96UqvBeJAMJmhT4ye9IMCweQA_lg4uIYcseQLk6UFgOyjcKsbo",
      liveLink: "https://gadget-heaven-nuruddin.netlify.app/",
      githubLink: "https://github.com/nuruddin2971/gadget-heaven",
      challenges: "Implementing a persistent cart state while managing complex product routing and category-based filtering was the biggest challenge. Ensuring a smooth UI during heavy data loads required careful optimization of React hooks.",
      futurePlans: "Integrating a secure payment gateway (SSLCommerz) and a comprehensive admin dashboard for inventory management."
    },
    {
      title: "Job Portal (DreamCareer)",
      description: "A comprehensive job search and application platform. Users can browse jobs, view detailed job descriptions, and keep track of their applications.",
      tech: ["React", "Node.js", "Firebase"],
      techIcons: ["work", "person_search", "description", "notifications"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwjnqLW8uM-vnR1i4OKlzEzWAHs06vqcWMVixN7PlQ2f31HbYH0q4HJUO70TKuSPGla6quuQI4QCaN01Z4tUQo8NB-QJjtEMC9bTr-BcQI10SEhOOySt6-4lNDK76K4b1dZpBtbkBau8J1WgS4GdMcBGR3JQqNcBP6D1uDdkxEiHZhULsnqqaysJbkvccWxLhQQ17VGde_rmux_rqfAGH6F7G7JWuHMVvKDQCjadvqdaZvV50Qbzt-q4C1k8uBm0LW7neaRi8unz4",
      liveLink: "https://dream-career-nuruddin.netlify.app/",
      githubLink: "https://github.com/nuruddin2971/dream-career",
      challenges: "Handling real-time authentication states and ensuring that user data remained secure across different application stages. Managing the logic for applying to multiple jobs without duplicating entries was also a key focus.",
      futurePlans: "Adding a resume builder tool and AI-driven job recommendations based on user skills and browsing history."
    },
    {
      title: "Chef's Palette",
      description: "A recipe discovery platform connecting food enthusiasts with professional chefs. Includes advanced search, calorie counters, and user review systems.",
      tech: ["Next.js", "MongoDB", "Express"],
      techIcons: ["restaurant", "set_meal", "nutrition", "reviews"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpUe8X6_yO2e5V-7-yT8fK6J2yN7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP7uP",
      liveLink: "https://chefs-palette-nuruddin.netlify.app/",
      githubLink: "https://github.com/nuruddin2971/chefs-palette",
      challenges: "Developing a robust search algorithm that could handle misspelled ingredients and filter by multiple dietary restrictions simultaneously. Balancing the load for high-resolution images was critical for performance.",
      futurePlans: "Implementing a social feature where users can share their own recipes and follow their favorite chefs."
    }
  ];

  return (
    <section id="work" className="py-24 px-margin max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
        <div className="space-y-4">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-sm font-bold uppercase tracking-[0.4em] text-tertiary"
          >
            Portfolio
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white font-['Space_Grotesk']"
          >
            Featured <span className="text-tertiary">Projects</span>
          </motion.h3>
        </div>
        <div className="h-px flex-1 bg-white/10 hidden md:block mb-4 mx-12"></div>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-slate-500 max-w-xs md:text-right"
        >
          A selection of my best work, spanning e-commerce, web portals, and creative platforms.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="group glass bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden flex flex-col h-full"
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/0 transition-colors"></div>
              <div className="absolute top-4 left-4 flex gap-2">
                {project.tech.slice(0, 2).map((t) => (
                  <span key={t} className="px-3 py-1 bg-slate-950/50 backdrop-blur-md text-[10px] text-white font-bold uppercase tracking-wider rounded-full border border-white/10">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-8 flex flex-col flex-grow">
              <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-tertiary transition-colors">{project.title}</h4>
              <p className="text-slate-400 text-sm mb-8 line-clamp-2">{project.description}</p>
              
              <div className="mt-auto">
                <button 
                  onClick={() => setSelectedProject(project)}
                  className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-bold flex items-center justify-center gap-2 hover:bg-tertiary hover:text-slate-950 transition-all duration-300 group/btn"
                >
                  View Details
                  <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
};

export default Projects;
