import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const categories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', icon: 'deployed_code', level: 90 },
        { name: 'Next.js', icon: 'bolt', level: 85 },
        { name: 'JavaScript', icon: 'javascript', level: 95 },
        { name: 'Tailwind CSS', icon: 'brush', level: 98 },
        { name: 'HTML5', icon: 'html', level: 100 },
        { name: 'CSS3', icon: 'css', level: 95 },
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: 'dns', level: 80 },
        { name: 'Express', icon: 'terminal', level: 75 },
        { name: 'MongoDB', icon: 'database', level: 70 },
        { name: 'Firebase', icon: 'local_fire_department', level: 85 },
      ]
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git', icon: 'account_tree', level: 92 },
        { name: 'GitHub', icon: 'code_blocks', level: 95 },
        { name: 'VS Code', icon: 'integration_instructions', level: 98 },
        { name: 'UI/UX', icon: 'design_services', level: 80 },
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

            <div className="grid grid-cols-1 gap-4">
              {category.skills.map((skill, skillIdx) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="glass p-5 rounded-2xl border border-white/5 flex flex-col gap-4 group hover:border-primary/20 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <span className="material-symbols-outlined text-white/70 group-hover:text-primary transition-colors">
                          {skill.icon}
                        </span>
                      </div>
                      <span className="font-bold text-white group-hover:text-primary transition-colors">{skill.name}</span>
                    </div>
                    <span className="text-xs font-medium text-slate-500 uppercase tracking-tighter">{skill.level}%</span>
                  </div>
                  
                  {/* Graphical indicator (Progress Bar) */}
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-gradient-primary rounded-full shadow-[0_0_10px_rgba(78,222,163,0.3)]"
                    />
                  </div>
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
