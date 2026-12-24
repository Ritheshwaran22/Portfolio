import React from 'react';
import {
  Layers,
  Server,
  Database,
  GitBranch,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { ENGINEERING_HIGHLIGHTS, PROJECTS, type ProjectItem } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface EngineeringHighlightsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const EngineeringHighlights: React.FC<EngineeringHighlightsProps> = ({
  onSelectProject
}) => {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers':
        return <Layers className="w-5 h-5 text-[#e5c17d]" />;
      case 'Server':
        return <Server className="w-5 h-5 text-[#e5c17d]" />;
      case 'Database':
        return <Database className="w-5 h-5 text-[#e5c17d]" />;
      case 'GitBranch':
        return <GitBranch className="w-5 h-5 text-[#e5c17d]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#e5c17d]" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5 text-[#e5c17d]" />;
      default:
        return <Layers className="w-5 h-5 text-[#e5c17d]" />;
    }
  };

  const handleOpenProject = (projectId: string) => {
    const target = PROJECTS.find((p) => p.id === projectId);
    if (target) {
      onSelectProject(target);
    }
  };

  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Engineering Highlights"
          subtitle="Core software and AI engineering capabilities backed by implementation details and tests across the portfolio."
        />

        <div
          ref={ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 reveal-section ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {ENGINEERING_HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="p-5 sm:p-6 rounded-2xl bg-[#0d0f17] border border-white/[0.08] hover:border-[#e5c17d]/30 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-[#151824] border border-white/[0.08] flex items-center justify-center mb-4">
                  {getIcon(item.iconName)}
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-light mb-3">
                  {item.summary}
                </p>
                <p className="text-xs font-mono text-slate-400 leading-relaxed">
                  {item.evidence}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => handleOpenProject(item.projectId)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#e5c17d] hover:underline cursor-pointer"
                >
                  <span>See in {item.projectLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
