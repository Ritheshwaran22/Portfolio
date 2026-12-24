import { useEffect } from 'react';
import {
  X,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Layers,
  FlaskConical
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { GithubIcon } from './ui/SocialIcons';
import { ProjectVisual } from './ui/ProjectVisual';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface ProjectDetailModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm overflow-y-auto"
    >
      <div className="relative w-full max-w-4xl rounded-3xl bg-[#0e1018] border border-[#e5c17d]/35 p-5 sm:p-8 shadow-2xl my-6 max-h-[90dvh] flex flex-col">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer z-10"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="overflow-y-auto overscroll-contain pr-1 space-y-6">
          {/* Header */}
          <div className="pr-10">
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="text-xl sm:text-2xl font-display font-bold text-[#e5c17d]">
                {project.number}
              </span>
              <span className="w-1 h-1 rounded-full bg-slate-600" />
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                {project.category}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white leading-tight">
              {project.title}
            </h3>
          </div>

          {/* Overview */}
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            {project.detailedInfo.overview}
          </p>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#121520] border border-white/[0.07]">
              <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300 mb-1.5">
                Problem Statement
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.detailedInfo.problemStatement}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#121520] border border-[#e5c17d]/20">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#e5c17d] mb-1.5">
                Solution
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.detailedInfo.solution}
              </p>
            </div>
          </div>

          {/* Interactive Architecture Diagram */}
          <ArchitectureDiagram nodes={project.architecture} />

          {/* How It Works */}
          <div>
            <h4 className="text-xs font-mono text-[#e5c17d] uppercase tracking-wider mb-3 flex items-center gap-1.5 font-semibold">
              <Layers className="w-4 h-4" />
              How the Application Works
            </h4>
            <ol className="space-y-2 text-xs sm:text-sm text-slate-300">
              {project.detailedInfo.howItWorks.map((step, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-[11px] font-mono text-[#e5c17d] bg-[#e5c17d]/10 border border-[#e5c17d]/25 rounded px-1.5 py-0.5 shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Visual Preview + Technical Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h4 className="text-xs font-mono text-[#e5c17d] uppercase tracking-wider mb-2.5 flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  Key Implementation Details
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  {project.detailedInfo.implementationDetails.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e5c17d] mt-2 shrink-0" />
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5 font-semibold">
                  <FlaskConical className="w-4 h-4" />
                  Testing &amp; Verification
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  {project.detailedInfo.testingAndVerification.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                Application Preview
              </div>
              <div className="flex-1 min-h-[240px] flex">
                <ProjectVisual type={project.visualType} />
              </div>
            </div>
          </div>

          {/* Scope Notes */}
          {project.detailedInfo.scopeNotes && project.detailedInfo.scopeNotes.length > 0 && (
            <div className="p-3.5 rounded-xl bg-[#141622] border border-amber-500/20 text-xs text-slate-300 space-y-1.5">
              <div className="text-amber-300 font-semibold flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                Scope &amp; Verification Notes
              </div>
              {project.detailedInfo.scopeNotes.map((note, idx) => (
                <p key={idx} className="text-slate-400 text-xs leading-relaxed">
                  {note}
                </p>
              ))}
            </div>
          )}

          {/* Technologies */}
          <div>
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md bg-[#161824] border border-white/10 text-xs font-mono text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-[#e5c17d] hover:underline"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-emerald-300 hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-full text-xs font-semibold bg-[#e5c17d] text-[#0a0a0c] hover:brightness-105 transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
