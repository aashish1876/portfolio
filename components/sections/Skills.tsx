
import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../../constants';

const Skills: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-white text-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-black/40 uppercase tracking-widest text-xs mb-4"
            >
              Expertise
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight"
            >
              Tools of the trade.
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="max-w-md text-black/60 text-lg font-light leading-relaxed"
          >
            A curated stack focused on performance, security, and scalability. Always evolving with the industry standards.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5 }}
              className="p-8 rounded-[2rem] bg-zinc-50 border border-zinc-100 hover:border-black/10 transition-all flex flex-col justify-between h-[200px]"
            >
              <div>
                <span className="text-[10px] uppercase tracking-widest text-black/40 mb-2 block">{skill.category}</span>
                <h3 className="text-xl font-bold tracking-tight">{skill.name}</h3>
              </div>
              <div className="w-full h-[2px] bg-black/5 relative mt-4">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "circOut", delay: 0.5 }}
                  className="absolute inset-0 bg-black"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
