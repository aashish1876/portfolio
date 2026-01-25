
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-sm text-white/40">
          © {currentYear} M. Venkat Aashish Kumar. All rights reserved.
        </div>
        
        <div className="flex gap-8 text-sm uppercase tracking-widest text-white/40 font-medium">
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">GitHub</a>
          <a href="#" className="hover:text-white transition-colors">X / Twitter</a>
        </div>

        <div className="text-xs text-white/20 italic">
          Designed with ❤️ for Cybersecurity & Web Excellence.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
