import { useBrowserState } from '../hooks/useBrowserState';
import { useAgent } from '../hooks/useAgent';
import { Sidebar } from './Sidebar';
import { Viewport } from './Viewport';
import { AgentOverlay } from './AgentOverlay';
import { CommandBar } from './CommandBar';
import { BrowserMenu } from './BrowserMenu';
import { DynamicBackground } from './DynamicBackground';

export function BrowserShell() {
  const {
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
  } = useBrowserState();

  const {
    state,
    transcript,
    messages,
    toggleListening,
    sendTextCommand
  } = useAgent(activeTab.url);

  // Simple handler to send text to the agent
  const handleAskAgent = (query: string) => {
    sendTextCommand(query);
  };

  return (
    <div className="relative flex h-screen w-full text-neutral-200 overflow-hidden font-sans p-2 gap-2">
      <DynamicBackground theme={theme} />
      
      <div className="relative z-10 flex h-full w-full gap-2">
        <Sidebar
          tabs={tabs}
          activeTabId={activeTabId}
          onTabClick={setActiveTabId}
          onTabClose={closeTab}
          onTabAdd={() => addTab()}
          onOpenCommandBar={() => setIsCommandBarOpen(true)}
          onOpenMenu={() => setIsMenuOpen(true)}
          blockedCount={blockedCount}
        />
        
        <div className="flex-1 flex flex-col relative bg-white rounded-xl overflow-hidden shadow-2xl border border-neutral-800/50">
          <div className="flex-1 relative">
            <Viewport url={activeTab.url} />
            <AgentOverlay
              state={state}
              messages={messages}
              transcript={transcript}
              onToggleListening={toggleListening}
            />
          </div>
        </div>
      </div>

      <CommandBar
        isOpen={isCommandBarOpen}
        onClose={() => setIsCommandBarOpen(false)}
        onNavigate={navigate}
        onAskAgent={handleAskAgent}
      />

      <BrowserMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        currentTheme={theme}
        onThemeChange={setTheme}
      />
    </div>
  );
}
