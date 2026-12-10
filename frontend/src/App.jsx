import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import EntranceScreen from './components/entrance/EntranceScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [showEntrance, setShowEntrance] = useState(true);

  const handleEnterPortfolio = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowEntrance(false);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {showEntrance && (
          <EntranceScreen key="entrance-screen" onEnter={handleEnterPortfolio} />
        )}
      </AnimatePresence>

      <motion.div
        className="portfolio-app"
        initial={false}
        animate={{
          opacity: showEntrance ? 0 : 1,
          scale: showEntrance ? 0.985 : 1,
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden={showEntrance}
      >
        <Navbar />
        <main>
          <Hero />
          <About />
          <Education />
          <Experience />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </motion.div>
    </>
  );
}

export default App;
