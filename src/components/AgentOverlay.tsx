import { AgentState, AgentMessage } from '../types';
import { AgentOrb } from './AgentOrb';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff, MessageSquareText } from 'lucide-react';

interface AgentOverlayProps {
  state: AgentState;
  messages: AgentMessage[];
  transcript: string;
  onToggleListening: () => void;
}

export function AgentOverlay({ state, messages, transcript, onToggleListening }: AgentOverlayProps) {
  const latestMessage = messages[messages.length - 1];
  const showTranscript = transcript || (latestMessage && latestMessage.role === 'agent' && state !== 'idle');

  return (
    <div className="absolute bottom-8 right-8 z-50 flex flex-col items-end gap-4 pointer-events-none">
      
      <AnimatePresence>
        {showTranscript && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="max-w-md bg-neutral-900/90 backdrop-blur-xl border border-neutral-800/50 p-4 rounded-2xl shadow-2xl pointer-events-auto"
          >
            {transcript ? (
              <div className="flex items-start gap-3 text-emerald-400">
                <Mic className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p className="text-sm font-medium leading-relaxed">{transcript}</p>
              </div>
            ) : latestMessage?.role === 'agent' ? (
              <div className="flex items-start gap-3 text-neutral-200">
                <MessageSquareText className="w-5 h-5 mt-0.5 text-violet-400 flex-shrink-0" />
                <p className="text-sm font-medium leading-relaxed">{latestMessage.text}</p>
              </div>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pointer-events-auto bg-neutral-900/80 backdrop-blur-xl p-2 rounded-full border border-neutral-800/50 shadow-2xl flex items-center gap-4">
        <div className="pl-2">
          <AgentOrb state={state} onClick={onToggleListening} />
        </div>
        <button
          onClick={onToggleListening}
          className={`p-4 rounded-full transition-all ${
            state === 'listening' 
              ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30' 
              : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white'
          }`}
        >
          {state === 'listening' ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
}
