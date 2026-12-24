import React, { useState, useRef, useEffect, memo, type KeyboardEvent } from 'react';
import { Sparkles, X, Send, Square, AlertCircle, RefreshCw, MessageSquare } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { streamChatMessage } from '../services/api';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  sources?: string[];
  isError?: boolean;
  isStreaming?: boolean;
  timestamp: string;
}

interface ChatbotPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify?: (message: string) => void;
}

const SUGGESTED_QUESTIONS = [
  "Tell me about Ritheshwaran's projects.",
  "Explain AgentCore.",
  "What AI technologies does Ritheshwaran use?",
  "Which is Ritheshwaran's strongest technical project?",
  "What is Ritheshwaran's educational background?",
  "How can I contact Ritheshwaran?"
];

const MARKDOWN_COMPONENTS = {
  h1: ({ children }: { children?: React.ReactNode }) => (
    <h3 className="text-sm sm:text-base font-bold text-white mt-3 mb-1.5 pb-1 border-b border-white/[0.08]">{children}</h3>
  ),
  h2: ({ children }: { children?: React.ReactNode }) => (
    <h3 className="text-sm sm:text-base font-bold text-white mt-3 mb-1.5 pb-1 border-b border-white/[0.08]">{children}</h3>
  ),
  h3: ({ children }: { children?: React.ReactNode }) => (
    <h4 className="text-xs sm:text-sm font-semibold text-[#e5c17d] mt-2.5 mb-1 flex items-center gap-1.5">{children}</h4>
  ),
  h4: ({ children }: { children?: React.ReactNode }) => (
    <h5 className="text-xs sm:text-sm font-semibold text-[#e5c17d] mt-2 mb-1">{children}</h5>
  ),
  p: ({ children }: { children?: React.ReactNode }) => (
    <p className="mb-2 last:mb-0 leading-relaxed text-slate-200 text-xs">{children}</p>
  ),
  strong: ({ children }: { children?: React.ReactNode }) => (
    <strong className="font-semibold text-white tracking-wide">{children}</strong>
  ),
  ul: ({ children }: { children?: React.ReactNode }) => (
    <ul className="list-disc pl-4 space-y-1 my-1.5 marker:text-[#e5c17d] text-slate-300">{children}</ul>
  ),
  ol: ({ children }: { children?: React.ReactNode }) => (
    <ol className="list-decimal pl-4 space-y-1 my-1.5 marker:text-[#e5c17d] text-slate-300">{children}</ol>
  ),
  li: ({ children }: { children?: React.ReactNode }) => (
    <li className="leading-relaxed pl-0.5 text-slate-200 text-xs">{children}</li>
  ),
  code: ({ children }: { children?: React.ReactNode }) => (
    <code className="px-1.5 py-0.5 rounded bg-white/[0.08] text-[#e5c17d] font-mono text-[11px] border border-white/[0.08]">
      {children}
    </code>
  ),
  pre: ({ children }: { children?: React.ReactNode }) => (
    <pre className="p-2.5 rounded-lg bg-black/50 border border-white/[0.08] overflow-x-auto my-2 text-[11px] font-mono text-slate-200">
      {children}
    </pre>
  ),
  blockquote: ({ children }: { children?: React.ReactNode }) => (
    <blockquote className="border-l-2 border-[#e5c17d] pl-2.5 my-2 text-slate-400 italic text-xs">
      {children}
    </blockquote>
  ),
  a: ({ href, children }: { href?: string; children?: React.ReactNode }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#e5c17d] underline hover:text-white transition-colors"
    >
      {children}
    </a>
  ),
  hr: () => <hr className="border-white/[0.08] my-2.5" />,
};

