import React from 'react';
import { GraduationCap, Code2, BrainCircuit } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { JOURNEY, type JourneyItem } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export const Journey: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  const getIcon = (type: JourneyItem['type']) => {
    switch (type) {
      case 'education':
        return <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-[#e5c17d]" />;
      case 'tech':
        return <Code2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#e5c17d]" />;
      case 'ai':
        return <BrainCircuit className="w-4 h-4 sm:w-5 sm:h-5 text-[#e5c17d]" />;
    }
  };

  return (
    <section className="py-16 sm:py-20 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading
          title="My Journey"
          subtitle="My academic background and progression through AI engineering and software development."
        />

        {/* Centered Timeline Structure */}
        <div
          ref={ref}
          className={`relative max-w-5xl mx-auto reveal-section ${
            isVisible ? 'is-visible' : ''
          }`}
        >

          {/* Vertical Central Line */}
          <div className="absolute left-5 sm:left-6 md:left-1/2 top-5 bottom-5 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#e5c17d]/45 via-white/10 to-[#e5c17d]/20" />

          {/* Chronological Milestones */}
          <div className="space-y-8 sm:space-y-10">
            {JOURNEY.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''
                    }`}
                >

                  {/* Timeline Marker Node */}
                  <div className="absolute left-5 sm:left-6 md:left-1/2 top-5 -translate-x-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0d0f17] border border-[#e5c17d]/70 ring-4 ring-[#060709] flex items-center justify-center z-10">
                    {getIcon(item.type)}
                  </div>

                  {/* Spacer for alternating desktop column */}
                  <div className="hidden md:block w-1/2" />

                  {/* Milestone Card */}
                  <div
                    className={`pl-14 sm:pl-16 md:pl-0 w-full md:w-1/2 min-w-0 ${
                      isEven ? 'md:pr-10 lg:pr-12' : 'md:pl-10 lg:pl-12'
                    }`}
                  >
                    <article className="p-5 sm:p-6 rounded-2xl bg-[#0d0f17] border border-white/[0.08] hover:border-[#e5c17d]/35 transition-colors duration-300">

                      {/* Badge */}
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151824] border border-[#e5c17d]/20 text-[11px] font-mono text-[#e5c17d] mb-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#e5c17d]" />
                        {item.badge}
                      </div>

                      {/* Title */}
                      <h3 className="text-lg sm:text-xl font-bold text-white leading-snug mb-1.5 break-words">
                        {item.title}
                      </h3>

                      {/* Subtitle */}
                      <div className="text-xs sm:text-sm font-mono text-[#e5c17d] font-medium mb-2.5 break-words">
                        {item.subtitle}
                      </div>

                      {/* Factual Details */}
                      <p className="text-sm text-slate-300 leading-relaxed font-light">
                        {item.details}
                      </p>

                    </article>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
