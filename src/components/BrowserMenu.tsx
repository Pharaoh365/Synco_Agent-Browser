import { motion, AnimatePresence } from 'motion/react';
import { ThemeType } from '../types';
import { 
  Shield, 
  Gift, 
  Wallet, 
  Layout, 
  SplitSquareHorizontal, 
  Puzzle, 
  History, 
  Bookmark, 
  Settings, 
  Palette,
  X
} from 'lucide-react';

interface BrowserMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

export function BrowserMenu({ isOpen, onClose, currentTheme, onThemeChange }: BrowserMenuProps) {
  const themes: { id: ThemeType; name: string; class: string }[] = [
    { id: 'default', name: 'Solid Dark', class: 'bg-[#1A1A1C]' },
    { id: 'aurora', name: 'Aurora', class: 'bg-gradient-to-br from-indigo-500 via-pink-500 to-emerald-500' },
    { id: 'mesh', name: 'Mesh', class: 'bg-gradient-to-br from-pink-400 via-blue-500 to-red-500' },
    { id: 'ocean', name: 'Ocean', class: 'bg-gradient-to-br from-sky-600 to-blue-800' },
    { id: 'cyberpunk', name: 'Cyberpunk', class: 'bg-gradient-to-br from-yellow-400 via-rose-500 to-sky-500' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95, x: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed top-4 left-16 z-50 w-80 bg-neutral-900/95 backdrop-blur-2xl border border-neutral-700/50 shadow-2xl rounded-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="flex items-center justify-between p-4 border-b border-neutral-800/50">
              <h2 className="text-sm font-bold text-neutral-200 tracking-wide">Browser Menu</h2>
              <button onClick={onClose} className="p-1 hover:bg-neutral-800 rounded-md text-neutral-400 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-2 space-y-1 scrollbar-hide">
              {/* Brave Features */}
              <div className="px-2 py-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Privacy & Web3</div>
              <MenuItem icon={<Shield className="w-4 h-4 text-orange-500" />} label="Shields & Privacy" />
              <MenuItem icon={<Gift className="w-4 h-4 text-purple-500" />} label="Brave Rewards" />
              <MenuItem icon={<Wallet className="w-4 h-4 text-blue-400" />} label="Crypto Wallet" />

              <div className="h-px bg-neutral-800/50 my-2 mx-2" />

              {/* Comet Features */}
              <div className="px-2 py-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Productivity</div>
              <MenuItem icon={<Layout className="w-4 h-4 text-emerald-400" />} label="Workspaces" />
              <MenuItem icon={<SplitSquareHorizontal className="w-4 h-4 text-sky-400" />} label="Split View" />
              <MenuItem icon={<Puzzle className="w-4 h-4 text-yellow-400" />} label="Extensions" />

              <div className="h-px bg-neutral-800/50 my-2 mx-2" />

              {/* Standard Features */}
              <MenuItem icon={<History className="w-4 h-4 text-neutral-400" />} label="History" />
              <MenuItem icon={<Bookmark className="w-4 h-4 text-neutral-400" />} label="Bookmarks" />
              <MenuItem icon={<Settings className="w-4 h-4 text-neutral-400" />} label="Settings" />

              <div className="h-px bg-neutral-800/50 my-2 mx-2" />

              {/* Theme Selector */}
              <div className="px-2 py-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider flex items-center gap-1">
                <Palette className="w-3 h-3" /> Lively Wallpapers
              </div>
              <div className="grid grid-cols-5 gap-2 p-2">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => onThemeChange(t.id)}
                    className={`aspect-square rounded-full border-2 transition-all ${
                      currentTheme === t.id ? 'border-white scale-110 shadow-lg' : 'border-transparent hover:scale-105'
                    } ${t.class}`}
                    title={t.name}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function MenuItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-neutral-800/80 text-neutral-300 hover:text-white transition-colors text-sm font-medium">
      {icon}
      <span>{label}</span>
    </button>
  );
}
