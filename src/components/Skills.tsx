import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, BrainCircuit, Server, Layout, Database, Sparkles } from 'lucide-react';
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
      case 'Code2':
        return <Code2 className="w-5 h-5 text-[#e5c17d]" />;
      case 'BrainCircuit':
        return <BrainCircuit className="w-5 h-5 text-[#e5c17d]" />;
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
          subtitle="Core engineering proficiencies spanning AI engineering, modern frontend interfaces, and scalable backend platforms."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#e5c17d] text-[#0a0b0f] font-semibold shadow-[0_0_15px_rgba(229,193,125,0.3)]'
                    : 'bg-[#10121a] text-slate-300 hover:text-white border border-white/[0.08] hover:border-[#e5c17d]/30'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Sophisticated Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="p-6 sm:p-7 rounded-2xl bg-[#0d0f17] border border-white/[0.08] hover:border-[#e5c17d]/35 hover:bg-[#10131e] transition-all duration-300 flex flex-col justify-between group shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#151824] border border-[#e5c17d]/20 flex items-center justify-center group-hover:border-[#e5c17d]/50 transition-colors">
                      {getCategoryIcon(cat.iconName)}
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#f3d498] transition-colors">
                      {cat.title}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">
                    {cat.skills.length} techs
                  </span>
                </div>

                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-[#141724] border border-white/[0.06] text-xs font-mono text-slate-200 group-hover:border-[#e5c17d]/25 transition-colors hover:text-[#e5c17d] hover:bg-[#1a1e2e]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
