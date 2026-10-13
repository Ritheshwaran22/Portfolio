import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, Terminal, Code2, Cpu, ArrowUpRight } from 'lucide-react';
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
      className="relative min-h-[100dvh] pt-24 pb-16 flex items-center justify-center overflow-hidden bg-subtle-grid"
    >
      {/* Ambient background lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(229,193,125,0.08)_0%,transparent_70%)] pointer-events-none blur-3xl" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-[radial-gradient(circle,rgba(184,141,68,0.05)_0%,transparent_70%)] pointer-events-none blur-2xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content & Typography */}
          <div className="lg:col-span-7 flex flex-col items-start z-10 text-left">
            
            {/* Status & Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#12141c] border border-[#e5c17d]/30 text-xs font-mono text-[#e5c17d] tracking-wide mb-6 shadow-[0_2px_12px_rgba(229,193,125,0.08)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e5c17d] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e5c17d]"></span>
              </span>
              <span>{PERSONAL_INFO.status}</span>
            </motion.div>

            {/* Sub-headline Titles */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-400 font-mono text-xs sm:text-sm tracking-wider uppercase mb-3"
            >
              <span className="text-[#e5c17d] font-semibold">AI & DATA SCIENCE STUDENT</span>
              <span className="text-slate-600">/</span>
              <span className="text-slate-300">FULL-STACK DEVELOPER</span>
            </motion.div>

            {/* Giant Architectural Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl font-display font-extrabold tracking-tight uppercase leading-[0.95] mb-6"
            >
              <span className="block text-white">RITHESWARAN</span>
              <span className="block gold-gradient-text">AI & DATA</span>
            </motion.h1>

            {/* Description Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="text-base sm:text-lg text-slate-300/90 max-w-xl leading-relaxed mb-8 font-light"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            {/* Dual CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38 }}
              className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              <button
                onClick={() => scrollTo('projects')}
                className="group relative px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide text-[#0a0a0c] bg-gradient-to-r from-[#f7dfb0] via-[#e5c17d] to-[#cfa054] hover:shadow-[0_0_28px_rgba(229,193,125,0.45)] transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="group px-7 py-3.5 rounded-full text-sm font-medium tracking-wide text-white bg-[#10121a] hover:bg-[#151822] border border-[#e5c17d]/30 hover:border-[#e5c17d] transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="w-4 h-4 text-[#e5c17d] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>

            {/* Quick Tech Highlights Badge Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 pt-6 border-t border-white/[0.08] flex items-center gap-6 text-xs text-slate-400 font-mono"
            >
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#e5c17d]" />
                <span>Python · Django</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-slate-700" />
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#e5c17d]" />
                <span>React · AI/ML</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visual Stage / Profile Container */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            
            {/* FUTURE PROFILE IMAGE
                Add profile image here later.
                When PROFILE_IMAGE is empty, this container displays an elegant
                geometric architectural visual with subtle 3D rotational depth.
                When PROFILE_IMAGE is set, the image automatically renders within
                the curved luxury arch frame.
            */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5] rounded-[36px] p-2 bg-gradient-to-b from-[#e5c17d]/25 via-white/[0.06] to-transparent shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
            >
              {/* Inner Frame */}
              <div className="relative w-full h-full rounded-[30px] bg-[#0c0d14] border border-white/[0.08] overflow-hidden flex flex-col items-center justify-center p-6 text-center">
                
                {/* Background Ambient Aura */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(229,193,125,0.12)_0%,transparent_75%)] pointer-events-none" />

                {PROFILE_IMAGE ? (
                  /* Profile Image Render Area (active only when PROFILE_IMAGE is set) */
                  <div className="relative w-full h-full overflow-hidden rounded-[24px]">
                    <img
                      src={PROFILE_IMAGE}
                      alt={PERSONAL_INFO.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d14] via-transparent to-transparent opacity-40 pointer-events-none" />
                  </div>
                ) : (
                  /* Abstract 3D Geometric Architectural Element (Active when image is empty) */
                  <div className="relative w-full h-full flex flex-col items-center justify-center">
                    
                    {/* Layered Orbital Concentric Rings */}
                    <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
                      
                      {/* Outer Ring */}
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 rounded-full border border-dashed border-[#e5c17d]/25"
                      />

                      {/* Middle Ring with Metallic Node Accents */}
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-6 rounded-full border border-[#e5c17d]/20 flex items-start justify-center"
                      >
                        <div className="w-2.5 h-2.5 rounded-full bg-[#e5c17d] shadow-[0_0_10px_#e5c17d] -translate-y-1" />
                      </motion.div>

                      {/* Inner Ring */}
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-14 rounded-full border border-white/10 flex items-end justify-center"
                      >
                        <div className="w-2 h-2 rounded-full bg-white/60 -translate-y-[-2px]" />
                      </motion.div>

                      {/* Center Core Glyph */}
                      <div className="relative z-10 w-24 h-24 rounded-2xl bg-gradient-to-br from-[#1c1f2e] to-[#0e1018] border border-[#e5c17d]/40 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(229,193,125,0.15)] group">
                        <Terminal className="w-8 h-8 text-[#e5c17d] mb-1 group-hover:scale-110 transition-transform" />
                        <span className="font-mono text-[10px] text-slate-400 font-semibold tracking-wider">AI_SYS</span>
                      </div>
                    </div>

                    {/* Architectural Metric Badges */}
                    <div className="mt-6 flex flex-col items-center gap-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141724] border border-[#e5c17d]/20 text-[11px] font-mono text-slate-300">
                        <Sparkles className="w-3 h-3 text-[#e5c17d]" />
                        <span>INTELLIGENT SYSTEMS · FULL-STACK</span>
                      </div>
                      <p className="text-[11px] text-slate-500 font-mono tracking-widest uppercase">
                        FOUNDATIONAL ARCHITECTURE
                      </p>
                    </div>

                    {/* Subtle decorative edge markers */}
                    <div className="absolute top-3 left-3 text-[9px] font-mono text-slate-600">01 // CORE</div>
                    <div className="absolute bottom-3 right-3 text-[9px] font-mono text-[#e5c17d]/50">SYS.ONLINE</div>
                  </div>
                )}
              </div>

              {/* Floating Architectural Pill Accent */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="absolute -bottom-4 -left-4 sm:-left-6 px-4 py-2.5 rounded-2xl bg-[#141622]/95 border border-[#e5c17d]/30 backdrop-blur-md shadow-2xl flex items-center gap-3"
              >
                <div className="w-7 h-7 rounded-lg bg-[#e5c17d]/10 border border-[#e5c17d]/30 flex items-center justify-center">
                  <Cpu className="w-3.5 h-3.5 text-[#e5c17d]" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider leading-tight">Focus</div>
                  <div className="text-xs font-semibold text-white">AI + Web Engineering</div>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
