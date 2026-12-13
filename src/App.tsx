import { useEffect, useRef } from 'react';
import { MotionConfig } from 'motion/react';
import { useReducedMotion } from './hooks/useReducedMotion';
import { initGlobalScrollTriggers, initSmoothScroll } from './animations/scrollAnimations';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Education } from './sections/Education';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Certifications } from './sections/Certifications';
import { Achievements } from './sections/Achievements';
import { Experience } from './sections/Experience';
import { FinanceInterests } from './sections/FinanceInterests';
import { Vision } from './sections/Vision';
import { Resume } from './sections/Resume';
import { Contact } from './sections/Contact';

export function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const cleanupLenis = initSmoothScroll(reducedMotion);
    const cleanupGsap = initGlobalScrollTriggers(rootRef.current, reducedMotion);

    return () => {
      cleanupGsap();
      cleanupLenis();
    };
  }, [reducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={rootRef} className="relative min-h-screen bg-[#08090C] text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#007FFF] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <ScrollProgressBar />
        <CursorGlow />
        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Certifications />
          <Achievements />
          <Experience />
          <FinanceInterests />
          <Vision />
          <Resume />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
