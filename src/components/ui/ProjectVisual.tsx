import React from 'react';
import {
  CheckCircle2,
  ShieldCheck,
  FileText,
  AlertTriangle,
  FolderTree,
  Terminal,
  Clock,
  Sparkles,
  Check,
  Cpu,
  SlidersHorizontal,
  TrendingUp
} from 'lucide-react';

interface ProjectVisualProps {
  type:
    | 'evalops'
    | 'contextflow'
    | 'resume-agent'
    | 'hallucination-mirror'
    | 'sentiment-classifier'
    | 'stock-prediction'
    | 'foodflow'
    | 'file-organiser';
  featured?: boolean;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ type, featured = false }) => {
  switch (type) {
    case 'evalops':
      return (
        <div className="w-full h-full flex flex-col justify-between bg-[#0a0c13] rounded-2xl border border-white/[0.08] p-4 sm:p-5 relative overflow-hidden font-mono text-xs select-none">
          {/* Subtle top background glow */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/[0.04] rounded-full blur-2xl pointer-events-none" />

          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="text-white font-semibold tracking-wide">EvalOps Run #1042</span>
              <span className="text-[10px] text-slate-400 hidden sm:inline">fastapi-engine</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>GATE PASSED</span>
            </div>
          </div>

          {/* Metric Summary Pill Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3.5">
            <div className="bg-[#121522] rounded-lg p-2 border border-white/[0.05]">
              <div className="text-[10px] text-slate-400">Pass Rate</div>
              <div className="text-sm font-bold text-emerald-400">98.4%</div>
            </div>
            <div className="bg-[#121522] rounded-lg p-2 border border-white/[0.05]">
              <div className="text-[10px] text-slate-400">Test Cases</div>
              <div className="text-sm font-bold text-white">128 / 130</div>
            </div>
            <div className="bg-[#121522] rounded-lg p-2 border border-white/[0.05]">
              <div className="text-[10px] text-slate-400">Regressions</div>
              <div className="text-sm font-bold text-emerald-400">0 flagged</div>
            </div>
            <div className="bg-[#121522] rounded-lg p-2 border border-white/[0.05]">
              <div className="text-[10px] text-slate-400">Avg Latency</div>
              <div className="text-sm font-bold text-[#e5c17d]">248ms (Δ-18ms)</div>
            </div>
          </div>

          {/* Assertion Runs Mini-Table */}
          <div className="space-y-1.5 flex-1 mb-3">
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#111420] border border-white/[0.04]">
              <div className="flex items-center gap-2 truncate pr-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="text-slate-200 truncate font-mono text-[11px]">exact_match: system_prompt_v2</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-semibold shrink-0">
                PASS · 42ms
              </span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-lg bg-[#111420] border border-white/[0.04]">
              <div className="flex items-center gap-2 truncate pr-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="text-slate-200 truncate font-mono text-[11px]">json_schema: pydantic_compliance</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-semibold shrink-0">
                PASS · 19ms
              </span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-lg bg-[#111420] border border-white/[0.04]">
              <div className="flex items-center gap-2 truncate pr-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="text-slate-200 truncate font-mono text-[11px]">latency_check: threshold &lt; 500ms</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-semibold shrink-0">
                PASS · 248ms
              </span>
            </div>

            {featured && (
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#111420] border border-white/[0.04]">
                <div className="flex items-center gap-2 truncate pr-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="text-slate-200 truncate font-mono text-[11px]">baseline_diff: zero_regression</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 font-semibold shrink-0">
                  UNCHANGED
                </span>
              </div>
            )}
          </div>

          {/* Footer watermark & caption */}
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-slate-500">
            <span className="flex items-center gap-1.5 text-emerald-400/90 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Automated Release Decision: Safe to Deploy
            </span>
            <span className="font-mono text-slate-500 uppercase tracking-wider text-[9px]">
              Illustrative Mockup
            </span>
          </div>
        </div>
      );

    case 'contextflow':
      return (
        <div className="w-full h-full flex flex-col justify-between bg-[#0a0c13] rounded-2xl border border-white/[0.08] p-4 sm:p-5 relative overflow-hidden font-mono text-xs select-none">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#e5c17d]" />
              <span className="text-white font-semibold tracking-wide">ContextFlow Pipeline</span>
            </div>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#181c2c] border border-white/10 text-slate-300 font-medium">
              FastAPI · Cross-Encoder
            </span>
          </div>

          {/* Optimization Flow Preview */}
          <div className="space-y-2 flex-1 mb-3">
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-[#121522] rounded-lg p-2 border border-white/[0.05]">
                <div className="text-[10px] text-slate-400">Retrieved</div>
                <div className="text-sm font-bold text-white">10 Chunks</div>
              </div>
              <div className="bg-[#121522] rounded-lg p-2 border border-white/[0.05]">
                <div className="text-[10px] text-slate-400">Pruned</div>
                <div className="text-sm font-bold text-slate-400">6 Low-Signal</div>
              </div>
              <div className="bg-[#121522] rounded-lg p-2 border border-white/[0.05]">
                <div className="text-[10px] text-slate-400">Sent to LLM</div>
                <div className="text-sm font-bold text-[#e5c17d]">Top 4 Reranked</div>
              </div>
            </div>

            <div className="space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#111420] border border-emerald-500/20">
                <div className="flex items-center gap-2 truncate pr-2">
                  <span className="text-[#e5c17d] font-bold">#1</span>
                  <span className="text-slate-200 truncate">chunk_04: direct_policy_match</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-semibold shrink-0">
                  RETAINED
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#111420] border border-emerald-500/20">
                <div className="flex items-center gap-2 truncate pr-2">
                  <span className="text-[#e5c17d] font-bold">#2</span>
                  <span className="text-slate-200 truncate">chunk_07: architecture_spec</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-semibold shrink-0">
                  RETAINED
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#0e111a] border border-white/[0.04] opacity-75">
                <div className="flex items-center gap-2 truncate pr-2">
                  <span className="text-slate-500 font-bold">--</span>
                  <span className="text-slate-400 line-through truncate">chunk_02: tangential_footer</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-white/[0.05] text-slate-400 font-semibold shrink-0">
                  PRUNED
                </span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-slate-500">
            <span className="text-slate-300">Mitigates Lost-in-the-Middle Context Noise</span>
            <span className="uppercase tracking-wider text-[9px]">Illustrative Mockup</span>
          </div>
        </div>
      );

    case 'resume-agent':
      return (
        <div className="w-full h-full flex flex-col justify-between bg-[#0a0c13] rounded-2xl border border-white/[0.08] p-4 sm:p-5 relative overflow-hidden font-mono text-xs select-none">
          {/* Top glow */}
          <div className="absolute top-0 right-0 w-44 h-44 bg-[#e5c17d]/[0.05] rounded-full blur-2xl pointer-events-none" />

          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#e5c17d]" />
              <span className="text-white font-semibold">Resume Intelligence</span>
            </div>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#181c2c] border border-white/10 text-slate-300 font-medium">
              PyMuPDF + Google ADK
            </span>
          </div>

          {/* Content Rows */}
          <div className="space-y-2 flex-1 mb-3">
            {/* Target Job Comparison */}
            <div className="p-2.5 rounded-lg bg-[#111420] border border-white/[0.05]">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] uppercase tracking-wider text-slate-400">Target Role</span>
                <span className="text-[11px] font-bold text-[#e5c17d]">84% Demonstrable Match</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="w-[84%] h-full bg-gradient-to-r from-[#e5c17d] to-emerald-400 rounded-full" />
              </div>
            </div>

            {/* Verified vs Missing Demonstrations */}
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 rounded-lg bg-[#0e121d] border border-emerald-500/20">
                <div className="text-[10px] text-emerald-400 font-semibold mb-1 flex items-center gap-1">
                  <Check className="w-3 h-3" /> Demonstrated
                </div>
                <div className="text-[11px] text-slate-300 leading-tight">
                  Python, Django, React, REST, PostgreSQL
                </div>
              </div>
              <div className="p-2 rounded-lg bg-[#0e121d] border border-amber-500/20">
                <div className="text-[10px] text-amber-400 font-semibold mb-1 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> Growth Opportunity
                </div>
                <div className="text-[11px] text-slate-400 leading-tight">
                  AWS Cloud Architecture, CI Pipelines
                </div>
              </div>
            </div>

            {/* Truthful Recommendation Box */}
            <div className="p-2 rounded-lg bg-[#141828] border border-white/[0.06] text-[11px] text-slate-300">
              <span className="text-[#e5c17d] font-semibold">Strict Anti-Hallucination:</span> Suggestions framed conditionally based only on verified experience.
            </div>
          </div>

          {/* Footer */}
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-slate-500">
            <span>Pydantic v2 Schema · Validated</span>
            <span className="uppercase tracking-wider text-[9px]">Illustrative Mockup</span>
          </div>
        </div>
      );

    case 'hallucination-mirror':
      return (
        <div className="w-full h-full flex flex-col justify-between rounded-2xl border border-white/[0.08] relative overflow-hidden font-mono text-xs select-none group/visual">
          {/* Background Generative Vision Studio Visual */}
          <div className="absolute inset-0">
            <picture>
              <source
                type="image/webp"
                srcSet="/projects/neural-mirror-480w.webp 480w, /projects/neural-mirror-800w.webp 800w"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <img
                src="/projects/neural-mirror.jpg"
                alt="Neural Hallucination Mirror real-time generative computer vision studio visual"
                width={800}
                height={447}
                className="w-full h-full object-cover object-center group-hover/visual:scale-105 transition-transform duration-700"
                loading="lazy"
                decoding="async"
              />
            </picture>
            {/* Subtle Gradient Overlay for high text contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#090b10] via-[#090b10]/20 to-[#090b10]/60" />
          </div>

          {/* Content Layer */}
          <div className="relative z-10 p-4 sm:p-5 flex flex-col justify-between h-full">
            {/* Top Row */}
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span className="text-white font-bold tracking-wide">Generative Vision Studio</span>
              </div>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold">
                OpenCV · MediaPipe
              </span>
            </div>

            {/* Bottom Row / Telemetry */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-300">
              <span className="flex items-center gap-1.5 text-cyan-300 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                Optical Flow &amp; Neural Segmentation
              </span>
              <span className="uppercase tracking-wider text-[9px] text-slate-400 font-medium">Real-Time Mirror</span>
            </div>
          </div>
        </div>
      );

    case 'sentiment-classifier':
      return (
        <div className="w-full h-full flex flex-col justify-between bg-[#0a0c13] rounded-2xl border border-white/[0.08] p-4 sm:p-5 relative overflow-hidden font-mono text-xs select-none">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-purple-400" />
              <span className="text-white font-semibold">NLP Classification Pipeline</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300">
              TF-IDF + scikit-learn
            </span>
          </div>

          {/* Review Evaluation Preview */}
          <div className="space-y-2 flex-1 mb-3">
            <div className="p-2.5 rounded-lg bg-[#121522] border border-white/[0.05]">
              <div className="text-[10px] text-slate-400 mb-1">Customer Review Sample:</div>
              <div className="text-[11px] text-slate-200 italic mb-2">
                "The build quality and responsiveness exceeded my expectations."
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-400">Prediction:</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-bold text-[10px]">
                  POSITIVE (P = 0.94)
                </span>
              </div>
            </div>

            {/* Model Comparison Breakdown */}
            <div className="space-y-1 text-[11px]">
              <div className="flex items-center justify-between text-slate-300 px-2 py-1 rounded bg-[#0e111c]">
                <span>Linear SVM</span>
                <span className="text-purple-300 font-semibold">89.2% Acc · F1: 0.89</span>
              </div>
              <div className="flex items-center justify-between text-slate-400 px-2 py-1 rounded bg-[#0e111c]">
                <span>Logistic Regression</span>
                <span className="text-slate-300 font-medium">87.5% Acc · F1: 0.87</span>
              </div>
              <div className="flex items-center justify-between text-slate-500 px-2 py-1 rounded bg-[#0e111c]">
                <span>Multinomial NB</span>
                <span className="text-slate-400">84.1% Acc · F1: 0.84</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-slate-500">
            <span>UCI Sentiment Dataset Architecture</span>
            <span className="uppercase tracking-wider text-[9px]">Illustrative Mockup</span>
          </div>
        </div>
      );

    case 'stock-prediction':
      return (
        <div className="w-full h-full flex flex-col justify-between bg-[#0a0c13] rounded-2xl border border-white/[0.08] p-4 sm:p-5 relative overflow-hidden font-mono text-xs select-none">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#e5c17d]" />
              <span className="text-white font-semibold">BiLSTM Forecast View</span>
            </div>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#181c2c] border border-white/10 text-slate-300 font-medium">
              Streamlit · Keras
            </span>
          </div>

          {/* Chart Preview */}
          <div className="space-y-2.5 flex-1 mb-3">
            <div className="p-3 rounded-xl bg-[#111420] border border-white/[0.05]">
              <div className="flex items-center justify-between text-[10px] text-slate-400 mb-2">
                <span>Actual vs. Predicted Trend</span>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-slate-300">
                    <span className="w-2 h-0.5 bg-slate-300 inline-block" /> Actual
                  </span>
                  <span className="flex items-center gap-1 text-[#e5c17d]">
                    <span className="w-2 h-0.5 bg-[#e5c17d] inline-block" /> BiLSTM
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 260 88"
                className="w-full h-22 overflow-visible"
                role="img"
                aria-label="Illustrative time series chart comparing actual and BiLSTM predicted price trends"
              >
                <line x1="0" y1="22" x2="260" y2="22" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                <line x1="0" y1="48" x2="260" y2="48" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                <line x1="0" y1="74" x2="260" y2="74" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                <polyline
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points="6,66 38,58 72,62 104,44 138,49 170,32 204,36 238,20 254,16"
                />
                <polyline
                  fill="none"
                  stroke="#e5c17d"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points="6,68 38,60 72,59 104,47 138,45 170,34 204,33 238,22 254,18"
                />
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2 rounded-lg bg-[#121522] border border-white/[0.05]">
                <div className="text-[10px] text-slate-400">Data Source</div>
                <div className="text-slate-200 font-semibold">yfinance OHLCV</div>
              </div>
              <div className="p-2 rounded-lg bg-[#121522] border border-white/[0.05]">
                <div className="text-[10px] text-slate-400">Sequence Model</div>
                <div className="text-[#e5c17d] font-semibold">Bidirectional LSTM</div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-slate-500">
            <span>Pandas · NumPy · Matplotlib</span>
            <span className="uppercase tracking-wider text-[9px]">Illustrative Mockup</span>
          </div>
        </div>
      );

    case 'foodflow':
      return (
        <div className="w-full h-full flex flex-col justify-between rounded-2xl border border-white/[0.08] relative overflow-hidden font-mono text-xs select-none group/visual">
          {/* Background Food Photography */}
          <div className="absolute inset-0">
            <picture>
              <source
                type="image/webp"
                srcSet="/projects/foodflow-480w.webp 480w, /projects/foodflow-800w.webp 800w"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <img
                src="/projects/foodflow.jpg"
                alt="FoodFlow street-food menu with gourmet steamed momos and waffles"
                width={800}
                height={447}
                className="w-full h-full object-cover object-center group-hover/visual:scale-105 transition-transform duration-700"
                loading="lazy"
                decoding="async"
              />
            </picture>
            {/* Gradient Overlay for high text contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#090b10] via-[#090b10]/75 to-[#090b10]/40" />
          </div>

          {/* Content Layer */}
          <div className="relative z-10 p-4 sm:p-5 flex flex-col justify-between h-full">
            {/* Top Row */}
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="text-white font-bold tracking-wide">FoodFlow Kitchen</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-semibold">
                Pre-Booking Concept
              </span>
            </div>

            {/* Menu Highlights Card */}
            <div className="my-auto py-2">
              <div className="p-3 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-white font-semibold">Steamed Dim Sum Momos</span>
                  <span className="text-[#e5c17d]">₹120 · Ready 6:30 PM</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-white font-semibold">Belgian Chocolate Waffles</span>
                  <span className="text-[#e5c17d]">₹180 · Custom Topping</span>
                </div>
                <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-300">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Clock className="w-3 h-3" /> Slot: 6:30 - 6:45 PM
                  </span>
                  <span className="text-amber-300">Fast Pickup</span>
                </div>
              </div>
            </div>

            {/* Bottom tag */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400">
              <span className="text-slate-300">Menu Browsing & Pickup Pre-Booking Concept</span>
              <span className="uppercase tracking-wider text-[9px] text-slate-400">Illustrative Visual</span>
            </div>
          </div>
        </div>
      );

    case 'file-organiser':
      return (
        <div className="w-full h-full flex flex-col justify-between bg-[#0a0c13] rounded-2xl border border-white/[0.08] p-4 sm:p-5 relative overflow-hidden font-mono text-xs select-none">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3">
            <div className="flex items-center gap-2">
              <FolderTree className="w-4 h-4 text-emerald-400" />
              <span className="text-white font-semibold">Directory Rule Engine</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              pathlib + shutil
            </span>
          </div>

          {/* File Hierarchy Mockup */}
          <div className="space-y-1.5 flex-1 mb-3 text-[11px]">
            <div className="p-2 rounded-lg bg-[#0e121d] border border-white/[0.04]">
              <div className="text-emerald-400 font-semibold mb-1 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" /> Automated Directory Mapping
              </div>
              <div className="space-y-1 text-slate-300 pl-2 border-l border-white/10 text-[10px]">
                <div>📁 /Documents/ ← .pdf, .docx, .txt (24 files)</div>
                <div>📁 /Media_Assets/ ← .png, .jpg, .svg (48 files)</div>
                <div>📁 /Source_Code/ ← .py, .ts, .json (36 files)</div>
                <div>📁 /Archives/ ← .zip, .tar.gz (8 files)</div>
              </div>
            </div>

            <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#111422] border border-white/[0.04] text-[10px]">
              <span className="text-slate-400">Batch Operation Status:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Check className="w-3 h-3" /> 116 Files Organized · 0 Errors
              </span>
            </div>
          </div>

          {/* Footer */}
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-slate-500">
            <span>Python Safe Path Routing</span>
            <span className="uppercase tracking-wider text-[9px]">Illustrative Mockup</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full aspect-[4/3] rounded-2xl bg-[#11131d] border border-white/[0.06] p-6 flex flex-col items-center justify-center">
          <Sparkles className="w-6 h-6 text-[#e5c17d]" />
        </div>
      );
  }
};
