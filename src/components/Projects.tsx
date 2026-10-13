import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, ArrowUpRight, X } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { GithubIcon } from './ui/SocialIcons';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectsProps {
  onNotify: (msg: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onNotify }) => {
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const handleAction = (type: 'view' | 'github', project: ProjectItem) => {
    if (type === 'github') {
      if (project.githubUrl) {
        window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
      } else {
        onNotify(`Repository for "${project.title}" will be attached once published.`);
      }
    } else {
      if (project.liveUrl) {
        window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
      } else {
        // Open detailed internal project modal
        setActiveModalProject(project);
      }
    }
  };

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="SELECTED PROJECTS"
          subtitle="Featured software and AI engineering projects built with modern frameworks and practical utility."
        />

        {/* Project Cards Stack / Grid */}
        <div className="space-y-10 md:space-y-14">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative rounded-[28px] sm:rounded-[36px] bg-[#0c0e15] border border-white/[0.08] hover:border-[#e5c17d]/40 transition-all duration-500 overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.4)]"
            >
              {/* Ambient highlight glow */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(ellipse_at_top_right,rgba(229,193,125,0.06)_0%,transparent_70%)] pointer-events-none" />

              <div className="p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left Side: Number, Category, Title & Description */}
                <div className="lg:col-span-8 flex flex-col items-start text-left">
                  
                  {/* Top metadata row */}
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-3xl sm:text-4xl font-display font-extrabold text-[#e5c17d]">
                      {project.number}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                    <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                      {project.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white group-hover:text-[#f3d498] transition-colors mb-3">
                    {project.title}
                  </h3>

                  <p className="text-sm font-mono text-[#e5c17d]/80 mb-4">
                    {project.tagline}
                  </p>

                  {/* Description */}
                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl font-light">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-8">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-lg bg-[#141622] border border-white/[0.08] text-xs font-mono text-slate-300 group-hover:border-[#e5c17d]/20 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
                    <button
                      onClick={() => handleAction('view', project)}
                      className="group/btn px-6 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide text-[#0a0a0c] bg-gradient-to-r from-[#f7dfb0] via-[#e5c17d] to-[#cfa054] hover:shadow-[0_0_24px_rgba(229,193,125,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>

                    <button
                      onClick={() => handleAction('github', project)}
                      className="px-6 py-3 rounded-full text-xs sm:text-sm font-medium tracking-wide text-slate-200 bg-[#12141e] hover:bg-[#181b28] border border-white/10 hover:border-[#e5c17d]/40 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                    >
                      <GithubIcon className="w-4 h-4 text-[#e5c17d]" />
                      <span>Source Code</span>
                    </button>
                  </div>

                </div>

                {/* Right Side: Architectural Graphic Preview */}
                <div className="lg:col-span-4 flex items-center justify-center">
                  <div className="w-full aspect-[4/3] rounded-2xl bg-[#11131d] border border-white/[0.06] p-6 flex flex-col justify-between relative overflow-hidden group-hover:border-[#e5c17d]/20 transition-colors">
                    
                    {/* Top simulated header */}
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">
                        build.v1
                      </span>
                    </div>

                    {/* Middle preview icon / core representation */}
                    <div className="py-6 flex flex-col items-center justify-center text-center">
                      <div className="w-14 h-14 rounded-2xl bg-[#181b28] border border-[#e5c17d]/20 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:border-[#e5c17d]/50 transition-all">
                        <Layers className="w-6 h-6 text-[#e5c17d]" />
                      </div>
                      <div className="text-xs font-mono text-white font-semibold">
                        {project.title}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {project.category}
                      </div>
                    </div>

                    {/* Bottom Status bar */}
                    <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span className="text-[#e5c17d]/80">Status</span>
                      <span className="text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Complete
                      </span>
                    </div>

                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl rounded-3xl bg-[#0e1018] border border-[#e5c17d]/30 p-6 sm:p-8 shadow-2xl overflow-hidden"
            >
              <button
                onClick={() => setActiveModalProject(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl font-display font-bold text-[#e5c17d]">
                  {activeModalProject.number}
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                  {activeModalProject.category}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
                {activeModalProject.title}
              </h3>
              <p className="text-xs font-mono text-[#e5c17d] mb-4">
                {activeModalProject.tagline}
              </p>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                {activeModalProject.description}
              </p>

              <div className="mb-6">
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                  Engineered With
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-md bg-[#161824] border border-white/10 text-xs font-mono text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">
                  Ready for review & deployment
                </span>
                <button
                  onClick={() => {
                    setActiveModalProject(null);
                    onNotify(`Repository link can be connected in src/data/portfolioData.ts`);
                  }}
                  className="px-5 py-2.5 rounded-full text-xs font-semibold bg-[#e5c17d] text-[#0a0a0c] hover:bg-[#f3d498] transition-colors cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
