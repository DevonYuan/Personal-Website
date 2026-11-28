import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Footer from './components/Footer';
import AboutSection from './components/AboutSection';

const ABOUT_OPEN_KEY = 'portfolio:about-open';

function App() {
  // Restore the current view (Home vs About) after a refresh; position always resets.
  const [isAboutOpen, setIsAboutOpen] = useState(() => {
    try {
      return window.sessionStorage.getItem(ABOUT_OPEN_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    (window as any).__lenis = lenis;
    let raf: number;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
      (window as any).__lenis = null;
    };
  }, []);

  // Remember which view is open so a refresh lands back in it.
  useEffect(() => {
    try {
      window.sessionStorage.setItem(ABOUT_OPEN_KEY, String(isAboutOpen));
    } catch {
      // sessionStorage can be unavailable (privacy mode); the view just won't persist.
    }
  }, [isAboutOpen]);

  // Start every load at the very top (also covers browser scroll restoration).
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, []);

  // Switching between Home and About always lands at the top. The About overlay
  // has its own scroll container, so Lenis is paused while it is open.
  useEffect(() => {
    const lenis = lenisRef.current;

    if (isAboutOpen) {
      lenis?.stop();
      // The overlay mounts in this commit; make sure it starts at the top.
      requestAnimationFrame(() => {
        document.getElementById('about-section-full')?.scrollTo(0, 0);
      });
      return;
    }

    lenis?.start();
    lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [isAboutOpen]);

  return (
    <div className="min-h-screen bg-[#080808] font-sans text-[#F5F5F7] overflow-x-hidden">
      <div className="noise-overlay pointer-events-none fixed inset-0 z-[90] opacity-[0.04]" />
      <Navbar isAboutOpen={isAboutOpen} onToggleAbout={setIsAboutOpen} />
      
      <motion.div
        className="w-full"
        animate={{ x: isAboutOpen ? '-100%' : 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 30 }}
      >
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
        </main>
        <Footer />
      </motion.div>

      {isAboutOpen && <AboutSection onClose={() => setIsAboutOpen(false)} />}
    </div>
  );
}

export default App;