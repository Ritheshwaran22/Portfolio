import { lazy, Suspense, useEffect, useState } from 'react';
import { Bot, X } from 'lucide-react';

interface ChatbotProps {
  onNotify?: (message: string) => void;
}

const LazyChatbotPanel = lazy(() => import('./ChatbotPanel'));

const preloadChatbotPanel = () => {
  void import('./ChatbotPanel');
};

export function Chatbot({ onNotify }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasMountedPanel, setHasMountedPanel] = useState(false);

  // Idle-prefetch ChatbotPanel after initial load so opening it feels instantaneous
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preloadChatbotPanel, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = globalThis.setTimeout(preloadChatbotPanel, 2500);
    return () => globalThis.clearTimeout(timer);
  }, []);

  const handleToggle = () => {
    setHasMountedPanel(true);
    setIsOpen((prev) => !prev);
  };

  return (
    <>
      {/* Floating Chat Trigger Button */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40">
        <button
          type="button"
          onClick={handleToggle}
          onPointerEnter={preloadChatbotPanel}
          onFocus={preloadChatbotPanel}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close AI chat assistant' : 'Chat with my AI Portfolio Assistant'}
          className="relative group flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-gradient-to-r from-[#171a26] via-[#1b1f2e] to-[#252014] text-slate-100 border border-[#e5c17d]/40 shadow-[0_8px_24px_rgba(0,0,0,0.55)] hover:border-[#e5c17d] hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#e5c17d] focus:ring-offset-2 focus:ring-offset-[#060709] cursor-pointer"
        >
          <div className="relative flex items-center justify-center w-6 h-6 rounded-full bg-[#e5c17d]/15 text-[#e5c17d]">
            {isOpen ? <X className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
          </div>

          <span className="relative text-xs font-semibold tracking-wide text-slate-200 group-hover:text-white transition-colors">
            {isOpen ? 'Close' : "Rithesh's AI"}
          </span>
        </button>
      </div>

      {/* Lazy-Loaded Chat Panel (react-markdown & streaming client only fetched on open/hover) */}
      {hasMountedPanel && (
        <Suspense
          fallback={
            isOpen ? (
              <div
                role="status"
                aria-label="Loading AI chat assistant"
                className="fixed bottom-[4.25rem] sm:bottom-[4.5rem] right-3 sm:right-5 z-40 w-[calc(100vw-1.5rem)] sm:w-[355px] md:w-[370px] h-[400px] sm:h-[430px] max-h-[calc(100dvh-9rem)] flex items-center justify-center bg-[#0c0e15]/95 border border-white/[0.12] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-xs text-slate-400"
              >
                Loading assistant...
              </div>
            ) : null
          }
        >
          <LazyChatbotPanel
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            onNotify={onNotify}
          />
        </Suspense>
      )}
    </>
  );
}
