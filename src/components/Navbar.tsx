import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onNotify: (msg: string) => void;
  onOpenTerminal?: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'Journey', href: '#journey' },
];

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'highlights', 'quick-view', 'journey', 'contact'];

export const Navbar: React.FC<NavbarProps> = ({ onOpenTerminal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrolled = window.scrollY > 30;
        setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observedElements = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (observedElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    for (const el of observedElements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(targetId);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3.5 bg-[#060709]/95 backdrop-blur-md border-b border-[#e5c17d]/15'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
        {/* Brand / Name Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="group flex items-center gap-2 sm:gap-2.5 text-white tracking-wider font-display font-bold text-sm sm:text-base md:text-lg uppercase transition-colors shrink-0"
        >
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#141620] border border-[#e5c17d]/30 flex items-center justify-center text-[#e5c17d] text-[11px] sm:text-xs font-mono group-hover:border-[#e5c17d] transition-colors shrink-0">
            RM
          </span>
          <span className="tracking-wider sm:tracking-widest whitespace-nowrap">{PERSONAL_INFO.name}</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`px-3.5 py-2 text-sm font-medium transition-colors rounded-full ${
                  isActive
                    ? 'text-[#e5c17d] border border-[#e5c17d]/35 bg-[#e5c17d]/5'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          {onOpenTerminal && (
            <button
              type="button"
              onClick={onOpenTerminal}
              aria-label="Open developer terminal"
              title="Developer Terminal"
              className="ml-1.5 inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-mono text-slate-300 hover:text-[#e5c17d] bg-[#10121a] border border-white/10 hover:border-[#e5c17d]/35 transition-colors cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-[#e5c17d]" />
              <span>CLI</span>
            </button>
          )}

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#0a0a0c] bg-gradient-to-r from-[#f3d498] via-[#e5c17d] to-[#c79a48] hover:brightness-105 transition-all active:scale-95"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>

        {/* Mobile / Tablet Controls */}
        <div className="flex lg:hidden items-center gap-2">
          {onOpenTerminal && (
            <button
              type="button"
              onClick={onOpenTerminal}
              aria-label="Open developer terminal"
              className="w-9 h-9 rounded-xl bg-[#12141c] border border-white/10 flex items-center justify-center text-[#e5c17d] hover:border-[#e5c17d]/40 transition-colors"
            >
              <Terminal className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="w-9 h-9 rounded-xl bg-[#12141c] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#e5c17d]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a0b10]/98 border-b border-[#e5c17d]/20 px-6 py-5">
          <div className="flex flex-col gap-1.5">
            <div className="text-xs font-mono text-[#e5c17d]/70 uppercase tracking-widest px-3 mb-1">
              Navigation
            </div>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#e5c17d]/10 text-[#e5c17d] border border-[#e5c17d]/30'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <div className="w-1.5 h-1.5 rounded-full bg-[#e5c17d]" />}
                </a>
              );
            })}

            <div className="pt-3 mt-2 border-t border-white/10">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="w-full py-2.5 rounded-xl text-center text-xs font-semibold uppercase tracking-wider text-[#0a0a0c] bg-gradient-to-r from-[#f3d498] via-[#e5c17d] to-[#c79a48] flex items-center justify-center gap-2"
              >
                <span>Let's Talk</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
