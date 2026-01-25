
import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 px-6 bg-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-bold tracking-tight mb-8"
          >
            Let's build <br />something <br />secure.
          </motion.h2>
          <div className="space-y-4">
            <p className="text-xl text-white/60 font-light">Available for collaborations and security audits.</p>
            <div className="flex flex-col gap-2">
              <a href="mailto:aashishff2008@gmail.com" className="text-2xl font-medium hover:underline decoration-white/20 underline-offset-8 transition-all">
                aashishff2008@gmail.com
              </a>
              <p className="text-white/40">Based in India — Working Globally.</p>
            </div>
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-12"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Your Name" 
              className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-white transition-colors text-xl font-light placeholder:text-white/20"
            />
          </div>
          <div className="relative group">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-white transition-colors text-xl font-light placeholder:text-white/20"
            />
          </div>
          <div className="relative group">
            <textarea 
              rows={4}
              placeholder="How can I help you?" 
              className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-white transition-colors text-xl font-light placeholder:text-white/20 resize-none"
            />
          </div>
          
          <button className="group flex items-center gap-4 text-2xl font-bold tracking-tight">
            <span>Send Message</span>
            <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l7-7m-7 7H3" />
              </svg>
            </div>
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
