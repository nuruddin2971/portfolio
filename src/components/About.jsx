import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const stats = [
    { label: 'Projects Done', value: '10+', icon: 'rocket_launch', color: 'text-primary' },
    { label: 'Technologies', value: '12+', icon: 'code', color: 'text-tertiary' },
    { label: 'Commitment', value: '100%', icon: 'favorite', color: 'text-secondary' },
  ];

  return (
    <section className="relative py-24 px-margin max-w-7xl mx-auto overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="flex flex-col gap-16 items-center">
        {/* Top Section: Narrative */}
        <div className="max-w-4xl w-full space-y-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 text-center"
          >
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary">My Story</h2>
            <h3 className="text-4xl md:text-5xl font-black text-white leading-tight font-['Space_Grotesk']">
              Passion fuels my <span className="text-gradient">development journey.</span>
            </h3>
          </motion.div>

          <div className="space-y-6 text-slate-400 text-lg leading-relaxed font-['Inter']">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Hello, my name is <span className="text-white font-semibold">Mohammad Nur Uddin</span>, and I am a passionate junior web developer who is continuously growing in the field of web development. I began my journey with the Programming Hero Level 1 course, where I built a strong foundation using HTML, CSS, Tailwind CSS, JavaScript (ES6), Git, and GitHub.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              As I progressed, I didn’t limit myself to just the basics. I started exploring modern technologies such as <span className="text-tertiary font-medium text-glow-sm">React</span> for building dynamic user interfaces, <span className="text-tertiary font-medium text-glow-sm">Next.js</span> for fast and SEO-friendly applications, and <span className="text-tertiary font-medium text-glow-sm">Node.js</span> for backend development. I also have experience with MongoDB and Firebase for authentication and hosting.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              My programming journey has been full of challenges. At the beginning, I struggled with JavaScript logic and debugging, but by building real-world projects like interactive components and landing pages, I gradually improved. I enjoy solving real-world problems and turning ideas into functional applications.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="italic border-l-2 border-primary/30 pl-6 py-2 bg-primary/5 rounded-r-xl"
            >
              "I especially enjoy working on front-end development, where I can combine design and logic to create engaging user experiences through animations and smooth scrolling."
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              Outside of programming, I stay balanced by watching tech videos, exploring new tools, and engaging in sports. I am curious, self-motivated, and dedicated to continuous learning. My goal is to become a skilled <span className="text-white font-semibold">full-stack developer</span> and contribute to impactful projects.
            </motion.p>
          </div>
        </div>

        {/* Bottom Section: Stats & Visuals */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
              className="glass p-8 rounded-3xl border border-white/10 flex items-center gap-6 group transition-all duration-500"
            >
              <div className={`w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                <span className={`material-symbols-outlined ${stat.color} text-3xl`}>{stat.icon}</span>
              </div>
              <div>
                <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-slate-500 uppercase tracking-widest text-xs font-bold">{stat.label}</div>
              </div>
            </motion.div>
          ))}

          {/* Decorative Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="relative p-8 rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-tertiary/10 border border-white/5 overflow-hidden group h-full"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-primary/30 transition-colors"></div>
            <h4 className="text-white font-bold text-xl mb-4 relative z-10">Current Goal</h4>
            <p className="text-slate-400 relative z-10 leading-relaxed">
              Mastering advanced system architecture and contributing to large-scale open source projects.
            </p>
            <div className="mt-6 flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider relative z-10">
              <span>Learning Next.js 14</span>
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
