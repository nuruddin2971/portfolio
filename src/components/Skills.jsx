import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const categories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', icon: 'deployed_code', color: '#61DAFB' },
        { name: 'Next.js', icon: 'bolt', color: '#FFFFFF' },
        { name: 'JavaScript', icon: 'javascript', color: '#F7DF1E' },
        { name: 'Tailwind CSS', icon: 'brush', color: '#38B2AC' },
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: 'dns', color: '#339933' },
        { name: 'Express', icon: 'terminal', color: '#FFFFFF' },
        { name: 'MongoDB', icon: 'database', color: '#47A248' },
        { name: 'Firebase', icon: 'local_fire_department', color: '#FFCA28' },
      ]
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git', icon: 'account_tree', color: '#F05032' },
        { name: 'GitHub', icon: 'code_blocks', color: '#FFFFFF' },
        { name: 'VS Code', icon: 'integration_instructions', color: '#007ACC' },
        { name: 'UI/UX', icon: 'design_services', color: '#FF61F6' },
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-24 px-margin max-w-7xl mx-auto relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-tertiary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="text-center mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-sm font-bold uppercase tracking-[0.4em] text-primary mb-4"
        >
          Expertise
        </motion.h2>
        <motion.h3 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-black text-white font-['Space_Grotesk']"
        >
          My Technical <span className="text-gradient">Skills</span>
        </motion.h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {categories.map((category, catIdx) => (
          <motion.div
            key={category.title}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
              <h4 className="text-xl font-bold text-white uppercase tracking-widest">{category.title}</h4>
              <div className="h-px flex-1 bg-gradient-to-r from-primary/30 to-transparent"></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {category.skills.map((skill, skillIdx) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  style={{ '--skill-color': skill.color }}
                  className="relative aspect-square rounded-2xl border border-white/5 flex flex-col items-center justify-center group bg-slate-900/60 backdrop-blur-md hover:bg-slate-800/80 transition-all duration-300 cursor-default"
                >
                  {/* Custom Tooltip */}
                  <div className="absolute -top-14 opacity-0 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-300 pointer-events-none z-10 flex flex-col items-center">
                    <div className="px-4 py-2 bg-slate-800 border border-white/10 rounded-xl shadow-2xl backdrop-blur-md">
                      <span className="text-lg font-black tracking-wide text-[var(--skill-color)] whitespace-nowrap drop-shadow-[0_0_8px_var(--skill-color)]">
                        {skill.name}
                      </span>
                    </div>
                    {/* Tooltip triangle arrow */}
                    <div className="w-3 h-3 bg-slate-800 border-r border-b border-white/10 rotate-45 -mt-1.5 shadow-lg"></div>
                  </div>

                  <motion.span 
                    animate={{ y: [0, -8, 0] }}
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 3 + (skillIdx % 2),
                      ease: "easeInOut",
                      delay: skillIdx * 0.3
                    }}
                    style={{ fontSize: '80px' }}
                    className="material-symbols-outlined text-white/50 transition-colors duration-300 group-hover:text-[var(--skill-color)]"
                  >
                    {skill.icon}
                  </motion.span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
