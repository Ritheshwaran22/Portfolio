import React from 'react';
import {
  CheckCircle2,
  ShieldCheck,
  SlidersHorizontal,
  Clock,
  Activity,
  GitBranch,
  UserCheck,
  Database
} from 'lucide-react';

interface ProjectVisualProps {
  type: 'agentcore' | 'contextflow' | 'evalops' | 'cariesguard' | 'foodflow';
  featured?: boolean;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ type }) => {
  switch (type) {
    case 'agentcore':
      return (
        <div className="w-full h-full flex flex-col justify-between bg-[#0a0c13] rounded-2xl border border-white/[0.08] p-4 sm:p-5 relative overflow-hidden font-mono text-xs select-none">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3">
            <div className="flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-[#e5c17d]" />
              <span className="text-white font-semibold tracking-wide">AgentCore Workflow</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#181c2c] border border-white/10 text-slate-300">
              Simulated Ops
            </span>
          </div>

          {/* Workflow Steps Preview */}
          <div className="space-y-2 flex-1 mb-3 text-[11px]">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#111420] border border-white/[0.06]">
              <span className="text-slate-200">1. FastAPI Session &amp; Validation</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300">CHECK</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#111420] border border-white/[0.06]">
              <span className="text-slate-200">2. LangGraph State Transition</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#e5c17d]/10 text-[#e5c17d]">ROUTE</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#111420] border border-[#e5c17d]/25">
              <span className="text-slate-200 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#e5c17d] shrink-0" />
                3. Refund &amp; Window Policy Gate
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300">ENFORCED</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#111420] border border-white/[0.06]">
              <span className="text-slate-200 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                4. Human Reviewer Approval
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-white/[0.06] text-slate-300">HIGH-RISK</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#0e111a] border border-white/[0.05]">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                PostgreSQL State Persistence
              </span>
              <span className="text-[10px] text-slate-400">LOGGED</span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-slate-500">
            <span>No real payment processing</span>
            <span className="uppercase tracking-wider text-[9px]">Illustrative View</span>
          </div>
        </div>
      );

    case 'contextflow':
      return (
        <div className="w-full h-full flex flex-col justify-between bg-[#0a0c13] rounded-2xl border border-white/[0.08] p-4 sm:p-5 relative overflow-hidden font-mono text-xs select-none">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#e5c17d]" />
              <span className="text-white font-semibold tracking-wide">ContextFlow Pipeline</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#181c2c] border border-white/10 text-slate-300">
              Cross-Encoder
            </span>
          </div>

          <div className="space-y-2 flex-1 mb-3 text-[11px]">
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-[#121522] rounded-lg p-2 border border-white/[0.05]">
                <div className="text-[10px] text-slate-400">Stage 1</div>
                <div className="text-xs font-semibold text-white">Embed</div>
              </div>
              <div className="bg-[#121522] rounded-lg p-2 border border-white/[0.05]">
                <div className="text-[10px] text-slate-400">Stage 2</div>
                <div className="text-xs font-semibold text-[#e5c17d]">Rerank</div>
              </div>
              <div className="bg-[#121522] rounded-lg p-2 border border-white/[0.05]">
                <div className="text-[10px] text-slate-400">Stage 3</div>
                <div className="text-xs font-semibold text-white">Budget Fit</div>
              </div>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#111420] border border-emerald-500/20">
              <span className="text-slate-200 truncate pr-2">#1 · High semantic + Cross-Encoder rank</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 shrink-0">KEEP</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#111420] border border-emerald-500/20">
              <span className="text-slate-200 truncate pr-2">#2 · Selected within token budget</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 shrink-0">KEEP</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#0e111a] border border-white/[0.04] opacity-75">
              <span className="text-slate-400 line-through truncate pr-2">Low-relevance passage</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-white/[0.05] text-slate-400 shrink-0">PRUNE</span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-slate-500">
            <span>Lost-in-the-Middle Ordering</span>
            <span className="uppercase tracking-wider text-[9px]">Illustrative View</span>
          </div>
        </div>
      );

    case 'evalops':
      return (
        <div className="w-full h-full flex flex-col justify-between bg-[#0a0c13] rounded-2xl border border-white/[0.08] p-4 sm:p-5 relative overflow-hidden font-mono text-xs select-none">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-white font-semibold tracking-wide">EvalOps Engine</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300">
              CI / Regression
            </span>
          </div>

          <div className="space-y-2 flex-1 mb-3 text-[11px]">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#111420] border border-white/[0.05]">
              <span className="flex items-center gap-2 text-slate-200 truncate">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Deterministic assertions
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 shrink-0">RULE</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#111420] border border-white/[0.05]">
              <span className="flex items-center gap-2 text-slate-200 truncate">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Hallucination &amp; quality checks
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 shrink-0">EVAL</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#111420] border border-white/[0.05]">
              <span className="flex items-center gap-2 text-slate-200 truncate">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#e5c17d] shrink-0" />
                Baseline regression comparison
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#e5c17d]/10 text-[#e5c17d] shrink-0">DIFF</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#0e111a] border border-white/[0.05]">
              <span className="text-slate-300 truncate">GitHub Actions release workflow</span>
              <span className="text-[10px] text-slate-400 shrink-0">AUTO</span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-slate-500">
            <span>FastAPI · PostgreSQL · Docker</span>
            <span className="uppercase tracking-wider text-[9px]">Illustrative View</span>
          </div>
        </div>
      );

    case 'cariesguard':
      return (
        <div className="w-full h-full flex flex-col justify-between bg-[#0a0c13] rounded-2xl border border-white/[0.08] p-4 sm:p-5 relative overflow-hidden font-mono text-xs select-none">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#e5c17d]" />
              <span className="text-white font-semibold tracking-wide">CariesGuard AI</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#181c2c] border border-white/10 text-slate-300">
              Streamlit ML
            </span>
          </div>

          <div className="space-y-2 flex-1 mb-3 text-[11px]">
            <div className="p-2.5 rounded-lg bg-[#111420] border border-white/[0.05]">
              <div className="text-[10px] text-slate-400 mb-0.5">Dataset Source</div>
              <div className="text-slate-200 font-semibold">NHANES 2017–18 Health Features</div>
            </div>
            <div className="p-2.5 rounded-lg bg-[#111420] border border-white/[0.05]">
              <div className="text-[10px] text-slate-400 mb-0.5">Model Architecture</div>
              <div className="text-[#e5c17d] font-semibold">Logistic Regression (L2 Regularization)</div>
            </div>
            <div className="p-2.5 rounded-lg bg-[#0e111a] border border-amber-500/20 text-[10px] text-slate-300 leading-relaxed">
              Educational risk-estimation workflow only — not intended for clinical diagnosis.
            </div>
          </div>

          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-slate-500">
            <span>Scikit-learn · Streamlit</span>
            <span className="uppercase tracking-wider text-[9px]">Illustrative View</span>
          </div>
        </div>
      );

    case 'foodflow':
      return (
        <div className="w-full h-full flex flex-col justify-between rounded-2xl border border-white/[0.08] relative overflow-hidden font-mono text-xs select-none group/visual">
          {/* Optimized Responsive Food Photography */}
          <div className="absolute inset-0">
            <picture>
              <source
                type="image/webp"
                srcSet="/projects/foodflow-480w.webp 480w, /projects/foodflow-800w.webp 800w"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <img
                src="/projects/foodflow.jpg"
                alt="Food Flow pre-order and pickup slot management preview"
                width={800}
                height={447}
                className="w-full h-full object-cover object-center group-hover/visual:scale-105 transition-transform duration-700"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-t from-[#090b10] via-[#090b10]/75 to-[#090b10]/45" />
          </div>

          <div className="relative z-10 p-4 sm:p-5 flex flex-col justify-between h-full">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="text-white font-bold tracking-wide">Food Flow</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/50 text-amber-300 border border-amber-500/35">
                Django App
              </span>
            </div>

            <div className="my-auto py-2">
              <div className="p-3 rounded-xl bg-black/65 border border-white/10 space-y-2 text-[11px]">
                <div className="flex items-center justify-between">
                  <span className="text-white font-semibold">Pre-Order Management</span>
                  <span className="text-[#e5c17d]">Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-200">Mobile-Number Lookup</span>
                  <span className="text-emerald-300">Fast Check</span>
                </div>
                <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-300">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Clock className="w-3 h-3" /> Pickup Slots
                  </span>
                  <span className="text-amber-300">Cashfree Ready</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-300">
              <span>Pre-Order · Slots · Lookup</span>
              <span className="uppercase tracking-wider text-[9px] text-slate-400">Illustrative View</span>
            </div>
          </div>
        </div>
      );
  }
};
