import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Target, Sparkles, Compass } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const getCardIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-[#e5c17d]" />;
      case 'Target':
        return <Target className="w-5 h-5 text-[#e5c17d]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#e5c17d]" />;
      default:
        return <Compass className="w-5 h-5 text-[#e5c17d]" />;
    }
  };

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="ABOUT ME"
          subtitle="Combining computational intelligence with robust full-stack engineering."
        />

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Main Narrative Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-[#0d0f17] border border-white/[0.08] relative overflow-hidden group hover:border-[#e5c17d]/30 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle,rgba(229,193,125,0.08)_0%,transparent_70%)] pointer-events-none" />
              
              <div className="font-mono text-xs uppercase tracking-widest text-[#e5c17d] mb-4 flex items-center gap-2">
                <span className="w-2 h-0.5 bg-[#e5c17d]" />
                Profile Narrative
              </div>

              <p className="text-slate-200 text-lg leading-relaxed mb-5 font-normal">
                {PERSONAL_INFO.aboutSummary[0]}
              </p>

              <p className="text-slate-400 text-base leading-relaxed">
                {PERSONAL_INFO.aboutSummary[1]}
              </p>

              <div className="mt-8 pt-6 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Specialization</span>
                <span className="text-[#e5c17d]">AI + Web Architecture</span>
              </div>
            </div>
          </motion.div>

          {/* Key Information Cards */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {PERSONAL_INFO.infoCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-[#0d0f17] border border-white/[0.07] hover:border-[#e5c17d]/35 hover:bg-[#11131c] transition-all duration-300 relative overflow-hidden"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#171a26] border border-[#e5c17d]/20 flex items-center justify-center shrink-0 group-hover:border-[#e5c17d]/50 group-hover:scale-105 transition-all">
                    {getCardIcon(card.icon)}
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-mono text-[#e5c17d] uppercase tracking-wider mb-1">
                      {card.title}
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-[#f3d498] transition-colors">
                      {card.primary}
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      {card.secondary}
                    </p>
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
