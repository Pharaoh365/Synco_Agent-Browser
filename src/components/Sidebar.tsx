import { Tab } from '../types';
import { Plus, X, Settings, LayoutGrid, Search, Shield, ChevronRight, Github, Twitter, Figma, Calendar, Mail, FileText, Globe, Menu } from 'lucide-react';

interface SidebarProps {
  tabs: Tab[];
  activeTabId: string;
  onTabClick: (id: string) => void;
  onTabClose: (id: string) => void;
  onTabAdd: () => void;
  onOpenCommandBar: () => void;
  onOpenMenu: () => void;
  blockedCount: number;
}

const getIconForUrl = (url: string) => {
  if (url.includes('github.com')) return <Github className="w-5 h-5" />;
  if (url.includes('twitter.com')) return <Twitter className="w-5 h-5 text-blue-400" />;
  if (url.includes('figma.com')) return <Figma className="w-5 h-5 text-pink-400" />;
  if (url.includes('notion.so')) return <FileText className="w-5 h-5 text-neutral-200" />;
  if (url.includes('calendar.google')) return <Calendar className="w-4 h-4 text-blue-500" />;
  if (url.includes('mail.google')) return <Mail className="w-4 h-4 text-red-500" />;
  return <Globe className="w-4 h-4 text-neutral-400" />;
};

export function Sidebar({ tabs, activeTabId, onTabClick, onTabClose, onTabAdd, onOpenCommandBar, onOpenMenu, blockedCount }: SidebarProps) {
  const favorites = tabs.filter(t => t.isFavorite);
  const pinned = tabs.filter(t => t.isPinned);
  const today = tabs.filter(t => !t.isFavorite && !t.isPinned);

  const activeTab = tabs.find(t => t.id === activeTabId);

  return (
    <div className="w-64 bg-neutral-900/60 flex flex-col h-full text-neutral-300 rounded-xl overflow-hidden shadow-2xl border border-neutral-800/50 backdrop-blur-2xl">
      {/* Window Controls & Menu */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <button onClick={onOpenMenu} className="p-1 hover:bg-neutral-800/80 rounded-md text-neutral-400 hover:text-white transition-colors">
          <Menu className="w-4 h-4" />
        </button>
      </div>

      {/* URL / Search Bar Trigger */}
      <div className="px-3 py-2">
        <button 
          onClick={onOpenCommandBar}
          className="w-full flex items-center gap-2 bg-neutral-800/50 hover:bg-neutral-800 border border-neutral-700/50 rounded-lg px-3 py-2 text-sm text-neutral-400 transition-colors shadow-inner group"
        >
          <Search className="w-4 h-4" />
          <span className="truncate flex-1 text-left">{activeTab?.url.replace(/^https?:\/\//, '') || 'Search or type URL...'}</span>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-emerald-500/80">
              <Shield className="w-3 h-3" />
              <span className="text-[10px] font-bold">{blockedCount}</span>
            </div>
            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-neutral-700/50 text-neutral-500 group-hover:text-neutral-400 transition-colors border border-neutral-700">⌘T</span>
          </div>
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto py-2 px-3 space-y-6 scrollbar-hide">
        
        {/* Favorites Grid */}
        {favorites.length > 0 && (
          <div className="grid grid-cols-4 gap-2 px-1">
            {favorites.map(tab => (
              <button
                key={tab.id}
                onClick={() => onTabClick(tab.id)}
                className={`aspect-square rounded-xl flex items-center justify-center transition-all ${
                  activeTabId === tab.id 
                    ? 'bg-neutral-800 shadow-md border border-neutral-700/50' 
                    : 'hover:bg-neutral-800/50 border border-transparent'
                }`}
                title={tab.title}
              >
                {getIconForUrl(tab.url)}
              </button>
            ))}
          </div>
        )}

        {/* Pinned Tabs */}
        {pinned.length > 0 && (
          <div className="space-y-1">
            <div className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider mb-2 px-2 flex items-center gap-1">
              <ChevronRight className="w-3 h-3" /> Pinned
            </div>
            {pinned.map(tab => (
              <div
                key={tab.id}
                onClick={() => onTabClick(tab.id)}
                className={`group flex items-center justify-between px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
                  activeTabId === tab.id 
                    ? 'bg-neutral-800 text-white shadow-sm' 
                    : 'hover:bg-neutral-800/50 text-neutral-400'
                }`}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  {getIconForUrl(tab.url)}
                  <span className="truncate text-sm font-medium">{tab.title || tab.url}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Divider */}
        <div className="h-px bg-neutral-800/50 mx-2" />

        {/* Today Tabs */}
        <div className="space-y-1">
          <div className="flex items-center justify-between px-2 mb-2">
            <div className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">Today</div>
            <button onClick={onTabAdd} className="p-1 hover:bg-neutral-800 rounded-md transition-colors text-neutral-400 hover:text-white">
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          {today.map(tab => (
            <div
              key={tab.id}
              onClick={() => onTabClick(tab.id)}
              className={`group flex items-center justify-between px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
                activeTabId === tab.id 
                  ? 'bg-neutral-800 text-white shadow-sm' 
                  : 'hover:bg-neutral-800/50 text-neutral-400'
              }`}
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <div className={`w-1.5 h-1.5 rounded-full ${activeTabId === tab.id ? 'bg-emerald-500' : 'bg-transparent'}`} />
                <span className="truncate text-sm font-medium">{tab.title || tab.url}</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onTabClose(tab.id);
                }}
                className={`p-1 rounded-md opacity-0 group-hover:opacity-100 hover:bg-neutral-700 transition-all ${
                  activeTabId === tab.id ? 'opacity-100' : ''
                }`}
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Space Switcher / Settings */}
      <div className="p-3 border-t border-neutral-800/50 flex items-center justify-between text-neutral-500 bg-neutral-900/30">
        <div className="flex items-center gap-2 px-2 py-1.5 hover:bg-neutral-800 rounded-lg cursor-pointer transition-colors">
          <div className="w-4 h-4 rounded bg-gradient-to-br from-indigo-500 to-purple-500" />
          <span className="text-sm font-medium text-neutral-300">Personal</span>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-1.5 hover:bg-neutral-800 hover:text-white rounded-lg transition-colors">
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-neutral-800 hover:text-white rounded-lg transition-colors">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
