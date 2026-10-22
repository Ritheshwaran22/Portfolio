import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO, PROFILE_IMAGE } from '../data/portfolioData';

interface HeroProps {
  onNotify: (msg: string) => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100dvh-4.5rem)] pt-28 sm:pt-32 md:pt-36 pb-14 sm:pb-16 md:pb-20 flex items-center justify-center overflow-hidden bg-subtle-grid"
    >
      {/* Restrained background ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] sm:w-[900px] h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(229,193,125,0.07)_0%,transparent_70%)] pointer-events-none blur-3xl" />

      <div className="relative max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {PROFILE_IMAGE ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-center sm:text-left">
            {/* Left Column: Hero Content */}
            <div className="lg:col-span-7 flex flex-col items-center sm:items-start z-10">
              {/* Eyebrow & Status */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2.5 mb-4 sm:mb-5">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12141c] border border-[#e5c17d]/30 text-[11px] font-mono uppercase tracking-wider text-[#e5c17d]"
                >
                  <span>{PERSONAL_INFO.eyebrow}</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.08 }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10121a] border border-white/10 text-xs font-mono text-slate-300"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                  </span>
                  <span>{PERSONAL_INFO.status}</span>
                </motion.div>
              </div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-display font-extrabold tracking-tight text-white leading-[1.14] max-w-2xl"
              >
                <span className="gold-gradient-text">{PERSONAL_INFO.headline}</span>
              </motion.h1>

              {/* Subheading */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-2.5 sm:mt-3 text-base sm:text-lg md:text-xl font-display font-semibold text-slate-200 tracking-tight"
              >
                {PERSONAL_INFO.subheading}
              </motion.p>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.26 }}
                className="mt-3.5 sm:mt-4 text-sm sm:text-base text-slate-300/90 leading-relaxed font-light max-w-xl"
              >
                {PERSONAL_INFO.heroDescription}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.32 }}
                className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto"
              >
                <button
                  onClick={() => scrollTo('projects')}
                  className="group h-11 sm:h-12 px-7 rounded-full text-sm font-semibold tracking-wide text-[#0a0a0c] bg-gradient-to-r from-[#f7dfb0] via-[#e5c17d] to-[#cfa054] hover:shadow-[0_0_24px_rgba(229,193,125,0.4)] transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <span>View Projects</span>
                  <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                </button>

                <button
                  onClick={() => scrollTo('contact')}
                  className="group h-11 sm:h-12 px-7 rounded-full text-sm font-medium tracking-wide text-white bg-[#10121a] hover:bg-[#151822] border border-[#e5c17d]/30 hover:border-[#e5c17d] transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.4)] shrink-0"
                >
                  <span>Contact Me</span>
                  <ArrowUpRight className="w-4 h-4 text-[#e5c17d] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </motion.div>
            </div>

            {/* Right Column: Profile Image */}
            <div className="lg:col-span-5 flex items-center justify-center relative mt-8 lg:mt-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative w-full max-w-[340px] aspect-[4/5] rounded-[28px] p-2 bg-gradient-to-b from-[#e5c17d]/20 via-white/[0.05] to-transparent shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
              >
                <div className="relative w-full h-full rounded-[22px] bg-[#0c0d14] border border-white/[0.08] overflow-hidden">
                  <img
                    src={PROFILE_IMAGE}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d14] via-transparent to-transparent opacity-40 pointer-events-none" />
                </div>
              </motion.div>
            </div>
          </div>
        ) : (
          /* Centered Professional Layout when PROFILE_IMAGE is empty */
          <div className="w-full max-w-[1140px] mx-auto flex flex-col items-center text-center z-10">
            {/* 1. Eyebrow & Status Row */}
            <div className="flex flex-col items-center gap-2 sm:gap-2.5 mb-4 sm:mb-5">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#12141c] border border-[#e5c17d]/30 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#e5c17d]"
              >
                <span>{PERSONAL_INFO.eyebrow}</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 }}
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#10121a] border border-white/10 text-xs font-mono text-slate-300"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                </span>
                <span>{PERSONAL_INFO.status}</span>
              </motion.div>
            </div>

            {/* 2. Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="text-[clamp(1.85rem,4.2vw,3.35rem)] font-display font-extrabold tracking-tight text-white leading-[1.14] w-full max-w-[1140px] mx-auto"
            >
              <span className="gold-gradient-text">{PERSONAL_INFO.headline}</span>
            </motion.h1>

            {/* 3. Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-2.5 sm:mt-3 text-base sm:text-lg md:text-xl font-display font-medium text-slate-300 tracking-tight"
            >
              {PERSONAL_INFO.subheading}
            </motion.p>

            {/* 4. Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-3.5 sm:mt-4 text-sm sm:text-base md:text-lg text-slate-300/90 leading-relaxed font-light max-w-[700px] mx-auto"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            {/* 5. Clean Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto"
            >
              <button
                onClick={() => scrollTo('projects')}
                className="group h-11 sm:h-12 px-7 sm:px-8 rounded-full text-sm font-semibold tracking-wide text-[#0a0a0c] bg-gradient-to-r from-[#f7dfb0] via-[#e5c17d] to-[#cfa054] hover:shadow-[0_0_24px_rgba(229,193,125,0.4)] transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer shrink-0 w-full sm:w-auto"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="group h-11 sm:h-12 px-7 sm:px-8 rounded-full text-sm font-medium tracking-wide text-white bg-[#10121a] hover:bg-[#151822] border border-[#e5c17d]/30 hover:border-[#e5c17d] transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.4)] shrink-0 w-full sm:w-auto"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="w-4 h-4 text-[#e5c17d] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};
