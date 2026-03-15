import { useState, useCallback, useEffect } from 'react';
import { Tab, ThemeType } from '../types';

export function useBrowserState() {
  const [tabs, setTabs] = useState<Tab[]>([
    { id: 'fav1', url: 'https://github.com', title: 'GitHub', isFavorite: true },
    { id: 'fav2', url: 'https://twitter.com', title: 'Twitter', isFavorite: true },
    { id: 'fav3', url: 'https://figma.com', title: 'Figma', isFavorite: true },
    { id: 'fav4', url: 'https://notion.so', title: 'Notion', isFavorite: true },
    { id: 'pin1', url: 'https://calendar.google.com', title: 'Calendar', isPinned: true },
    { id: 'pin2', url: 'https://mail.google.com', title: 'Gmail', isPinned: true },
    { id: '1', url: 'https://en.wikipedia.org/wiki/Artificial_intelligence', title: 'Artificial Intelligence - Wikipedia' }
  ]);
  const [activeTabId, setActiveTabId] = useState<string>('1');
  const [blockedCount, setBlockedCount] = useState(142);
  const [isCommandBarOpen, setIsCommandBarOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeType>('aurora');

  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];

  const addTab = useCallback((url: string = 'https://example.com') => {
    const newTab: Tab = {
      id: Date.now().toString(),
      url,
      title: 'New Tab'
    };
    setTabs(prev => [...prev, newTab]);
    setActiveTabId(newTab.id);
  }, []);

  const closeTab = useCallback((id: string) => {
    setTabs(prev => {
      const newTabs = prev.filter(t => t.id !== id);
      if (newTabs.length === 0) {
        const fallback: Tab = { id: Date.now().toString(), url: 'https://example.com', title: 'New Tab' };
        setActiveTabId(fallback.id);
        return [fallback];
      }
      if (id === activeTabId) {
        // Find the last non-favorite tab, or just the last tab
        const normalTabs = newTabs.filter(t => !t.isFavorite);
        if (normalTabs.length > 0) {
          setActiveTabId(normalTabs[normalTabs.length - 1].id);
        } else {
          setActiveTabId(newTabs[newTabs.length - 1].id);
        }
      }
      return newTabs;
    });
  }, [activeTabId]);

  const navigate = useCallback((url: string) => {
    let finalUrl = url;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      finalUrl = `https://${url}`;
    }
    
    // If we are on a favorite or pinned tab, maybe we should open a new tab instead of navigating it?
    // For simplicity, let's just navigate the current tab unless it's a favorite.
    const currentTab = tabs.find(t => t.id === activeTabId);
    if (currentTab?.isFavorite) {
      addTab(finalUrl);
    } else {
      setTabs(prev => prev.map(t => t.id === activeTabId ? { ...t, url: finalUrl, title: finalUrl } : t));
    }
    
    setBlockedCount(prev => prev + Math.floor(Math.random() * 15) + 1);
    setIsCommandBarOpen(false);
  }, [activeTabId, tabs, addTab]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 't') {
        e.preventDefault();
        setIsCommandBarOpen(true);
      } else if (e.key === 'Escape') {
        setIsCommandBarOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return {
    tabs,
    activeTabId,
    activeTab,
    blockedCount,
    isCommandBarOpen,
    setIsCommandBarOpen,
    isMenuOpen,
    setIsMenuOpen,
    theme,
    setTheme,
    setActiveTabId,
    addTab,
    closeTab,
    navigate
  };
}
