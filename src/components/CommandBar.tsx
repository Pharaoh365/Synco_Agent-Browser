import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, Globe } from 'lucide-react';

interface CommandBarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (url: string) => void;
  onAskAgent: (query: string) => void;
}

export function CommandBar({ isOpen, onClose, onNavigate, onAskAgent }: CommandBarProps) {
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setInput('');
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Very basic heuristic: if it has spaces and no dot, it's a search/ask. Otherwise, navigate.
    if (input.includes(' ') && !input.includes('.')) {
      onAskAgent(input);
    } else {
      onNavigate(input);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl bg-neutral-900/90 backdrop-blur-2xl border border-neutral-700/50 shadow-2xl rounded-2xl overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="flex items-center px-4 py-3">
              <Search className="w-5 h-5 text-neutral-400 mr-3" />
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Search, type a URL, or ask OpenClaw..."
                className="flex-1 bg-transparent border-none outline-none text-lg text-neutral-100 placeholder-neutral-500 font-medium"
              />
              <div className="flex items-center gap-2 ml-4 text-xs font-medium text-neutral-500">
                <span className="flex items-center gap-1 bg-neutral-800 px-2 py-1 rounded-md">
                  <Globe className="w-3 h-3" /> URL
                </span>
                <span className="flex items-center gap-1 bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-md">
                  <Sparkles className="w-3 h-3" /> Ask
                </span>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
