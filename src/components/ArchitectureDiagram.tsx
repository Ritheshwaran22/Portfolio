import React, { useState } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import type { ArchitectureNode } from '../data/portfolioData';

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  title?: string;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  nodes,
  title = 'Interactive Architecture'
}) => {
  const [activeId, setActiveId] = useState<string>(nodes[0]?.id ?? '');
  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];

  return (
    <div className="rounded-2xl bg-[#0a0c13] border border-white/[0.08] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#e5c17d]">
          {title}
        </span>
        <span className="text-[10px] font-mono text-slate-500">
          Select a component to inspect
        </span>
      </div>

      {/* Responsive pipeline flow */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-1.5 overflow-x-auto pb-1">
        {nodes.map((node, index) => {
          const isActive = node.id === activeNode?.id;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={() => setActiveId(node.id)}
                aria-pressed={isActive}
                className={`text-left px-3 py-2.5 rounded-xl border transition-colors cursor-pointer shrink-0 lg:flex-1 lg:min-w-[110px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5c17d] ${
                  isActive
                    ? 'bg-[#e5c17d]/12 border-[#e5c17d]/60 text-white'
                    : 'bg-[#121522] border-white/[0.08] text-slate-300 hover:border-[#e5c17d]/30 hover:text-white'
                }`}
              >
                <div className="text-[10px] font-mono text-[#e5c17d] mb-0.5">
                  0{index + 1}
                </div>
                <div className="text-xs font-semibold leading-snug">
                  {node.label}
                </div>
                {node.tech && (
                  <div className="text-[10px] font-mono text-slate-400 mt-0.5 truncate">
                    {node.tech}
                  </div>
                )}
              </button>

              {index < nodes.length - 1 && (
                <div className="flex items-center justify-center text-slate-600 shrink-0" aria-hidden="true">
                  <ArrowDown className="w-3.5 h-3.5 lg:hidden" />
                  <ArrowRight className="w-3.5 h-3.5 hidden lg:block" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected component explanation */}
      {activeNode && (
        <div className="mt-4 p-3.5 rounded-xl bg-[#111420] border border-white/[0.06]">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-white">{activeNode.label}</span>
            {activeNode.tech && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.06] text-[#e5c17d]">
                {activeNode.tech}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {activeNode.role}
          </p>
        </div>
      )}
    </div>
  );
};
