import React from 'react';
import { Info, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-16 right-4 sm:bottom-18 sm:right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-full bg-[#13151f]/95 border border-[#e5c17d]/30 text-slate-200 text-xs sm:text-sm shadow-[0_10px_35px_rgba(0,0,0,0.6)] backdrop-blur-md"
    >
      <div className="w-2 h-2 rounded-full bg-[#e5c17d]" />
      <Info className="w-4 h-4 text-[#e5c17d]" />
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
        className="ml-1 text-slate-400 hover:text-white transition-colors p-1"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
