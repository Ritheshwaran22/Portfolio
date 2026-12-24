import React from 'react';
import { GraduationCap, Target, BrainCircuit } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export const About: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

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
    <section className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading
          title={PERSONAL_INFO.aboutHeading}
          subtitle="Background in AI & Data Science with a focus on practical LLM systems and reliable Python backends."
        />

        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start reveal-section ${isVisible ? 'is-visible' : ''
            }`}
        >
          {/* Main Narrative Card */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0d0f17] border border-white/[0.08] relative overflow-hidden hover:border-[#e5c17d]/30 transition-colors duration-300">
              <div className="font-mono text-xs uppercase tracking-widest text-[#e5c17d] mb-4 flex items-center gap-2">
                <span className="w-2 h-0.5 bg-[#e5c17d]" />
                Profile & Direction
              </div>

              <p className="text-slate-200 text-base leading-relaxed font-light mb-4">
                {PERSONAL_INFO.aboutDescription}
              </p>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-light">
                {PERSONAL_INFO.aboutSecondary}
              </p>

              <div className="mt-7 pt-5 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Primary Focus</span>
                <span className="text-[#e5c17d]">LLM Application Development</span>
              </div>
            </div>
          </div>

          {/* Compact Key Info Cards */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {PERSONAL_INFO.infoCards.map((card) => (
              <div
                key={card.title}
                className="group p-5 sm:p-6 rounded-2xl bg-[#0d0f17] border border-white/[0.07] hover:border-[#e5c17d]/30 hover:bg-[#10121b] transition-colors duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#151824] border border-[#e5c17d]/20 flex items-center justify-center shrink-0">
                    {getCardIcon(card.icon)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-mono text-[#e5c17d] uppercase tracking-wider mb-1">
                      {card.title}
                    </div>
                    <h3 className="text-base font-semibold text-white">
                      {card.primary}
                    </h3>
                    {card.secondary && (
                      <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                        {card.secondary}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
