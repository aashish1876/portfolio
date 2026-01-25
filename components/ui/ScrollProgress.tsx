import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  
  // High-precision spring for high-end fluidity
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Optional: Change color intensity based on scroll depth
  const opacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);

  return (
    <motion.div 
      style={{ opacity }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[1000] pointer-events-none"
    >
      {/* The Track: Gives context to the scroll depth */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]" />
      
      {/* The Progress Fill: High-performance hardware-accelerated motion */}
      <motion.div
        className="h-full origin-left relative bg-gradient-to-r from-blue-600 via-white to-blue-400"
        style={{ 
          scaleX,
          boxShadow: '0 0 15px rgba(59, 130, 246, 0.5)'
        }}
      >
        {/* Leading Edge Flare: Adds a "light" effect to the tip of the progress bar */}
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white/80 to-transparent blur-sm" />
        
        {/* Micro-sparkle at the very tip */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-full bg-white shadow-[0_0_10px_#fff]" />
      </motion.div>
    </motion.div>
  );
};

export default ScrollProgress;