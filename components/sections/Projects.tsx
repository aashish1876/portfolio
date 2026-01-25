import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../../constants';
import { Project } from '../../types';

const ProjectCard: React.FC<{ project: Project; onClick: () => void }> = ({ project, onClick }) => {
  return (
    <motion.div
      layoutId={`card-${project.id}`}
      onClick={onClick}
      className="relative group cursor-pointer w-full md:w-[600px] h-[400px] md:h-[600px] shrink-0 overflow-hidden rounded-[2.5rem] bg-zinc-900 border border-white/5"
    >
      <motion.img 
        layoutId={`img-${project.id}`}
        src={project.image} 
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      
      <div className="absolute bottom-0 left-0 p-8 md:p-12">
        <motion.p layoutId={`cat-${project.id}`} className="text-white/60 text-sm uppercase tracking-widest mb-2">
          {project.category}
        </motion.p>
        <motion.h3 layoutId={`title-${project.id}`} className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">
          {project.title}
        </motion.h3>
        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span key={tag} className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[10px] text-white/80 border border-white/10">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section className="py-32 bg-black overflow-hidden">
      <div className="px-6 mb-16 max-w-7xl mx-auto">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-white/40 uppercase tracking-widest text-xs mb-4"
        >
          Selected Works
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight"
        >
          Crafting digital security <br />and high-end UX.
        </motion.h2>
      </div>

      <div className="flex flex-col md:flex-row gap-8 px-6 overflow-x-auto pb-12 no-scrollbar">
        {PROJECTS.map((project) => (
          <ProjectCard 
            key={project.id} 
            project={project} 
            onClick={() => setSelectedProject(project)}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-2xl"
            />
            <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 md:p-12 pointer-events-none">
              <motion.div
                layoutId={`card-${selectedProject.id}`}
                className="w-full max-w-5xl h-fit max-h-[90vh] overflow-y-auto bg-zinc-950 rounded-[2.5rem] pointer-events-auto relative shadow-2xl border border-white/10 no-scrollbar"
              >
                <div className="relative h-[40vh] overflow-hidden">
                   <motion.img 
                    layoutId={`img-${selectedProject.id}`}
                    src={selectedProject.image} 
                    className="w-full h-full object-cover"
                  />
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-8 right-8 w-12 h-12 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <div className="p-8 md:p-16">
                  <motion.p layoutId={`cat-${selectedProject.id}`} className="text-white/40 uppercase tracking-widest text-sm mb-4">
                    {selectedProject.category}
                  </motion.p>
                  <motion.h3 layoutId={`title-${selectedProject.id}`} className="text-4xl md:text-6xl font-bold tracking-tight mb-8">
                    {selectedProject.title}
                  </motion.h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="md:col-span-2 space-y-6 text-xl text-white/70 leading-relaxed font-light">
                      <p>{selectedProject.longDescription}</p>
                      <div className="flex gap-4">
                        <a href={selectedProject.link} className="inline-block px-8 py-4 rounded-full bg-white text-black font-semibold hover:opacity-90 transition-opacity">
                          View Project
                        </a>
                      </div>
                    </div>
                    <div className="space-y-8">
                      <div>
                        <h4 className="text-white/40 uppercase tracking-widest text-xs mb-4">Tech Stack</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.tags.map(tag => (
                            <span key={tag} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;