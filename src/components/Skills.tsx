import React, { useMemo, useState } from 'react';
import {
  Code2,
  BrainCircuit,
  Sparkles,
  Server,
  Database,
  Terminal
} from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const CATEGORIES = ['All', ...SKILL_CATEGORIES.map((c) => c.title)];

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  const filteredCategories = useMemo(
    () =>
      selectedCategory === 'All'
        ? SKILL_CATEGORIES
        : SKILL_CATEGORIES.filter((c) => c.title === selectedCategory),
    [selectedCategory]
  );

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'BrainCircuit':
        return <BrainCircuit className="w-5 h-5 text-[#e5c17d]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#e5c17d]" />;
      case 'Code2':
        return <Code2 className="w-5 h-5 text-[#e5c17d]" />;
      case 'Server':
        return <Server className="w-5 h-5 text-[#e5c17d]" />;
      case 'Database':
        return <Database className="w-5 h-5 text-[#e5c17d]" />;
      case 'Terminal':
        return <Terminal className="w-5 h-5 text-[#e5c17d]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#e5c17d]" />;
    }
  };

  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading
          title="Technical Skills"
          subtitle="Technologies and concepts used across my coursework and selected AI, ML, and backend projects."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8" role="toolbar" aria-label="Skill category filter">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5c17d] ${
                  isSelected
                    ? 'bg-[#e5c17d] text-[#0a0b0f] font-semibold'
                    : 'bg-[#10121a] text-slate-300 hover:text-white border border-white/[0.08] hover:border-[#e5c17d]/30'
                }`}
                aria-pressed={isSelected}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Clean 6-category grid (3 columns on desktop) */}
        <div
          ref={ref}
          className={`grid gap-4 sm:gap-5 reveal-section ${isVisible ? 'is-visible' : ''} ${
            selectedCategory === 'All'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 max-w-xl'
          }`}
        >
          {filteredCategories.map((cat) => (
            <div
              key={cat.title}
              className="p-5 sm:p-6 rounded-2xl bg-[#0d0f17] border border-white/[0.08] hover:border-[#e5c17d]/30 hover:bg-[#10121b] transition-colors duration-300 flex flex-col justify-between"
              data-category={cat.title}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-[#151824] border border-white/[0.08] flex items-center justify-center shrink-0">
                  {getCategoryIcon(cat.iconName)}
                </div>
                <h3 className="text-base font-bold text-white leading-snug">
                  {cat.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.06]">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#141724] border border-white/[0.06] text-slate-300 hover:text-white hover:border-[#e5c17d]/30 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
