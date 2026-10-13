import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, BrainCircuit, Server, Layout, Database, Sparkles } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'AI / ML', 'Programming', 'Backend', 'Frontend', 'Database'];

  const filteredCategories =
    selectedCategory === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.title === selectedCategory);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'BrainCircuit':
        return <BrainCircuit className="w-5 h-5 text-[#e5c17d]" />;
      case 'Code2':
        return <Code2 className="w-5 h-5 text-[#e5c17d]" />;
      case 'Server':
        return <Server className="w-5 h-5 text-[#e5c17d]" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-[#e5c17d]" />;
      case 'Database':
        return <Database className="w-5 h-5 text-[#e5c17d]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#e5c17d]" />;
    }
  };

  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="SKILLS & TECHNOLOGIES"
          subtitle="Applied capabilities prioritizing machine learning and AI applications, supported by full-stack engineering."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#e5c17d] text-[#0a0b0f] font-semibold shadow-[0_0_15px_rgba(229,193,125,0.3)]'
                    : 'bg-[#10121a] text-slate-300 hover:text-white border border-white/[0.08] hover:border-[#e5c17d]/30'
                }`}
                aria-pressed={isSelected}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Verified Skills Grid with Smooth Transitions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat, idx) => {
              const isAi = cat.title === 'AI / ML';
              return (
                <motion.div
                  key={cat.title}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className={`p-6 sm:p-7 rounded-2xl bg-[#0d0f17] border transition-all duration-300 flex flex-col justify-between group shadow-[0_4px_20px_rgba(0,0,0,0.3)] ${
                    isAi
                      ? 'border-[#e5c17d]/50 bg-gradient-to-b from-[#141724] to-[#0d0f17] shadow-[0_4px_30px_rgba(229,193,125,0.12)] md:col-span-2 lg:col-span-1'
                      : 'border-white/[0.08] hover:border-[#e5c17d]/30 hover:bg-[#10131e]'
                  }`}
                  data-category={cat.title}
                >
                  <div>
                    {/* Category Header */}
                    <div className="flex items-center gap-3 mb-5">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isAi
                          ? 'bg-[#e5c17d]/15 border border-[#e5c17d]/40'
                          : 'bg-[#151824] border border-white/[0.08] group-hover:border-[#e5c17d]/30'
                      }`}>
                        {getCategoryIcon(cat.iconName)}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-[#f3d498] transition-colors">
                          {cat.title}
                        </h3>
                        {isAi && (
                          <span className="text-[10px] font-mono text-[#e5c17d] uppercase tracking-wider font-semibold">
                            Primary Focus
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Skill Tags */}
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.06]">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                          isAi
                            ? 'bg-[#191d2c] border border-[#e5c17d]/30 text-white font-medium'
                            : 'bg-[#141724] border border-white/[0.06] text-slate-300 group-hover:border-[#e5c17d]/20 hover:text-white'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
