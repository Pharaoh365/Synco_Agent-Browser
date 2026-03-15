import { motion } from 'motion/react';
import { AgentState } from '../types';

interface AgentOrbProps {
  state: AgentState;
  onClick: () => void;
}

export function AgentOrb({ state, onClick }: AgentOrbProps) {
  const isListening = state === 'listening';
  const isSpeaking = state === 'speaking';
  const isProcessing = state === 'processing';

  let scale = 1;
  let opacity = 0.8;
  let boxShadow = '0 0 0 rgba(16, 185, 129, 0)';
  let backgroundColor = '#374151'; // neutral-700

  if (isListening) {
    scale = [1, 1.1, 1];
    opacity = [0.8, 1, 0.8];
    boxShadow = ['0 0 10px rgba(16, 185, 129, 0.4)', '0 0 30px rgba(16, 185, 129, 0.8)', '0 0 10px rgba(16, 185, 129, 0.4)'];
    backgroundColor = '#10b981'; // emerald-500
  } else if (isProcessing) {
    scale = [1, 0.9, 1.1, 1];
    opacity = 0.9;
    boxShadow = '0 0 15px rgba(59, 130, 246, 0.6)';
    backgroundColor = '#3b82f6'; // blue-500
  } else if (isSpeaking) {
    scale = [1, 1.05, 0.95, 1.1, 1];
    opacity = 1;
    boxShadow = ['0 0 20px rgba(139, 92, 246, 0.5)', '0 0 40px rgba(139, 92, 246, 0.9)', '0 0 20px rgba(139, 92, 246, 0.5)'];
    backgroundColor = '#8b5cf6'; // violet-500
  }

  return (
    <div className="relative flex items-center justify-center w-16 h-16 cursor-pointer" onClick={onClick}>
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          scale,
          opacity,
          boxShadow,
          backgroundColor
        }}
        transition={{
          duration: isSpeaking ? 0.5 : isListening ? 1.5 : isProcessing ? 0.8 : 0.2,
          repeat: state !== 'idle' ? Infinity : 0,
          ease: "easeInOut"
        }}
      />
      <div className="z-10 text-white text-xs font-bold tracking-wider opacity-80 mix-blend-overlay pointer-events-none">
        {state === 'idle' ? 'CLAW' : state.toUpperCase()}
      </div>
    </div>
  );
}
