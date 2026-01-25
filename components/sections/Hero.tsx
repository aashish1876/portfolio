import React, { useRef, useLayoutEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-char", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.02,
        ease: "power4.out",
        delay: 0.5
      });
      
      gsap.to(".gradient-mesh", {
        backgroundPosition: "200% 200%",
        duration: 20,
        repeat: -1,
        ease: "none"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const headline = "I build premium digital experiences.";
  const name = "M. Venkat Aashish Kumar";

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Animated Background Mesh */}
      <div className="absolute inset-0 z-0 gradient-mesh opacity-30" style={{
        background: 'radial-gradient(circle at 50% 50%, #1e3a8a 0%, #000 70%)',
        backgroundSize: '200% 200%'
      }} />

      <div className="relative z-10 max-w-7xl mx-auto text-center py-20">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-white/60 text-sm md:text-base tracking-[0.3em] uppercase mb-8"
        >
          {name}
        </motion.p>
        
        <h1 ref={titleRef} className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-tight mb-12">
          {headline.split("").map((char, i) => (
            <span key={i} className="hero-char inline-block whitespace-pre">
              {char}
            </span>
          ))}
        </h1>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <div className="text-white/80 text-lg md:text-xl font-light">
            Cybersecurity Analyst <span className="mx-2 opacity-30">|</span> Web Developer <span className="mx-2 opacity-30">|</span> UI Engineer
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-widest opacity-40">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;