import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Target, BrainCircuit } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const getCardIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-[#e5c17d]" />;
      case 'BrainCircuit':
        return <BrainCircuit className="w-5 h-5 text-[#e5c17d]" />;
      case 'Target':
        return <Target className="w-5 h-5 text-[#e5c17d]" />;
      default:
        return <BrainCircuit className="w-5 h-5 text-[#e5c17d]" />;
    }
  };

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title={PERSONAL_INFO.aboutHeading}
          subtitle="Focused on AI engineering, application development, and practical problem-solving."
        />

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Main Narrative Paragraph */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="p-6 sm:p-8 md:p-9 rounded-2xl bg-[#0d0f17] border border-white/[0.08] relative overflow-hidden group hover:border-[#e5c17d]/30 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
              <div className="font-mono text-xs uppercase tracking-widest text-[#e5c17d] mb-4 flex items-center gap-2">
                <span className="w-2 h-0.5 bg-[#e5c17d]" />
                Profile & Direction
              </div>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-light">
                {PERSONAL_INFO.aboutDescription}
              </p>

              <div className="mt-8 pt-6 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Specialization</span>
                <span className="text-[#e5c17d]">LLM Application Development</span>
              </div>
            </div>
          </motion.div>

          {/* Three Compact Information Cards: Education, Focus, Approach */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {PERSONAL_INFO.infoCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group p-5 sm:p-6 rounded-2xl bg-[#0d0f17] border border-white/[0.07] hover:border-[#e5c17d]/30 hover:bg-[#10121b] transition-all duration-300 relative overflow-hidden"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#151824] border border-[#e5c17d]/20 flex items-center justify-center shrink-0 group-hover:border-[#e5c17d]/40 transition-colors">
                    {getCardIcon(card.icon)}
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-mono text-[#e5c17d] uppercase tracking-wider mb-1">
                      {card.title}
                    </div>
                    <h3 className="text-base font-semibold text-white group-hover:text-[#f3d498] transition-colors">
                      {card.primary}
                    </h3>
                    {card.secondary && (
                      <p className="text-sm text-slate-400 mt-0.5">
                        {card.secondary}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
