import { useState, useEffect } from 'react';
import { ShieldAlert, ArrowLeft, ArrowRight, RotateCw, Lock } from 'lucide-react';

interface AddressBarProps {
  url: string;
  onNavigate: (url: string) => void;
  blockedCount: number;
}

export function AddressBar({ url, onNavigate, blockedCount }: AddressBarProps) {
  const [inputUrl, setInputUrl] = useState(url);

  useEffect(() => {
    setInputUrl(url);
  }, [url]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate(inputUrl);
  };

  return (
    <div className="h-14 bg-neutral-900 border-b border-neutral-800 flex items-center px-4 gap-4 text-neutral-400">
      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-neutral-800 rounded-lg transition-colors disabled:opacity-50">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <button className="p-2 hover:bg-neutral-800 rounded-lg transition-colors disabled:opacity-50" disabled>
          <ArrowRight className="w-4 h-4" />
        </button>
        <button className="p-2 hover:bg-neutral-800 rounded-lg transition-colors">
          <RotateCw className="w-4 h-4" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 max-w-3xl flex items-center bg-neutral-800 rounded-xl px-4 py-2 border border-neutral-700 focus-within:border-emerald-500/50 focus-within:ring-1 focus-within:ring-emerald-500/50 transition-all">
        <Lock className="w-3.5 h-3.5 text-emerald-500 mr-3 flex-shrink-0" />
        <input
          type="text"
          value={inputUrl}
          onChange={(e) => setInputUrl(e.target.value)}
          className="bg-transparent border-none outline-none w-full text-sm text-neutral-200 placeholder-neutral-500 font-medium"
          placeholder="Search or enter web address"
        />
      </form>

      <div className="flex items-center gap-2 ml-auto">
        <div className="flex items-center gap-2 bg-neutral-800/50 px-3 py-1.5 rounded-lg border border-neutral-800 text-xs font-medium text-emerald-400">
          <ShieldAlert className="w-4 h-4" />
          <span>{blockedCount} Blocked</span>
        </div>
      </div>
    </div>
  );
}
