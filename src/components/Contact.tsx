import React from 'react';
import { Mail, ArrowUpRight, Download } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { handleResumeDownload } from '../utils/resume';

interface ContactProps {
  onNotify: (msg: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onNotify }) => {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section className="py-16 sm:py-20 md:py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[280px] bg-[radial-gradient(ellipse_at_bottom,rgba(229,193,125,0.06)_0%,transparent_72%)] pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeading
          title="Let's Connect"
          subtitle="Open to AI/ML engineering and LLM application development opportunities."
          alignment="center"
          className="mb-4"
        />

        <p className="text-xs sm:text-sm font-mono text-[#e5c17d] mb-8 break-all">
          {SOCIAL_LINKS.email}
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 max-w-[260px] sm:max-w-none mx-auto">
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="h-11 px-6 rounded-full text-sm font-semibold tracking-wide text-[#0a0a0c] bg-gradient-to-r from-[#f7dfb0] via-[#e5c17d] to-[#cfa054] hover:brightness-105 transition-all active:scale-95 flex items-center justify-center gap-2 no-underline shrink-0"
          >
            <Mail className="w-4 h-4" />
            <span>Email Me</span>
          </a>

          <button
            type="button"
            onClick={() => handleResumeDownload(onNotify)}
            className="h-11 px-6 rounded-full text-sm font-medium tracking-wide text-white bg-[#11131c] hover:bg-[#161a26] border border-[#e5c17d]/30 hover:border-[#e5c17d] transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <Download className="w-4 h-4 text-[#e5c17d]" />
            <span>Download Resume</span>
          </button>

          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group h-11 px-6 rounded-full text-sm font-medium tracking-wide text-white bg-[#11131c] hover:bg-[#161a26] border border-white/10 hover:border-[#e5c17d]/40 transition-all active:scale-95 flex items-center justify-center gap-2 shrink-0 no-underline"
          >
            <LinkedinIcon className="w-4 h-4 text-[#e5c17d]" />
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" />
          </a>

          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group h-11 px-6 rounded-full text-sm font-medium tracking-wide text-white bg-[#11131c] hover:bg-[#161a26] border border-white/10 hover:border-[#e5c17d]/40 transition-all active:scale-95 flex items-center justify-center gap-2 shrink-0 no-underline"
          >
            <GithubIcon className="w-4 h-4 text-[#e5c17d]" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" />
          </a>
        </div>
      </div>
    </section>
  );
};
