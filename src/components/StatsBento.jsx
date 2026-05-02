import React from 'react';
import { motion } from 'framer-motion';

const StatsBento = () => {
  const stats = [
    { label: 'Projects Done', value: '2+', icon: 'rocket_launch', color: 'text-tertiary' },
    { label: 'Years Exp.', value: '0', icon: 'history_edu', color: 'text-primary' },
    { label: 'Junior Developer', value: 'FULL STACK', icon: 'layers', color: 'text-secondary' },
  ];

  return (
    <section className="px-margin max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-gutter mb-32">
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className="glass bg-white/5 border border-white/10 rounded-[2rem] p-10 flex flex-col items-center justify-center text-center glow-emerald hover:border-tertiary/30 transition-colors"
        >
          <span className={`material-symbols-outlined ${stat.color} text-5xl mb-4`}>{stat.icon}</span>
          <div className="font-headline-lg text-4xl text-white mb-2 font-black">{stat.value}</div>
          <div className="font-label-md text-on-surface-variant uppercase tracking-[0.2em] text-xs">{stat.label}</div>
        </motion.div>
      ))}
    </section>
  );
};

export default StatsBento;
