import React from 'react';
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { GithubIcon } from './ui/SocialIcons';
import { ProjectVisual } from './ui/ProjectVisual';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface ProjectsProps {
  onNotify: (msg: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const ProjectCard: React.FC<{
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}> = ({ project, onSelect }) => {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.08);
  const isFeatured = project.featured;

  return (
    <article
      ref={ref}
      className={`group relative rounded-[24px] sm:rounded-[30px] bg-[#0c0e16] border transition-colors duration-300 overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.4)] reveal-section ${
        isVisible ? 'is-visible' : ''
      } ${
        isFeatured
          ? 'border-[#e5c17d]/45 bg-gradient-to-b from-[#111422] via-[#0d0f18] to-[#0a0c13]'
          : 'border-white/[0.08] hover:border-[#e5c17d]/35'
        }`}
    >
      <div className="p-5 sm:p-7 md:p-9 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">

        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col justify-between text-left">
          <div>
            {/* Number, Category & Featured Tag */}
            <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
              <span className="text-2xl sm:text-3xl font-display font-extrabold text-[#e5c17d]">
                {project.number}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                {project.category}
              </span>
              {isFeatured && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#e5c17d]/12 border border-[#e5c17d]/35 text-[#e5c17d] text-[10px] font-mono font-semibold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" />
                  Featured
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-white leading-snug mb-2.5">
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light mb-3.5">
              {project.description}
            </p>

            {/* Problem It Solves */}
            <div className="p-3 rounded-xl bg-[#111420] border border-white/[0.06] mb-4">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#e5c17d] block mb-0.5">
                Problem It Solves
              </span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.problemSolved}
              </p>
            </div>

            {/* Three Concise Technical Highlights */}
            <ul className="space-y-1.5 mb-5 text-xs sm:text-sm text-slate-300">
              {project.highlights.slice(0, 3).map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e5c17d] mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Technologies */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#131520] border border-white/[0.08] text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons (hide unavailable links) */}
          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/[0.06]">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="group/btn h-10 sm:h-11 px-5 rounded-full text-xs sm:text-sm font-semibold tracking-wide text-[#0a0a0c] bg-gradient-to-r from-[#f7dfb0] via-[#e5c17d] to-[#cfa054] hover:brightness-105 transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 shrink-0"
            >
              <span>Project Details</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 sm:h-11 px-5 rounded-full text-xs sm:text-sm font-medium tracking-wide text-slate-200 bg-[#12141e] hover:bg-[#181b28] border border-white/10 hover:border-[#e5c17d]/35 transition-colors flex items-center justify-center gap-2 shrink-0 no-underline"
              >
                <GithubIcon className="w-4 h-4 text-[#e5c17d]" />
                <span>GitHub</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 sm:h-11 px-5 rounded-full text-xs sm:text-sm font-medium tracking-wide text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/30 transition-colors flex items-center justify-center gap-1.5 shrink-0 no-underline"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>

        {/* Right Visual Column */}
        <div className="lg:col-span-5 flex items-center justify-center min-h-[250px] sm:min-h-[280px]">
          <div className="w-full h-full min-h-[250px] sm:min-h-[280px] flex">
            <ProjectVisual type={project.visualType} featured={isFeatured} />
          </div>
        </div>

      </div>
    </article>
  );
};

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading
          title="Selected Projects"
          subtitle="Five focused projects covering policy-enforced AI agents, RAG context optimization, LLM evaluation, machine learning, and Django backend systems."
        />

        <div className="space-y-8 md:space-y-11">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
