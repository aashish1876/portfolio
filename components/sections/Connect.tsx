import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aashishImage from './aashish.png';

const Connect: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1]);

  const socialLinks = [
    { 
      name: 'Email', 
      value: 'aashishff2008@gmail.com', 
      href: 'mailto:aashishff2008@gmail.com', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    { 
      name: 'GitHub', 
      value: 'aashish1876', 
      href: 'https://github.com/aashish1876', 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      )
    },
    { 
      name: 'Instagram', 
      value: '@imyour._aash', 
      href: 'https://www.instagram.com/imyour._aash/', 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259 0.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      )
    },
  ];

  const handleImageLoad = () => {
    // Single point of refresh for stability
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[120vh] py-32 px-6 flex flex-col items-center justify-center bg-black overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto space-y-16">
        <div className="text-center space-y-4">
           <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-white/40 uppercase tracking-[0.4em] text-xs"
            >
              Collaboration
            </motion.p>
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-none">
              Let's Connect.
            </h2>
        </div>

        <motion.div 
          style={{ opacity, scale }}
          className="relative w-full aspect-[4/3] md:aspect-[16/10] lg:aspect-[16/8] rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(255,255,255,0.05)] group bg-zinc-900"
        >
          <motion.div style={{ y }} className="absolute inset-0 w-full h-[125%]">
            <img 
              src={aashishImage} 
              alt="M. Venkat Aashish Kumar"
              onLoad={handleImageLoad}
              className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 ease-out"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 pointer-events-none" />

          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <div className="w-full h-full absolute inset-0 bg-black/30 backdrop-blur-xl border-t border-white/10 z-0" />
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              {socialLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="relative flex items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-all group/link overflow-visible"
                >
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-white/10 blur-xl z-[-1] pointer-events-none"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ 
                      opacity: 1,
                      scale: [1, 1.1, 1],
                      transition: {
                        opacity: { duration: 0.4 },
                        scale: { repeat: Infinity, duration: 2.5, ease: "easeInOut" }
                      }
                    }}
                  />
                  
                  <div className="relative w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white/40 group-hover/link:text-white transition-colors">
                    <motion.div 
                      className="absolute inset-0 rounded-xl bg-white/20 blur-md opacity-0 group-hover/link:opacity-100 transition-opacity"
                    />
                    <div className="relative z-10">
                      {link.icon}
                    </div>
                  </div>

                  <div className="relative z-10">
                    <span className="block text-[10px] uppercase tracking-widest text-white/30 mb-1">
                      {link.name}
                    </span>
                    <span className="block text-sm md:text-base font-medium text-white/80 group-hover/link:text-white transition-colors">
                      {link.value}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="text-center max-w-2xl mx-auto">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="text-xl md:text-2xl text-white/40 font-light leading-relaxed"
          >
            I am currently open to security consultations, technical partnerships, and high-impact development projects.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Connect;