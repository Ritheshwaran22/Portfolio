import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#050608] py-12 relative below-fold-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        
        {/* Name & Role */}
        <div>
          <div className="font-display font-bold text-lg text-white tracking-wider uppercase mb-1">
            {PERSONAL_INFO.name}
          </div>
          <div className="text-xs font-mono text-[#e5c17d]">
            AI Engineer · LLM Application Developer
          </div>
        </div>

        {/* Copyright & Back to Top */}
        <div className="flex items-center gap-6">
          <div className="text-xs font-mono text-slate-500">
            © 2026 {PERSONAL_INFO.name}. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="w-9 h-9 rounded-full bg-[#12141e] border border-white/10 hover:border-[#e5c17d]/40 flex items-center justify-center text-slate-400 hover:text-white transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 text-[#e5c17d]" />
          </button>
        </div>

      </div>
    </footer>
  );
};
