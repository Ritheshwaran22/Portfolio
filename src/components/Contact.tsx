import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';
import { SOCIAL_LINKS } from '../data/portfolioData';

interface ContactProps {
  onNotify: (msg: string) => void;
}

export const Contact: React.FC<ContactProps> = () => {
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse_at_bottom,rgba(229,193,125,0.06)_0%,transparent_70%)] pointer-events-none blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          title="Let's Build Something"
          alignment="center"
          className="mb-4"
        />

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-slate-300 text-base sm:text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed font-light"
        >
          Have an idea, project, or opportunity? I'd love to connect.
        </motion.p>

        {/* Action Buttons: Email, LinkedIn, GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-5 max-w-md sm:max-w-none mx-auto"
        >
          {/* Functional Email Link */}
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="group h-12 px-7 rounded-full text-sm font-semibold tracking-wide text-[#0a0a0c] bg-gradient-to-r from-[#f7dfb0] via-[#e5c17d] to-[#cfa054] hover:shadow-[0_0_28px_rgba(229,193,125,0.45)] transition-all transform active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer no-underline shrink-0"
          >
            <Mail className="w-4 h-4" />
            <span>Email Me</span>
          </a>

          {/* LinkedIn Link */}
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group h-12 px-7 rounded-full text-sm font-medium tracking-wide text-white bg-[#11131c] hover:bg-[#161a26] border border-white/10 hover:border-[#e5c17d]/40 transition-all transform active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.3)] shrink-0 no-underline"
          >
            <LinkedinIcon className="w-4 h-4 text-[#e5c17d]" />
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" />
          </a>

          {/* GitHub Link */}
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group h-12 px-7 rounded-full text-sm font-medium tracking-wide text-white bg-[#11131c] hover:bg-[#161a26] border border-white/10 hover:border-[#e5c17d]/40 transition-all transform active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.3)] shrink-0 no-underline"
          >
            <GithubIcon className="w-4 h-4 text-[#e5c17d]" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" />
          </a>
        </motion.div>

      </div>
    </section>
  );
};
