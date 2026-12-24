import React from 'react';
import { ArrowDown, Download } from 'lucide-react';
import { GithubIcon } from './ui/SocialIcons';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { handleResumeDownload } from '../utils/resume';

interface HeroProps {
  onNotify: (msg: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNotify }) => {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100dvh-4.5rem)] pt-28 sm:pt-32 md:pt-36 pb-14 sm:pb-16 md:pb-20 flex items-center justify-center overflow-hidden bg-subtle-grid"
    >
      {/* Subtle radial ambient glow (no expensive GPU blur pass) */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] sm:w-[900px] h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(229,193,125,0.08)_0%,rgba(229,193,125,0.02)_45%,transparent_72%)] pointer-events-none" />

      <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center z-10">
        {/* Eyebrow & Availability Badge */}
        <div className="flex flex-col sm:flex-row items-center gap-2.5 mb-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#12141c] border border-[#e5c17d]/30 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#e5c17d]">
            <span>{PERSONAL_INFO.eyebrow}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#10121a] border border-white/10 text-xs font-mono text-slate-300">
            <span className="inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            <span>{PERSONAL_INFO.status}</span>
          </div>
        </div>

        {/* Main Headline (renders immediately for fast LCP) */}
        <h1 className="text-[clamp(1.85rem,4.2vw,3.35rem)] font-display font-extrabold tracking-tight text-white leading-[1.14] w-full max-w-[1140px] mx-auto">
          <span className="gold-gradient-text">{PERSONAL_INFO.headline}</span>
        </h1>

        {/* Subheading */}
        <p className="mt-3 text-base sm:text-lg md:text-xl font-display font-medium text-slate-200 tracking-tight">
          {PERSONAL_INFO.subheading}
        </p>

        {/* Concise Introduction */}
        <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-300/90 leading-relaxed font-light max-w-[680px] mx-auto">
          {PERSONAL_INFO.heroDescription}
        </p>

        {/* Visually Consistent Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto max-w-xs sm:max-w-none">
          <button
            type="button"
            onClick={scrollToProjects}
            className="group h-11 px-6 rounded-full text-sm font-semibold tracking-wide text-[#0a0a0c] bg-gradient-to-r from-[#f7dfb0] via-[#e5c17d] to-[#cfa054] hover:brightness-105 transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <span>Explore Projects</span>
            <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={() => handleResumeDownload(onNotify)}
            className="h-11 px-6 rounded-full text-sm font-medium tracking-wide text-white bg-[#10121a] hover:bg-[#151822] border border-[#e5c17d]/30 hover:border-[#e5c17d] transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <Download className="w-4 h-4 text-[#e5c17d]" />
            <span>Download Resume</span>
          </button>

          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-6 rounded-full text-sm font-medium tracking-wide text-white bg-[#10121a] hover:bg-[#151822] border border-white/10 hover:border-[#e5c17d]/40 transition-all active:scale-95 flex items-center justify-center gap-2 shrink-0 no-underline"
          >
            <GithubIcon className="w-4 h-4 text-[#e5c17d]" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};
