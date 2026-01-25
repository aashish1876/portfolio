import React from 'react';
import { motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const About: React.FC = () => {
  const handleImageLoad = () => {
    // Refresh ScrollTrigger as image size might change the layout flow
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  return (
    <section className="py-32 px-6 bg-white text-black relative">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">
            Solving complex problems with elegant solutions.
          </h2>
          <div className="space-y-6 text-xl text-black/60 font-light leading-relaxed">
            <p>
              I am a multidisciplinary developer based in India, specializing in the intersection of robust security and high-end web architecture.
            </p>
            <p>
              My approach focuses on creating digital ecosystems that are not just visually stunning but fundamentally secure from the core. With a deep background in cybersecurity analysis, I bring a unique perspective to every project I build.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative aspect-[3/4] md:aspect-square overflow-hidden rounded-3xl bg-zinc-100"
        >
          <img 
            src="https://raw.githubusercontent.com/aashish1876/portfolio-assets/main/profile.jpg" 
            alt="M. Venkat Aashish Kumar"
            onLoad={handleImageLoad}
            className="w-full h-full object-cover grayscale brightness-110 hover:grayscale-0 hover:brightness-100 transition-all duration-1000 ease-in-out scale-105 hover:scale-100"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "https://picsum.photos/seed/profile-fallback/800/1000";
            }}
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-3xl" />
        </motion.div>
      </div>
    </section>
  );
};

export default About;