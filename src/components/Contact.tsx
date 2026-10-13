import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowUpRight, Copy, Check } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';
import { SOCIAL_LINKS, PERSONAL_INFO } from '../data/portfolioData';

interface ContactProps {
  onNotify: (msg: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onNotify }) => {
  const [copied, setCopied] = React.useState(false);

  const handleLinkClick = (type: 'email' | 'linkedin' | 'github') => {
    const url = SOCIAL_LINKS[type];
    if (url && url.trim().length > 0) {
      if (type === 'email') {
        window.location.href = `mailto:${url}`;
      } else {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    } else {
      onNotify(`${type.charAt(0).toUpperCase() + type.slice(1)} link can be configured in src/data/portfolioData.ts`);
    }
  };

  const handleCopyEmail = () => {
    if (SOCIAL_LINKS.email) {
      navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      onNotify('Email address copied to clipboard');
    } else {
      onNotify('Add your email in src/data/portfolioData.ts to enable 1-click copying');
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse_at_bottom,rgba(229,193,125,0.08)_0%,transparent_70%)] pointer-events-none blur-3xl" />

      <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center relative z-10">
        
        {/* Status Pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#141724] border border-[#e5c17d]/30 text-xs font-mono text-[#e5c17d] mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Status: {PERSONAL_INFO.status}</span>
        </motion.div>

        {/* Section Heading */}
        <SectionHeading
          title="LET'S BUILD SOMETHING"
          alignment="center"
          className="mb-6"
        />

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-slate-300 text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed font-light"
        >
          Have an idea, project, or opportunity? I'd love to connect.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 mb-14"
        >
          {/* Email Me Button */}
          <button
            onClick={() => handleLinkClick('email')}
            className="group px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide text-[#0a0a0c] bg-gradient-to-r from-[#f7dfb0] via-[#e5c17d] to-[#cfa054] hover:shadow-[0_0_28px_rgba(229,193,125,0.45)] transition-all transform active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>Email Me</span>
          </button>

          {/* LinkedIn Button */}
          <button
            onClick={() => handleLinkClick('linkedin')}
            className="group px-7 py-3.5 rounded-full text-sm font-medium tracking-wide text-white bg-[#11131c] hover:bg-[#161a26] border border-white/10 hover:border-[#e5c17d]/40 transition-all transform active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
          >
            <LinkedinIcon className="w-4 h-4 text-[#e5c17d]" />
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" />
          </button>

          {/* GitHub Button */}
          <button
            onClick={() => handleLinkClick('github')}
            className="group px-7 py-3.5 rounded-full text-sm font-medium tracking-wide text-white bg-[#11131c] hover:bg-[#161a26] border border-white/10 hover:border-[#e5c17d]/40 transition-all transform active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
          >
            <GithubIcon className="w-4 h-4 text-[#e5c17d]" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" />
          </button>
        </motion.div>

        {/* Quick Contact Card / Copy Email */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#0c0d14] border border-white/[0.08] text-xs font-mono text-slate-400"
        >
          <span>Direct Contact:</span>
          <span className="text-slate-200">
            {SOCIAL_LINKS.email || 'ritheswaran.dev@gmail.com'}
          </span>
          <button
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="ml-2 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </motion.div>

      </div>
    </section>
  );
};
