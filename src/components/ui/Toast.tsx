import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-full bg-[#13151f]/95 border border-[#e5c17d]/30 text-slate-200 text-sm shadow-[0_10px_35px_rgba(0,0,0,0.6)] backdrop-blur-md"
        >
          <div className="w-2 h-2 rounded-full bg-[#e5c17d] animate-pulse" />
          <Info className="w-4 h-4 text-[#e5c17d]" />
          <span>{message}</span>
          <button
            onClick={onClose}
            aria-label="Close notification"
            className="ml-2 text-slate-400 hover:text-white transition-colors p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
