import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#050608] py-10 relative below-fold-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">

        {/* Branding */}
        <div>
          <div className="font-display font-bold text-base sm:text-lg text-white tracking-wider uppercase mb-1">
            {PERSONAL_INFO.name}
          </div>
          <div className="text-xs font-mono text-[#e5c17d]">
            AI Engineer | LLM Application Developer
          </div>
        </div>

        {/* Concise Navigation Links */}
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs sm:text-sm text-slate-400 hover:text-[#e5c17d] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Copyright & Back to Top */}
        <div className="flex items-center gap-4">
          <div className="text-xs font-mono text-slate-500">
            © 2026 {PERSONAL_INFO.name}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="w-9 h-9 rounded-full bg-[#12141e] border border-white/10 hover:border-[#e5c17d]/40 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <ArrowUp className="w-4 h-4 text-[#e5c17d]" />
          </button>
        </div>

      </div>
    </footer>
  );
};
