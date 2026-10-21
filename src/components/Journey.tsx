import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code2, BrainCircuit } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { JOURNEY, type JourneyItem } from '../data/portfolioData';

export const Journey: React.FC = () => {
  const getIcon = (type: JourneyItem['type']) => {
    switch (type) {
      case 'education':
        return <GraduationCap className="w-5 h-5 text-[#e5c17d]" />;
      case 'tech':
        return <Code2 className="w-5 h-5 text-[#e5c17d]" />;
      case 'ai':
        return <BrainCircuit className="w-5 h-5 text-[#e5c17d]" />;
    }
  };

  return (
    <section id="journey" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="My Journey"
          subtitle="My academic background and progression through AI engineering and software development."
        />

        {/* Timeline Structure */}
        <div className="relative max-w-4xl mx-auto mt-12">
          
          {/* Vertical Central Line */}
          <div className="absolute left-5 sm:left-6 md:left-1/2 top-4 bottom-4 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#e5c17d]/40 via-white/10 to-[#e5c17d]/20" />

          {/* 3 Compact Milestones */}
          <div className="space-y-10 sm:space-y-12">
            {JOURNEY.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Timeline Center Node Icon */}
                  <div className="absolute left-5 sm:left-6 md:left-1/2 -translate-x-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0d0f17] border-2 border-[#e5c17d] flex items-center justify-center z-10 shadow-[0_0_20px_rgba(229,193,125,0.3)]">
                    {getIcon(item.type)}
                  </div>

                  {/* Spacer for other column on desktop */}
                  <div className="hidden md:block w-1/2" />

                  {/* Milestone Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`pl-12 sm:pl-16 md:pl-0 w-full md:w-1/2 ${
                      isEven ? 'md:pr-12' : 'md:pl-12'
                    }`}
                  >
                    <div className="p-5 sm:p-7 rounded-2xl bg-[#0d0f17] border border-white/[0.08] hover:border-[#e5c17d]/35 transition-all group shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
                      
                      {/* Badge */}
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151824] border border-[#e5c17d]/20 text-[11px] font-mono text-[#e5c17d] mb-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#e5c17d]" />
                        {item.badge}
                      </div>

                      {/* Title */}
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#f3d498] transition-colors mb-1.5">
                        {item.title}
                      </h3>

                      {/* Subtitle */}
                      <div className="text-xs sm:text-sm font-mono text-[#e5c17d] font-medium mb-3">
                        {item.subtitle}
                      </div>

                      {/* Factual Details */}
                      <p className="text-sm text-slate-300/90 leading-relaxed font-light">
                        {item.details}
                      </p>

                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
