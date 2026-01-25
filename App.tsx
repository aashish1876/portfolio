import React, { useEffect, useState, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';

import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';
import Connect from './components/sections/Connect';
import Footer from './components/sections/Footer';
import PageNavigation from './components/ui/PageNavigation';
import Noise from './components/ui/Noise';
import Cursor from './components/ui/Cursor';
import ScrollProgress from './components/ui/ScrollProgress';
import LoadingScreen from './components/ui/LoadingScreen';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useLayoutEffect(() => {
    // Initialize GSAP ScrollTrigger with native scroll
    ScrollTrigger.config({
      autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
    });

    ScrollTrigger.clearScrollMemory();
    window.history.scrollRestoration = 'manual';

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  useEffect(() => {
    // Handle loading state - ensure scroll is not blocked after loader
    if (isLoading) {
      // Prevent scroll during loading
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      // Re-enable scroll after loader completes
      const timer = setTimeout(() => {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        // Refresh ScrollTrigger after scroll is re-enabled
        requestAnimationFrame(() => {
          ScrollTrigger.refresh(true);
        });
        setTimeout(() => ScrollTrigger.refresh(), 300);
      }, 900);
      return () => clearTimeout(timer);
    }

    const loaderTimer = setTimeout(() => {
      setIsLoading(false);
    }, 2800);

    return () => clearTimeout(loaderTimer);
  }, [isLoading]);

  // Utility to scroll to specific section using native smooth scroll
  const scrollTo = (target: string | HTMLElement) => {
    const element = typeof target === 'string' 
      ? document.querySelector(target) 
      : target;
    
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white/20">
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      <Noise />
      <Cursor />
      <ScrollProgress />

      <main className="relative z-10 w-full flex flex-col">
        <section data-scroll-section id="hero"><Hero /></section>
        <section data-scroll-section id="about"><About /></section>
        <section data-scroll-section id="projects"><Projects /></section>
        <section data-scroll-section id="skills"><Skills /></section>
        <section data-scroll-section id="contact"><Contact /></section>
        <section data-scroll-section id="connect"><Connect /></section>
        {/* Footer and final Nav are part of the page flow */}
        <PageNavigation onNavigate={scrollTo} />
        <Footer />
      </main>

      {!isLoading && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => scrollTo('#hero')}
          className="fixed bottom-8 right-8 z-[101] p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all group pointer-events-auto shadow-2xl hidden md:flex"
          aria-label="Back to top"
        >
          <svg className="w-5 h-5 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </motion.button>
      )}
    </div>
  );
};

export default App;