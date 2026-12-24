import React from 'react';
import {
  Code2,
  BrainCircuit,
  Sparkles,
  Server,
  Database,
  Terminal,
  ShieldCheck,
  Layout,
  Lock
} from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export const Skills: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'BrainCircuit':
        return <BrainCircuit className="w-4 h-4 text-[#e5c17d]" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-[#e5c17d]" />;
      case 'Code2':
        return <Code2 className="w-4 h-4 text-[#e5c17d]" />;
      case 'Server':
        return <Server className="w-4 h-4 text-[#e5c17d]" />;
      case 'Database':
        return <Database className="w-4 h-4 text-[#e5c17d]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-4 h-4 text-[#e5c17d]" />;
      case 'Layout':
        return <Layout className="w-4 h-4 text-[#e5c17d]" />;
      case 'Lock':
        return <Lock className="w-4 h-4 text-[#e5c17d]" />;
      case 'Terminal':
        return <Terminal className="w-4 h-4 text-[#e5c17d]" />;
      default:
        return <Sparkles className="w-4 h-4 text-[#e5c17d]" />;
    }
  };

  return (
    <section className="py-16 sm:py-20 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading
          title="Technical Skills"
          subtitle="Complete technical stack combining core foundations with technologies verified across my five selected AI, ML, and backend projects."
        />

        {/* Responsive Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch reveal-section ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {SKILL_CATEGORIES.map((cat) => (
            <article
              key={cat.title}
              data-category={cat.title}
              className="h-full min-w-0 p-5 sm:p-6 rounded-2xl bg-[#0d0f17] border border-white/[0.08] hover:border-[#e5c17d]/30 hover:bg-[#10121b] transition-colors duration-300 flex flex-col"
            >
              {/* Consistent Heading Row */}
              <div className="flex items-center gap-3 pb-4 border-b border-white/[0.06] min-h-[56px]">
                <div className="w-9 h-9 rounded-xl bg-[#151824] border border-white/[0.08] flex items-center justify-center shrink-0">
                  {getCategoryIcon(cat.iconName)}
                </div>
                <h3 className="text-[15px] sm:text-base font-semibold text-white leading-snug break-words">
                  {cat.title}
                </h3>
              </div>

              {/* Cleanly Aligned Skill Tags */}
              <div className="flex flex-wrap content-start gap-2 pt-4">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-mono leading-snug bg-[#141724] border border-white/[0.07] text-slate-200 hover:text-white hover:border-[#e5c17d]/35 transition-colors break-words max-w-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
