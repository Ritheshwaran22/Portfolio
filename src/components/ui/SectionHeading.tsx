import React from 'react';
import { useReveal } from '../../hooks/useReveal';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  badge?: string;
  alignment?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  badge,
  alignment = 'left',
  className = ''
}) => {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const isCentered = alignment === 'center';

  return (
    <div
      ref={ref}
      className={`mb-10 md:mb-12 reveal-section ${isVisible ? 'is-visible' : ''} ${
        isCentered ? 'text-center mx-auto' : 'text-left'
      } ${className}`}
    >
      {badge && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181a24] border border-[#e5c17d]/20 text-[#e5c17d] text-xs font-mono tracking-wider uppercase mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#e5c17d]" />
          {badge}
        </div>
      )}

      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white uppercase break-words leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-3 text-slate-400 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed ${
            isCentered ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
