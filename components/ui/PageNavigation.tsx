import React from 'react';
import { motion } from 'framer-motion';

interface PageNavigationProps {
  onNavigate: (id: string) => void;
}

const SECTIONS = [
  { id: '#hero', label: 'Home' },
  { id: '#about', label: 'About' },
  { id: '#projects', label: 'Work' },
  { id: '#skills', label: 'Skills' },
  { id: '#contact', label: 'Contact' },
  { id: '#connect', label: 'Connect' }
];

const PageNavigation: React.FC<PageNavigationProps> = ({ onNavigate }) => {
  return (
    <section className="py-20 px-6 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="space-y-2">
          <p className="text-white/40 text-xs uppercase tracking-widest">Navigation</p>
          <h3 className="text-2xl md:text-3xl font-bold">Explore the site</h3>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              // Logic for "Previous" - in this simple case, we just provide explicit jumps or specific sequence
              // For robustness, we allow manual jumping to core sections
              onNavigate('#hero');
            }}
            className="flex flex-col items-center justify-center px-10 py-6 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group text-center min-w-[200px]"
          >
            <span className="text-white/40 text-[10px] uppercase tracking-tighter mb-1 group-hover:text-white transition-colors">Go back to</span>
            <span className="text-xl font-bold flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Starting
            </span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('#projects')}
            className="flex flex-col items-center justify-center px-10 py-6 rounded-[2rem] bg-white text-black hover:bg-white/90 transition-colors group text-center min-w-[200px]"
          >
            <span className="text-black/40 text-[10px] uppercase tracking-tighter mb-1">Jump to</span>
            <span className="text-xl font-bold flex items-center gap-2">
              Portfolio
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </motion.button>
        </div>

        <div className="hidden lg:flex gap-3">
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => onNavigate(section.id)}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[10px] font-bold hover:bg-white hover:text-black transition-all"
            >
              {section.label[0]}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PageNavigation;