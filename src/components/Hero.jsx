import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import profilePhoto from '../assets/profile_pro.png';

const Hero = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const orbitRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const title = titleRef.current;
    const chars = title.innerText.split('');
    title.innerHTML = '';
    chars.forEach((char) => {
      const span = document.createElement('span');
      span.innerText = char === ' ' ? '\u00A0' : char;
      span.style.display = 'inline-block';
      span.className = 'char';
      title.appendChild(span);
    });

    const tl = gsap.timeline();

    tl.fromTo('.char',
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.05, duration: 1, ease: 'power4.out' }
    )
      .fromTo(subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
        '-=0.5'
      )
      .fromTo(imageRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.5, ease: 'elastic.out(1, 0.5)' },
        '-=1'
      );

    // Orbit Animation
    gsap.to(orbitRef.current, {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: 'none'
    });

    // Floating Image
    gsap.to(imageRef.current, {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    });

  }, []);

  const techIcons = [
    { name: 'React', icon: 'deployed_code', color: '#61DAFB' },
    { name: 'Node', icon: 'javascript', color: '#339933' },
    { name: 'JS', icon: 'code', color: '#F7DF1E' },
    { name: 'CSS', icon: 'css', color: '#1572B6' },
    { name: 'HTML', icon: 'html', color: '#E34F26' },
  ];

  return (
    <section className="relative flex flex-col items-center text-center px-margin max-w-5xl mx-auto mb-32 pt-40 min-h-screen">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Profile Image & Orbits */}
      <div className="relative w-64 h-64 mb-16">
        <div ref={orbitRef} className="absolute inset-0 w-full h-full pointer-events-none">
          {techIcons.map((tech, i) => {
            const angle = (i / techIcons.map.length) * 360; // Wait, techIcons.length
            return null; // I'll fix this in the next block
          })}
          {/* Circular Orbit Ring */}
          <div className="absolute inset-[-40px] border border-white/5 rounded-full"></div>
          <div className="absolute inset-[-80px] border border-white/5 rounded-full animate-pulse"></div>

          {techIcons.map((tech, i) => (
            <motion.div
              key={tech.name}
              className="absolute w-12 h-12 glass rounded-xl flex items-center justify-center text-white/50 hover:text-white transition-colors cursor-pointer"
              style={{
                top: '50%',
                left: '50%',
                transform: `rotate(${(i / techIcons.length) * 360}deg) translate(160px) rotate(-${(i / techIcons.length) * 360}deg)`,
              }}
              whileHover={{ scale: 1.2, color: tech.color }}
            >
              <span className="material-symbols-outlined text-2xl">{tech.icon}</span>
            </motion.div>
          ))}
        </div>

        {/* Profile Portrait */}
        <div ref={imageRef} className="relative z-10 w-full h-full rounded-full p-2 bg-gradient-to-tr from-tertiary/20 to-primary/20 backdrop-blur-sm border border-white/10 shadow-2xl">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-tertiary to-primary opacity-20 blur-xl animate-pulse"></div>
          <img
            alt="Mohammad Nur Uddin"
            className="w-full h-full object-cover rounded-full relative z-20"
            src={profilePhoto}
          />
        </div>
      </div>

      <h1 ref={titleRef} className="font-headline-xl text-4xl md:text-6xl text-white mb-6 leading-tight">
        Hi, I'm <span className="text-gradient font-black">Mohammad Nur Uddin</span>
      </h1>

      <p ref={subtitleRef} className="font-body-lg text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-12 opacity-0">
        A <span className="text-tertiary font-bold">Junior Full-Stack Developer</span> specializing in building scalable web solutions integrated with AI technologies.
      </p>

      <div className="flex flex-col sm:flex-row gap-6">
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(78, 222, 163, 0.4)' }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-4 bg-gradient-primary rounded-full font-headline-md text-base text-white shadow-lg transition-all duration-300 relative overflow-hidden group"
        >
          <span className="relative z-10">View My Projects</span>
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-4 border border-white/10 glass rounded-full font-headline-md text-base text-white transition-all"
        >
          Resume
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
