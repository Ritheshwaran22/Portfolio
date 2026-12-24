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
      className={`group relative rounded-2xl sm:rounded-3xl bg-[#0c0e16] border transition-colors duration-300 overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.35)] reveal-section ${isVisible ? 'is-visible' : ''
        } ${isFeatured
          ? 'border-[#e5c17d]/45 bg-gradient-to-b from-[#111422] via-[#0d0f18] to-[#0a0c13]'
          : 'border-white/[0.08] hover:border-[#e5c17d]/35'
        }`}
    >
      <div className="p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">

        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col justify-between text-left min-w-0 h-full">
          <div>
            {/* Number, Category & Featured Tag */}
            <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
              <span className="text-xl sm:text-2xl font-display font-extrabold text-[#e5c17d] leading-none">
                {project.number}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-700 shrink-0" />
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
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
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white leading-snug mb-2.5 break-words">
              {project.title}
            </h3>

            {/* Short Description */}
            <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed font-light mb-4">
              {project.description}
            </p>

            {/* Three Concise Technical Highlights */}
            <ul className="space-y-1.5 mb-5 text-xs sm:text-sm text-slate-300">
              {project.highlights.slice(0, 3).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e5c17d] mt-1.5 shrink-0" />
                  <span className="leading-relaxed break-words">{item}</span>
                </li>
              ))}
            </ul>

            {/* Technology Tags */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#131520] border border-white/[0.08] text-slate-200 break-words"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/[0.06]">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="group/btn h-10 px-5 rounded-full text-xs sm:text-sm font-semibold tracking-wide text-[#0a0a0c] bg-gradient-to-r from-[#f7dfb0] via-[#e5c17d] to-[#cfa054] hover:brightness-105 transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 shrink-0"
            >
              <span>Project Details</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-5 rounded-full text-xs sm:text-sm font-medium tracking-wide text-slate-200 bg-[#12141e] hover:bg-[#181b28] border border-white/10 hover:border-[#e5c17d]/35 transition-colors flex items-center justify-center gap-2 shrink-0 no-underline"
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
                className="group/live h-10 px-5 rounded-full text-xs sm:text-sm font-semibold tracking-wide text-[#04140d] bg-gradient-to-r from-emerald-300 via-emerald-400 to-emerald-500 hover:brightness-110 border border-emerald-200/60 shadow-[0_0_16px_rgba(52,211,153,0.28)] hover:shadow-[0_0_22px_rgba(52,211,153,0.45)] transition-all active:scale-95 flex items-center justify-center gap-2 shrink-0 no-underline"
              >
                <span className="w-2 h-2 rounded-full bg-[#04140d]/80 shrink-0" />
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
              </a>
            )}
          </div>
        </div>

        {/* Right Visual Column — Consistent Dimensions */}
        <div className="lg:col-span-5 flex items-center justify-center min-w-0 w-full">
          <div className="w-full h-[240px] sm:h-[270px] lg:h-[290px] flex">
            <ProjectVisual type={project.visualType} featured={isFeatured} />
          </div>
        </div>

      </div>
    </article>
  );
};

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  return (
    <section className="py-16 sm:py-20 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading
          title="Selected Projects"
          subtitle="A curated collection of software engineering and AI projects showcasing practical problem-solving, intelligent systems, and application development."
        />

        <div className="space-y-6 md:space-y-8">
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