const MessageItem = memo(function MessageItem({ msg }: { msg: ChatMessage }) {
  return (
    <div
      data-sender={msg.sender}
      className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
    >
      <div className={`flex gap-2 max-w-full ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
        {msg.sender === 'assistant' && (
          <div className="w-6 h-6 rounded-lg bg-[#e5c17d]/15 border border-[#e5c17d]/30 text-[#e5c17d] flex items-center justify-center shrink-0 mt-1 shadow-sm">
            <Sparkles className="w-3 h-3" />
          </div>
        )}
        <div
          className={`rounded-2xl px-3.5 py-2.5 leading-relaxed ${
            msg.sender === 'user'
              ? 'max-w-[85%] bg-[#e5c17d]/20 text-[#faeed1] border border-[#e5c17d]/35 rounded-br-sm'
              : msg.isError
              ? 'max-w-[92%] bg-rose-950/40 text-rose-200 border border-rose-800/50 rounded-tl-sm'
              : 'max-w-[92%] bg-[#121522] text-slate-200 border border-white/[0.08] shadow-sm rounded-tl-sm'
          }`}
        >
          {msg.isError && (
            <div className="flex items-center gap-1.5 text-rose-400 font-semibold mb-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Failed to send</span>
            </div>
          )}
          {msg.sender === 'user' ? (
            <p className="whitespace-pre-wrap">{msg.text}</p>
          ) : (
            <div className="text-slate-200 text-xs">
              <ReactMarkdown components={MARKDOWN_COMPONENTS}>{msg.text}</ReactMarkdown>
              {msg.isStreaming && (
                <span
                  aria-hidden="true"
                  className="inline-block w-1.5 h-3.5 ml-1 align-middle bg-[#e5c17d]/80 rounded-sm motion-safe:animate-pulse"
                />
              )}
            </div>
          )}

          {!msg.isStreaming && msg.sources && msg.sources.length > 0 && (
            <div className="mt-2.5 pt-2 border-t border-white/[0.08] text-[10px] text-slate-400">
              <span className="font-semibold text-slate-300">Sources: </span>
              <div className="flex flex-wrap gap-1 mt-1">
                {msg.sources.map((src, idx) => (
                  <span
                    key={idx}
                    className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] text-[#e5c17d]"
                  >
                    {src}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <span className="text-[10px] text-slate-500 mt-1 px-1">{msg.timestamp}</span>
    </div>
  );
});

export default function ChatbotPanel({ isOpen, onClose, onNotify }: ChatbotPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hi! I'm Ritheshwaran's AI assistant. Ask me anything about his AI engineering projects, technical skills, background, or how to get in touch!",
      timestamp: 'Just now',
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [isWaitingFirstChunk, setIsWaitingFirstChunk] = useState(false);
  const [lastFailedMessage, setLastFailedMessage] = useState<string | null>(null);

  const threadRef = useRef<HTMLDivElement>(null);
  const inFlightRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const pendingBufferRef = useRef('');
  const streamEndedRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const activeMsgIdRef = useRef<string | null>(null);
  const streamSourcesRef = useRef<string[]>([]);

  const scrollToLastAssistantMessage = () => {
    const el = threadRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const asstNodes = el.querySelectorAll('[data-sender="assistant"]');
        const lastAsst = asstNodes[asstNodes.length - 1] as HTMLElement | undefined;
        if (lastAsst) {
          el.scrollTop = Math.max(0, lastAsst.offsetTop - 8);
        }
      });
    });
  };

  const stopRaf = () => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopRaf();
      abortControllerRef.current?.abort();
    };
  }, []);

  const finalizeActiveMessage = () => {
    const msgId = activeMsgIdRef.current;
    const sources = streamSourcesRef.current;
    if (msgId) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId ? { ...m, isStreaming: false, sources } : m
        )
      );
    }
    activeMsgIdRef.current = null;
    inFlightRef.current = false;
    setIsWaitingFirstChunk(false);
    setIsStreaming(false);
  };

  const startDraining = () => {
    if (rafIdRef.current !== null) return;

    let lastTick = 0;
    const step = (now: number) => {
      rafIdRef.current = null;
      const buf = pendingBufferRef.current;
      const msgId = activeMsgIdRef.current;

      if (buf.length > 0 && msgId && now - lastTick >= 35) {
        lastTick = now;
        // Smooth ChatGPT-like word-by-word cadence
        let take = buf.indexOf(' ') + 1;
        if (take <= 0 || take > 16) {
          take = Math.min(6, buf.length);
        }
        if (buf.length > 320) {
          const secondSpace = buf.indexOf(' ', take);
          if (secondSpace !== -1 && secondSpace <= 28) {
            take = secondSpace + 1;
          }
        }
        take = Math.min(take, buf.length);
        const piece = buf.slice(0, take);
        pendingBufferRef.current = buf.slice(take);

        setMessages((prev) => {
          const exists = prev.some((m) => m.id === msgId);
          if (!exists) {
            scrollToLastAssistantMessage();
            return [
              ...prev,
              {
                id: msgId,
                sender: 'assistant',
                text: piece,
                sources: streamSourcesRef.current,
                isStreaming: true,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            ];
          }
          return prev.map((m) =>
            m.id === msgId ? { ...m, text: m.text + piece } : m
          );
        });
      }

      if (pendingBufferRef.current.length === 0 && streamEndedRef.current) {
        finalizeActiveMessage();
        return;
      }

      if (pendingBufferRef.current.length > 0 || !streamEndedRef.current) {
        rafIdRef.current = requestAnimationFrame(step);
      }
    };

    rafIdRef.current = requestAnimationFrame(step);
  };

  const handleStop = () => {
    stopRaf();
    pendingBufferRef.current = '';
    streamEndedRef.current = true;
    abortControllerRef.current?.abort();
    finalizeActiveMessage();
  };

  const handleSend = async (messageToSend?: string) => {
    const text = (messageToSend || inputMessage).trim();
    if (!text || inFlightRef.current) return;

    inFlightRef.current = true;
    stopRaf();
    pendingBufferRef.current = '';
    streamEndedRef.current = false;

    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: nowLabel,
    };
    const assistantMsgId = `asst-${Date.now() + 1}`;
    activeMsgIdRef.current = assistantMsgId;
    streamSourcesRef.current = [];

    const recentHistory = messages
      .filter((m) => m.id !== 'welcome' && !m.isError && m.text.trim().length > 0)
      .slice(-6)
      .map((m) => ({ sender: m.sender, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsStreaming(true);
    setIsWaitingFirstChunk(true);
    setLastFailedMessage(null);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      await streamChatMessage(
        text,
        recentHistory,
        {
          onMeta: (sources) => {
            streamSourcesRef.current = sources;
          },
          onChunk: (chunkText) => {
            setIsWaitingFirstChunk(false);
            pendingBufferRef.current += chunkText;
            startDraining();
          },
          onDone: (doneSources) => {
            if (doneSources.length > 0) {
              streamSourcesRef.current = doneSources;
            }
            streamEndedRef.current = true;
            if (pendingBufferRef.current.length === 0 && rafIdRef.current === null) {
              finalizeActiveMessage();
            } else {
              startDraining();
            }
          },
        },
        controller.signal
      );
    } catch (err: unknown) {
      const isAborted = err instanceof DOMException && err.name === 'AbortError';
      if (isAborted) {
        streamEndedRef.current = true;
        if (pendingBufferRef.current.length === 0) {
          finalizeActiveMessage();
        }
      } else {
        stopRaf();
        pendingBufferRef.current = '';
        streamEndedRef.current = true;
        const errorMsg = err instanceof Error ? err.message : 'Unable to connect to the backend.';
        setLastFailedMessage(text);
        setMessages((prev) => {
          const hasBubble = prev.some((m) => m.id === assistantMsgId);
          if (hasBubble) {
            return prev.map((m) =>
              m.id === assistantMsgId
                ? {
                    ...m,
                    isStreaming: false,
                    text: `${m.text}\n\n*Stream interrupted: ${errorMsg}*`,
                  }
                : m
            );
          }
          return [
            ...prev,
            {
              id: `err-${Date.now()}`,
              sender: 'assistant',
              text: `Error: ${errorMsg}`,
              isError: true,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ];
        });
        activeMsgIdRef.current = null;
        inFlightRef.current = false;
        setIsWaitingFirstChunk(false);
        setIsStreaming(false);
        onNotify?.('AI Chat request failed');
      }
    } finally {
      abortControllerRef.current = null;
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Rithesh's AI Chat"
      style={{ contain: 'layout style paint' }}
      className="fixed bottom-[4.25rem] sm:bottom-[4.5rem] right-3 sm:right-5 z-40 w-[calc(100vw-1.5rem)] sm:w-[355px] md:w-[370px] h-[400px] sm:h-[430px] max-h-[calc(100dvh-9rem)] flex flex-col bg-[#0c0e15]/95 backdrop-blur-md border border-white/[0.12] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/[0.08] bg-[#10131d]/90">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#e5c17d]/15 border border-[#e5c17d]/30 flex items-center justify-center text-[#e5c17d] shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-semibold text-slate-100 font-display leading-tight">
              Rithesh's AI
            </h3>
            <p className="text-[10px] text-slate-400 leading-tight">Portfolio & Technical Assistant</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat window"
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.08] transition-colors focus:outline-none focus:ring-2 focus:ring-[#e5c17d]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Message Thread */}
      <div
        ref={threadRef}
        className="flex-1 overflow-y-auto overscroll-contain p-3 space-y-3 text-xs relative"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={msg.isStreaming ? 'min-h-[calc(100%-0.5rem)]' : undefined}
          >
            <MessageItem msg={msg} />
          </div>
        ))}

        {/* Thinking / First-Token Indicator */}
        {isWaitingFirstChunk && (
          <div className="flex items-start">
            <div className="bg-[#141724] border border-white/[0.07] rounded-2xl rounded-bl-sm px-3.5 py-2.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e5c17d] motion-safe:animate-pulse" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#e5c17d] motion-safe:animate-pulse [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#e5c17d] motion-safe:animate-pulse [animation-delay:0.4s]" />
              <span className="text-[11px] text-slate-400 ml-1.5">Thinking...</span>
            </div>
          </div>
        )}

        {/* Retry button for last failure */}
        {lastFailedMessage && !isStreaming && (
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => handleSend(lastFailedMessage)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-xs text-[#e5c17d] border border-[#e5c17d]/30 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Retry Last Message</span>
            </button>
          </div>
        )}

        {/* Suggested Questions (only show early in conversation) */}
        {messages.length <= 2 && !isStreaming && (
          <div className="pt-2">
            <p className="text-[11px] font-medium text-slate-400 mb-2 flex items-center gap-1">
              <MessageSquare className="w-3 h-3 text-[#e5c17d]" />
              <span>Suggested Questions:</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_QUESTIONS.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSend(q)}
                  disabled={isStreaming}
                  className="text-left text-[11px] px-2.5 py-1.5 rounded-lg bg-[#141724] hover:bg-[#1c2133] text-slate-300 hover:text-[#e5c17d] border border-white/[0.08] hover:border-[#e5c17d]/40 transition-colors focus:outline-none focus:ring-1 focus:ring-[#e5c17d]"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input Bar (no autoFocus: keyboard opens only when user taps input) */}
      <div className="p-2.5 border-t border-white/[0.08] bg-[#10131d]/90">
        <div className="relative flex items-center">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isStreaming}
            placeholder="Ask about Ritheshwaran's portfolio..."
            aria-label="Ask a question to the AI assistant"
            className="w-full bg-[#161a29] text-slate-100 placeholder:text-slate-500 text-xs rounded-xl pl-3 pr-10 py-2 border border-white/[0.1] focus:border-[#e5c17d] focus:outline-none focus:ring-1 focus:ring-[#e5c17d] transition-colors disabled:opacity-60"
          />
          {isStreaming ? (
            <button
              type="button"
              onClick={handleStop}
              aria-label="Stop generating response"
              title="Stop generating"
              className="absolute right-1.5 p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 transition-colors focus:outline-none focus:ring-2 focus:ring-rose-400"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleSend()}
              disabled={!inputMessage.trim()}
              aria-label="Send message"
              className="absolute right-1.5 p-1.5 rounded-lg bg-[#e5c17d] hover:bg-[#f3d498] text-[#060709] disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-[#e5c17d]"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
