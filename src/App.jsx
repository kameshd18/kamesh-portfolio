import React, { useState, useEffect, useRef, useCallback, Suspense, lazy } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { PAGES, PAGE_TRANSITIONS } from './data/portfolioData';
import ParticleNetworkBackground from './components/ParticleNetworkBackground';
import Navbar from './components/Navbar';
import BottomDock from './components/BottomDock';
import OverviewPage from './pages/OverviewPage';

const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const SkillsPage = lazy(() => import('./pages/SkillsPage'));
const ResumePage = lazy(() => import('./pages/ResumePage'));
const CodingProfilesPage = lazy(() => import('./pages/CodingProfilesPage'));
const ContactSocialsPage = lazy(() => import('./pages/ContactSocialsPage'));

function getInitialIndexFromHash() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  const idx = PAGES.findIndex((p) => p.id === hash);
  return idx >= 0 ? idx : 0;
}

function PageFallback() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-24 flex justify-center">
      <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  const [activeIndex, setActiveIndex] = useState(getInitialIndexFromHash);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollContainerRef = useRef(null);
  const touchStartX = useRef(null);

  const currentPage = PAGES[activeIndex] || PAGES[0];

  const goToPage = useCallback((index) => {
    const normalized = ((index % PAGES.length) + PAGES.length) % PAGES.length;
    const targetId = PAGES[normalized].id;
    setActiveIndex(normalized);
    setMobileMenuOpen(false);
    if (window.location.hash !== `#${targetId}`) {
      window.history.pushState(null, '', `#${targetId}`);
    }
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActiveIndex(getInitialIndexFromHash());
      setMobileMenuOpen(false);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'ArrowRight') {
        goToPage(activeIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        goToPage(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, goToPage]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 65) {
      if (deltaX < 0) goToPage(activeIndex + 1);
      else goToPage(activeIndex - 1);
    }
    touchStartX.current = null;
  };

  const renderActivePage = () => {
    switch (currentPage.id) {
      case 'overview':
        return <OverviewPage onNavigate={goToPage} />;
      case 'projects':
        return <ProjectsPage />;
      case 'skills':
        return <SkillsPage />;
      case 'resume':
        return <ResumePage />;
      case 'profiles':
        return <CodingProfilesPage />;
      case 'contact':
        return <ContactSocialsPage />;
      default:
        return <OverviewPage onNavigate={goToPage} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full bg-[#05070f] text-slate-100 overflow-x-hidden selection:bg-cyan-400 selection:text-slate-950">
        {/* Subtle Animated Gradient Blur Orbs */}
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <motion.div
            animate={{
              backgroundColor: currentPage.orbA,
              x: activeIndex % 2 === 0 ? ['-8%', '10%', '-8%'] : ['10%', '-8%', '10%'],
              y: ['-6%', '8%', '-6%'],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-32 -left-32 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full opacity-15 blur-[120px]"
          />
          <motion.div
            animate={{
              backgroundColor: currentPage.orbB,
              x: activeIndex % 2 === 0 ? ['10%', '-10%', '10%'] : ['-10%', '10%', '-10%'],
              y: ['8%', '-8%', '8%'],
            }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-36 -right-32 w-[340px] sm:w-[540px] h-[340px] sm:h-[540px] rounded-full opacity-15 blur-[130px]"
          />
        </div>

        {/* Interactive Particle Background */}
        <ParticleNetworkBackground accentColor={currentPage.orbA} />

        {/* Clean Top Glassmorphic Header */}
        <Navbar
          activeIndex={activeIndex}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          onNavigate={goToPage}
        />

        {/* Main Page Stage */}
        <main
          ref={scrollContainerRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative z-10 min-h-screen w-full flex flex-col justify-center overflow-y-auto"
        >
          <AnimatePresence mode="wait">
            <motion.section
              key={currentPage.id}
              variants={PAGE_TRANSITIONS[currentPage.id]}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <Suspense fallback={<PageFallback />}>{renderActivePage()}</Suspense>
            </motion.section>
          </AnimatePresence>
        </main>

        {/* Bottom Pill Switcher Dock */}
        <BottomDock activeIndex={activeIndex} onNavigate={goToPage} />
      </div>
    </MotionConfig>
  );
}
