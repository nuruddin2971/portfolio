import React from 'react';
import TopAppBar from './components/TopAppBar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <div className="min-h-screen bg-transparent text-on-surface selection:bg-tertiary/30">
        <TopAppBar />
        <main className="pb-24">
          <section id="home">
            <Hero />
          </section>
          <section id="about">
            <About />
          </section>
          <section id="skills">
            <Skills />
          </section>
          <section id="work">
            <Projects />
          </section>
        </main>
        <section id="contact">
          <Footer />
        </section>
      </div>
    </SmoothScroll>
  );
}

export default App;
