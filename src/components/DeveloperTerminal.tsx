import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Terminal, X } from 'lucide-react';
import {
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
  SOCIAL_LINKS
} from '../data/portfolioData';

interface DeveloperTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TerminalEntry {
  id: number;
  command?: string;
  output: string;
}

const WELCOME_ENTRY: TerminalEntry = {
  id: 0,
  output:
    "Ritheshwaran M. — Portfolio CLI (read-only)\nType 'help' to see available commands."
};

function runSafeCommand(raw: string): string | 'CLEAR' {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return '';

  switch (cmd) {
    case 'help':
      return [
        'Available commands:',
        '  help      - Show this command list',
        '  about     - Profile and education summary',
        '  skills    - Technical skill categories',
        '  projects  - List the five selected projects',
        '  github    - GitHub profile & repository links',
        '  contact   - Email and LinkedIn links',
        '  clear     - Clear terminal output'
      ].join('\n');

    case 'about':
      return `${PERSONAL_INFO.name} — ${PERSONAL_INFO.headline}\nStatus: ${PERSONAL_INFO.status}\n\n${PERSONAL_INFO.aboutDescription}`;

    case 'skills':
      return SKILL_CATEGORIES.map(
        (cat) => `${cat.title}:\n  ${cat.skills.join(', ')}`
      ).join('\n\n');

    case 'projects':
      return PROJECTS.map(
        (p) => `${p.number}. ${p.title}\n   ${p.category}\n   Tech: ${p.technologies.join(', ')}`
      ).join('\n\n');

    case 'github': {
      const repoLines = PROJECTS.filter((p) => p.githubUrl).map(
        (p) => `  - ${p.shortTitle}: ${p.githubUrl}`
      );
      return `Profile: ${SOCIAL_LINKS.github}\n\nPublished Repositories:\n${repoLines.join('\n')}`;
    }

    case 'contact':
      return `Email: ${SOCIAL_LINKS.email}\nLinkedIn: ${SOCIAL_LINKS.linkedin}\nGitHub: ${SOCIAL_LINKS.github}`;

    case 'clear':
      return 'CLEAR';

    default:
      return `Unknown command: "${raw.trim()}". Type 'help' to see available commands.`;
  }
}

export default function DeveloperTerminal({ isOpen, onClose }: DeveloperTerminalProps) {
  const [entries, setEntries] = useState<TerminalEntry[]>([WELCOME_ENTRY]);
  const [input, setInput] = useState('');
  const outputRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const el = outputRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;

    const result = runSafeCommand(raw);
    setInput('');

    if (result === 'CLEAR') {
      setEntries([]);
      return;
    }

    const id = nextIdRef.current++;
    setEntries((prev) => [...prev, { id, command: raw, output: result }]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Developer Terminal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
    >
      <div className="w-full max-w-2xl h-[420px] sm:h-[460px] max-h-[85dvh] rounded-2xl bg-[#090b10] border border-[#e5c17d]/30 shadow-2xl flex flex-col overflow-hidden font-mono">
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08] bg-[#0f121a]">
          <div className="flex items-center gap-2 text-xs text-slate-200">
            <Terminal className="w-3.5 h-3.5 text-[#e5c17d]" />
            <span>rithesh@portfolio:~</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close developer terminal"
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Output area */}
        <div
          ref={outputRef}
          className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-3 text-xs leading-relaxed"
        >
          {entries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              {entry.command && (
                <div className="text-[#e5c17d] break-all">
                  <span className="text-emerald-400 mr-2">$</span>
                  {entry.command}
                </div>
              )}
              {entry.output && (
                <pre className="whitespace-pre-wrap break-words text-slate-300 font-mono">
                  {entry.output}
                </pre>
              )}
            </div>
          ))}
        </div>

        {/* Input form (no autoFocus so mobile keyboard doesn't pop up unexpectedly) */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 px-4 py-2.5 border-t border-white/[0.08] bg-[#0d1018]"
        >
          <span className="text-emerald-400 text-xs shrink-0">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type 'help'..."
            aria-label="Terminal command input"
            autoComplete="off"
            spellCheck={false}
            className="flex-1 bg-transparent text-slate-100 placeholder:text-slate-500 text-xs focus:outline-none min-w-0"
          />
          <button
            type="submit"
            className="px-2.5 py-1 rounded bg-[#e5c17d]/15 hover:bg-[#e5c17d]/25 text-[#e5c17d] text-[11px] border border-[#e5c17d]/30 transition-colors cursor-pointer shrink-0"
          >
            Run
          </button>
        </form>
      </div>
    </div>
  );
}
