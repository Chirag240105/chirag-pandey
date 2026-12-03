import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'motion/react';
import { AmbientCanvas } from './components/AmbientCanvas';
import { CaseStudyModal, ModalProjectData } from './components/CaseStudyModal';
import { FloatingDock } from './components/FloatingDock';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { RibbonCursor } from './components/RibbonCursor';
import { SHOW_MORE_PROJECTS } from './data/content';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { useScrollSpy } from './hooks/useScrollSpy';
import { About } from './sections/About';
import { CodingProfiles } from './sections/CodingProfiles';
import { Contact } from './sections/Contact';
import { Education } from './sections/Education';
import { FeaturedProjects } from './sections/FeaturedProjects';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { Marquee } from './sections/Marquee';
import { MoreProjects } from './sections/MoreProjects';
import { Process } from './sections/Process';
import { Skills } from './sections/Skills';

gsap.registerPlugin(ScrollTrigger);

const DOCK_SECTIONS = [
  { id: 'hero', label: 'Top' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'process', label: 'Process' },
  { id: 'education', label: 'Education' },
  { id: 'profiles', label: 'Profiles' },
  { id: 'contact', label: 'Contact' },
];

const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export default function App() {
  const [easterActive, setEasterActive] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ModalProjectData | null>(null);

  const prefersReduced = usePrefersReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const konamiIndexRef = useRef(0);

  const activeSection = useScrollSpy(
    DOCK_SECTIONS.map((s) => s.id),
    200
  );

  // Always enforce dark mode
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (easterActive) {
      root.classList.add('easter-accent');
    } else {
      root.classList.remove('easter-accent');
    }
  }, [easterActive]);

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    if (prefersReduced) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReduced]);

  // Pause Lenis while CaseStudyModal is open so native modal scrolling works smoothly
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
    return () => {
      lenis.start();
    };
  }, [selectedProject]);

  // Konami code easter egg listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const expected = KONAMI_SEQUENCE[konamiIndexRef.current];
      if (key === expected) {
        konamiIndexRef.current += 1;
        if (konamiIndexRef.current === KONAMI_SEQUENCE.length) {
          setEasterActive((prev) => !prev);
          konamiIndexRef.current = 0;
        }
      } else {
        konamiIndexRef.current = key === KONAMI_SEQUENCE[0] ? 1 : 0;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;

      if (lenisRef.current && !prefersReduced) {
        lenisRef.current.scrollTo(target, { offset: -64 });
      } else {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      }
    },
    [prefersReduced]
  );

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current && !prefersReduced) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }, [prefersReduced]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] selection:bg-[var(--accent-primary)] selection:text-[#0A0F1C]">
        {/* Subtle noise overlay */}
        <div aria-hidden="true" className="grain-overlay" />

        {/* Lightweight ambient canvas */}
        <AmbientCanvas />

        {/* Intro reveal */}
        {!introDone && <IntroLoader onComplete={() => setIntroDone(true)} />}

        {/* Fluid ribbon-trail desktop cursor */}
        <RibbonCursor />

        {/* Top Navigation */}
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        {/* Main Content */}
        <main className="relative z-10">
          <Hero onNavigate={scrollToSection} />
          <Marquee />
          <About />
          <Skills />
          <FeaturedProjects onSelectProject={setSelectedProject} />
          {SHOW_MORE_PROJECTS && <MoreProjects onSelectProject={setSelectedProject} />}
          <Process />
          <Education />
          <CodingProfiles />
          <Contact />
        </main>

        <Footer onBackToTop={handleBackToTop} easterActive={easterActive} />

        {/* Desktop Floating Bottom Dock */}
        <FloatingDock
          sections={DOCK_SECTIONS}
          activeSection={activeSection}
          onNavigate={scrollToSection}
        />

        {/* Case Study Modal */}
        <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </MotionConfig>
  );
}
