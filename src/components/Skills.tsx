import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  BrainCircuit,
  Sparkles,
  Server,
  Eye,
  BarChart3,
  Database,
  Terminal
} from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...SKILL_CATEGORIES.map((c) => c.title)];

  const filteredCategories =
    selectedCategory === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.title === selectedCategory);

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
      case 'Eye':
        return <Eye className="w-5 h-5 text-[#e5c17d]" />;
      case 'BarChart3':
        return <BarChart3 className="w-5 h-5 text-[#e5c17d]" />;
      case 'Database':
        return <Database className="w-5 h-5 text-[#e5c17d]" />;
      case 'Terminal':
        return <Terminal className="w-5 h-5 text-[#e5c17d]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#e5c17d]" />;
    }
  };

  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Skills & Technologies"
          subtitle="Technologies I use to build AI applications, machine learning systems, and practical software solutions."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10" role="toolbar" aria-label="Skill category filter">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5c17d] ${
                  isSelected
                    ? 'bg-[#e5c17d] text-[#0a0b0f] font-semibold shadow-[0_0_15px_rgba(229,193,125,0.25)]'
                    : 'bg-[#10121a] text-slate-300 hover:text-white border border-white/[0.08] hover:border-[#e5c17d]/30'
                }`}
                aria-pressed={isSelected}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Clean, Uniform Grid without Artificial Counters */}
        <div
          className={`grid gap-5 ${
            selectedCategory === 'All'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              : 'grid-cols-1 sm:grid-cols-2 max-w-2xl'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat, idx) => (
              <motion.div
                key={cat.title}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                className="p-5 sm:p-6 rounded-2xl bg-[#0d0f17] border border-white/[0.08] hover:border-[#e5c17d]/30 hover:bg-[#10121b] transition-all duration-300 flex flex-col justify-between group shadow-[0_4px_20px_rgba(0,0,0,0.25)]"
                data-category={cat.title}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#151824] border border-white/[0.08] group-hover:border-[#e5c17d]/30 flex items-center justify-center transition-colors shrink-0">
                      {getCategoryIcon(cat.iconName)}
                    </div>
                    <h3 className="text-base font-bold text-white group-hover:text-[#f3d498] transition-colors leading-snug">
                      {cat.title}
                    </h3>
                  </div>
                </div>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.06]">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#141724] border border-white/[0.06] text-slate-300 group-hover:border-[#e5c17d]/20 hover:text-white hover:border-[#e5c17d]/40 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
