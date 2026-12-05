import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Sparkles, X, Send, AlertCircle, RefreshCw, MessageSquare } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { sendChatMessage } from '../services/api';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  sources?: string[];
  isError?: boolean;
  timestamp: string;
}

interface ChatbotProps {
  onNotify?: (message: string) => void;
}

const SUGGESTED_QUESTIONS = [
  "Tell me about EvalOps.",
  "What is ContextFlow?",
  "Explain his Stock Market Price Prediction project.",
  "What are Ritheshwaran's technical skills?",
  "What internships has he completed?"
];

export function Chatbot({ onNotify }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hi! I'm Ritheshwaran's AI assistant. Ask me anything about his AI engineering projects, technical skills, background, or how to get in touch!",
      timestamp: "Just now"
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lastFailedMessage, setLastFailedMessage] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      inputRef.current?.focus();
    }
  }, [isOpen, messages, isLoading]);

  const handleSend = async (messageToSend?: string) => {
    const text = (messageToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);
    setLastFailedMessage(null);

    try {
      const recentHistory = messages
        .filter((m) => m.id !== 'welcome' && !m.isError)
        .slice(-6)
        .map((m) => ({ sender: m.sender, text: m.text }));
      const data = await sendChatMessage(text, recentHistory);
      const assistantMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        text: data.answer || "I could not retrieve an answer. Please try again.",
        sources: Array.isArray(data.sources) ? data.sources : [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Unable to connect to the backend.';
      setLastFailedMessage(text);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'assistant',
          text: `Error: ${errorMsg}`,
          isError: true,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      if (onNotify) {
        onNotify('AI Chat request failed');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Chat Trigger Button */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close AI chat assistant" : "Chat with my AI Portfolio Assistant"}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative group flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-gradient-to-r from-[#171a26] via-[#1b1f2e] to-[#252014] text-slate-100 border border-[#e5c17d]/40 shadow-[0_8px_30px_rgba(0,0,0,0.6)] hover:border-[#e5c17d] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#e5c17d] focus:ring-offset-2 focus:ring-offset-[#060709]"
        >
          {/* Animated Gold Glow Aura */}
          <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-[#e5c17d]/30 to-amber-600/20 blur opacity-60 group-hover:opacity-100 transition duration-500 pointer-events-none" />

          <div className="relative flex items-center justify-center w-6 h-6 rounded-full bg-[#e5c17d]/15 text-[#e5c17d]">
            {isOpen ? <X className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
          </div>

          <span className="relative text-xs font-semibold tracking-wide text-slate-200 group-hover:text-white transition-colors">
            {isOpen ? "Close" : "Rithesh's AI"}
          </span>
        </motion.button>
      </div>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Rithesh's AI Chat"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed bottom-[4.25rem] sm:bottom-[4.5rem] right-3 sm:right-5 z-40 w-[calc(100vw-1.5rem)] sm:w-[355px] md:w-[370px] h-[400px] sm:h-[430px] max-h-[calc(100dvh-9rem)] flex flex-col bg-[#0c0e15]/95 backdrop-blur-xl border border-white/[0.12] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden"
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
                onClick={() => setIsOpen(false)}
                aria-label="Close chat window"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.08] transition-colors focus:outline-none focus:ring-2 focus:ring-[#e5c17d]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Message Thread */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 text-xs">
              {messages.map((msg) => (
                <div
                  key={msg.id}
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
                        <div className="text-slate-200 text-xs sm:text-sm">
                          <ReactMarkdown
                            components={{
                              h1: ({ children }) => <h3 className="text-sm sm:text-base font-bold text-white mt-3.5 mb-2 pb-1 border-b border-white/[0.08]">{children}</h3>,
                              h2: ({ children }) => <h3 className="text-sm sm:text-base font-bold text-white mt-3.5 mb-2 pb-1 border-b border-white/[0.08]">{children}</h3>,
                              h3: ({ children }) => <h4 className="text-xs sm:text-sm font-semibold text-[#e5c17d] mt-3 mb-1.5 flex items-center gap-1.5">{children}</h4>,
                              h4: ({ children }) => <h5 className="text-xs sm:text-sm font-semibold text-[#e5c17d] mt-2 mb-1">{children}</h5>,
                              p: ({ children }) => <p className="mb-2.5 last:mb-0 leading-relaxed text-slate-200 text-xs sm:text-sm">{children}</p>,
                              strong: ({ children }) => <strong className="font-semibold text-white tracking-wide">{children}</strong>,
                              ul: ({ children }) => <ul className="list-disc pl-5 space-y-1.5 my-2 marker:text-[#e5c17d] text-slate-300">{children}</ul>,
                              ol: ({ children }) => <ol className="list-decimal pl-5 space-y-1.5 my-2 marker:text-[#e5c17d] text-slate-300">{children}</ol>,
                              li: ({ children }) => <li className="leading-relaxed pl-0.5 text-slate-200 text-xs sm:text-sm">{children}</li>,
                              code: ({ children }) => <code className="px-1.5 py-0.5 rounded bg-white/[0.08] text-[#e5c17d] font-mono text-[11px] border border-white/[0.08]">{children}</code>,
                              pre: ({ children }) => <pre className="p-3 rounded-lg bg-black/50 border border-white/[0.08] overflow-x-auto my-2.5 text-[11px] font-mono text-slate-200">{children}</pre>,
                              blockquote: ({ children }) => <blockquote className="border-l-2 border-[#e5c17d] pl-3 my-2 text-slate-400 italic text-xs">{children}</blockquote>,
                              a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#e5c17d] underline hover:text-white transition-colors">{children}</a>,
                              hr: () => <hr className="border-white/[0.08] my-3" />
                            }}
                          >
                            {msg.text}
                          </ReactMarkdown>
                        </div>
                      )}

                      {/* Sources section */}
                      {msg.sources && msg.sources.length > 0 && (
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
                  <span className="text-[10px] text-slate-500 mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              ))}

              {/* Typing / Loading Indicator */}
              {isLoading && (
                <div className="flex items-start">
                  <div className="bg-[#141724] border border-white/[0.07] rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e5c17d] animate-pulse" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e5c17d] animate-pulse [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e5c17d] animate-pulse [animation-delay:0.4s]" />
                    <span className="text-[11px] text-slate-400 ml-1.5">Retrieving knowledge & generating...</span>
                  </div>
                </div>
              )}

              {/* Retry button for last failure */}
              {lastFailedMessage && !isLoading && (
                <div className="flex justify-center pt-1">
                  <button
                    onClick={() => handleSend(lastFailedMessage)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-xs text-[#e5c17d] border border-[#e5c17d]/30 transition-colors"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Retry Last Message</span>
                  </button>
                </div>
              )}

              {/* Suggested Questions (only show early in conversation) */}
              {messages.length <= 2 && !isLoading && (
                <div className="pt-2">
                  <p className="text-[11px] font-medium text-slate-400 mb-2 flex items-center gap-1">
                    <MessageSquare className="w-3 h-3 text-[#e5c17d]" />
                    <span>Suggested Questions:</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SUGGESTED_QUESTIONS.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(q)}
                        disabled={isLoading}
                        className="text-left text-[11px] px-2.5 py-1.5 rounded-lg bg-[#141724] hover:bg-[#1c2133] text-slate-300 hover:text-[#e5c17d] border border-white/[0.08] hover:border-[#e5c17d]/40 transition-colors focus:outline-none focus:ring-1 focus:ring-[#e5c17d]"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-2.5 border-t border-white/[0.08] bg-[#10131d]/90">
              <div className="relative flex items-center">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isLoading}
                  placeholder="Ask about Ritheshwaran's portfolio..."
                  aria-label="Ask a question to the AI assistant"
                  className="w-full bg-[#161a29] text-slate-100 placeholder:text-slate-500 text-xs rounded-xl pl-3 pr-9 py-2 border border-white/[0.1] focus:border-[#e5c17d] focus:outline-none focus:ring-1 focus:ring-[#e5c17d] transition-all disabled:opacity-50"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!inputMessage.trim() || isLoading}
                  aria-label="Send message"
                  className="absolute right-1.5 p-1.5 rounded-lg bg-[#e5c17d] hover:bg-[#f3d498] text-[#060709] disabled:opacity-30 disabled:cursor-not-allowed transition-all focus:outline-none focus:ring-2 focus:ring-[#e5c17d]"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
