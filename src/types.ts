export interface Tab {
  id: string;
  url: string;
  title: string;
  isPinned?: boolean;
  isFavorite?: boolean;
}

export type AgentState = 'idle' | 'listening' | 'processing' | 'speaking';

export interface AgentMessage {
  id: string;
  role: 'user' | 'agent';
  text: string;
  timestamp: number;
}

export type ThemeType = 'default' | 'aurora' | 'mesh' | 'ocean' | 'cyberpunk';
