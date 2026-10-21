import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { GithubIcon } from './ui/SocialIcons';
import { ProjectVisual } from './ui/ProjectVisual';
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
        onNotify(`Source code repository for "${project.title}" will be linked once published.`);
      }
    } else {
      if (project.liveUrl) {
        window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
      } else {
        // Open focused project modal
        setActiveModalProject(project);
      }
    }
  };

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Selected Projects"
          subtitle="AI applications and software projects built through hands-on development."
        />

        {/* Project Cards Stack */}
        <div className="space-y-10 md:space-y-14">
          {PROJECTS.map((project, index) => {
            const isFeatured = project.featured;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className={`group relative rounded-[28px] sm:rounded-[36px] bg-[#0c0e16] border transition-all duration-500 overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.45)] ${
                  isFeatured
                    ? 'border-[#e5c17d]/50 bg-gradient-to-b from-[#121524] via-[#0d0f18] to-[#0a0c13] shadow-[0_16px_50px_rgba(229,193,125,0.12)] ring-1 ring-[#e5c17d]/20'
                    : 'border-white/[0.08] hover:border-[#e5c17d]/40'
                }`}
              >
                {/* Subtle ambient highlight glow */}
                <div className={`absolute top-0 right-0 w-96 h-96 pointer-events-none ${
                  isFeatured
                    ? 'bg-[radial-gradient(ellipse_at_top_right,rgba(229,193,125,0.1)_0%,transparent_70%)]'
                    : 'bg-[radial-gradient(ellipse_at_top_right,rgba(229,193,125,0.04)_0%,transparent_70%)]'
                }`} />

                <div className="p-5 sm:p-8 md:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                  
                  {/* Left Side: Number, Category, Title, Description, Tags & Actions */}
                  <div className="lg:col-span-7 flex flex-col justify-between text-left">
                    <div>
                      {/* Top metadata row */}
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="text-3xl sm:text-4xl font-display font-extrabold text-[#e5c17d]">
                          {project.number}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                        <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                          {project.category}
                        </span>

                        {isFeatured && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#e5c17d]/15 border border-[#e5c17d]/40 text-[#e5c17d] text-[10px] font-mono font-semibold uppercase tracking-wider">
                            <Sparkles className="w-3 h-3" />
                            Featured Project
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white group-hover:text-[#f3d498] transition-colors mb-3">
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed mb-6 font-light">
                        {project.description}
                      </p>

                      {/* Verified Technology Tags */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                              isFeatured
                                ? 'bg-[#151928] border border-[#e5c17d]/30 text-white font-medium'
                                : 'bg-[#131520] border border-white/[0.08] text-slate-300 group-hover:border-[#e5c17d]/20'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto pt-2 border-t border-white/[0.06]">
                      <button
                        onClick={() => handleAction('view', project)}
                        className="group/btn h-11 sm:h-12 px-6 rounded-full text-xs sm:text-sm font-semibold tracking-wide text-[#0a0a0c] bg-gradient-to-r from-[#f7dfb0] via-[#e5c17d] to-[#cfa054] hover:shadow-[0_0_24px_rgba(229,193,125,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 shrink-0"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>

                      {project.githubUrl ? (
                        <button
                          onClick={() => handleAction('github', project)}
                          className="h-11 sm:h-12 px-6 rounded-full text-xs sm:text-sm font-medium tracking-wide text-slate-200 bg-[#12141e] hover:bg-[#181b28] border border-white/10 hover:border-[#e5c17d]/40 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 shrink-0"
                        >
                          <GithubIcon className="w-4 h-4 text-[#e5c17d]" />
                          <span>Source Code</span>
                        </button>
                      ) : (
                        <div className="h-11 sm:h-12 px-5 rounded-full text-xs font-mono text-slate-400 bg-[#12141e]/70 border border-white/5 flex items-center justify-center gap-2 select-none">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80" />
                          <span>Repository publishing soon</span>
                        </div>
                      )}
                    </div>

                  </div>

                  {/* Right Side: Rich Developer Mockup or Visual */}
                  <div className="lg:col-span-5 flex items-center justify-center min-h-[260px] sm:min-h-[300px]">
                    <div className="w-full h-full min-h-[260px] sm:min-h-[300px] flex">
                      <ProjectVisual type={project.visualType} featured={isFeatured} />
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl rounded-3xl bg-[#0e1018] border border-[#e5c17d]/40 p-6 sm:p-8 shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalProject(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="overflow-y-auto pr-1">
                {/* Modal Header */}
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl font-display font-bold text-[#e5c17d]">
                    {activeModalProject.number}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-600" />
                  <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                    {activeModalProject.category}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-4">
                  {activeModalProject.title}
                </h3>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-light">
                  {activeModalProject.detailedInfo.overview}
                </p>

                {/* Verified Capabilities */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono text-[#e5c17d] uppercase tracking-wider mb-3 flex items-center gap-1.5 font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    Verified Architecture & Features
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                    {activeModalProject.detailedInfo.verifiedCapabilities.map((cap, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#e5c17d] mt-1.5 shrink-0" />
                        <span className="leading-relaxed">{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Planned / Scope Note if any */}
                {activeModalProject.detailedInfo.scopeNotes && (
                  <div className="mb-6 p-3.5 rounded-xl bg-[#141622] border border-amber-500/20 text-xs text-slate-300 space-y-1.5">
                    <div className="text-amber-400 font-semibold flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      Scope & Roadmap Context
                    </div>
                    {activeModalProject.detailedInfo.scopeNotes.map((note, idx) => (
                      <p key={idx} className="text-slate-400 text-xs leading-relaxed">{note}</p>
                    ))}
                  </div>
                )}

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Verified Technologies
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

                {/* Footer Controls */}
                <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  {activeModalProject.githubUrl ? (
                    <a
                      href={activeModalProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-mono text-[#e5c17d] hover:underline"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>View GitHub Repository</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-slate-400">
                      Repository URL will be linked upon release
                    </span>
                  )}

                  <button
                    onClick={() => setActiveModalProject(null)}
                    className="px-5 py-2.5 rounded-full text-xs font-semibold bg-[#e5c17d] text-[#0a0a0c] hover:bg-[#f3d498] transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
