import React from 'react';
import { Download, Mail, ArrowUpRight, GraduationCap } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';
import {
  PERSONAL_INFO,
  PROJECTS,
  SOCIAL_LINKS,
  type ProjectItem
} from '../data/portfolioData';
import { handleResumeDownload } from '../utils/resume';
import { useReveal } from '../hooks/useReveal';

interface RecruiterQuickViewProps {
  onNotify: (msg: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const PRIMARY_SKILLS = [
  'Python',
  'FastAPI',
  'Django',
  'LangGraph',
  'Sentence Transformers',
  'Cross-Encoders',
  'LLM Evaluation',
  'Scikit-learn',
  'PostgreSQL',
  'Docker',
  'Git / GitHub'
];

export const RecruiterQuickView: React.FC<RecruiterQuickViewProps> = ({
  onNotify,
  onSelectProject
}) => {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Recruiter Quick View"
          subtitle="A concise summary for quick screening—education, core skills, five selected projects, and direct links."
        />

        <div
          ref={ref}
          className={`rounded-2xl sm:rounded-3xl bg-[#0c0e16] border border-[#e5c17d]/25 p-5 sm:p-8 reveal-section ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Column 1: Profile & Education */}
            <div className="lg:col-span-4 space-y-5">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#e5c17d] mb-1">
                  Role Focus
                </div>
                <h3 className="text-lg font-display font-bold text-white leading-snug">
                  {PERSONAL_INFO.headline}
                </h3>
                <p className="text-xs font-mono text-emerald-300 mt-1.5">
                  {PERSONAL_INFO.status}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.07]">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#e5c17d] mb-2 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5" />
                  Education
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  <li>
                    <span className="text-white font-medium">B.Tech — AI &amp; Data Science</span>
                    <span className="block text-xs text-slate-400">Peri Institute of Technology</span>
                  </li>
                  <li>
                    <span className="text-white font-medium">Diploma — Computer Science &amp; Engineering</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Column 2: Primary Skills & 5 Selected Projects */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#e5c17d] mb-2">
                  Primary Technical Skills
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PRIMARY_SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#141724] border border-white/[0.08] text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.07]">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#e5c17d] mb-2">
                  Five Selected Projects
                </div>
                <ol className="space-y-1.5">
                  {PROJECTS.map((project) => (
                    <li key={project.id}>
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="group inline-flex items-center gap-2 text-xs sm:text-sm text-slate-200 hover:text-[#e5c17d] transition-colors cursor-pointer text-left"
                      >
                        <span className="font-mono text-[11px] text-[#e5c17d]">{project.number}.</span>
                        <span>{project.shortTitle}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#e5c17d] shrink-0" />
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Column 3: Direct Links & Actions */}
            <div className="lg:col-span-3 flex flex-col justify-between gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/[0.07] lg:pl-6">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#e5c17d] mb-2">
                  Contact &amp; Links
                </div>
                <p className="text-xs font-mono text-slate-300 break-all mb-4">
                  {SOCIAL_LINKS.email}
                </p>

                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleResumeDownload(onNotify)}
                    className="h-10 px-4 rounded-full text-xs font-semibold text-[#0a0a0c] bg-gradient-to-r from-[#f7dfb0] via-[#e5c17d] to-[#cfa054] hover:brightness-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Resume</span>
                  </button>

                  <a
                    href={`mailto:${SOCIAL_LINKS.email}`}
                    className="h-10 px-4 rounded-full text-xs font-medium text-white bg-[#141724] hover:bg-[#1a1e2e] border border-white/10 transition-colors flex items-center justify-center gap-2 no-underline"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#e5c17d]" />
                    <span>Email</span>
                  </a>

                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-4 rounded-full text-xs font-medium text-white bg-[#141724] hover:bg-[#1a1e2e] border border-white/10 transition-colors flex items-center justify-center gap-2 no-underline"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5 text-[#e5c17d]" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-4 rounded-full text-xs font-medium text-white bg-[#141724] hover:bg-[#1a1e2e] border border-white/10 transition-colors flex items-center justify-center gap-2 no-underline"
                  >
                    <GithubIcon className="w-3.5 h-3.5 text-[#e5c17d]" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
