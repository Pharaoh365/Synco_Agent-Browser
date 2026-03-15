import { useState, useCallback, useRef, useEffect } from 'react';
import { AgentState, AgentMessage } from '../types';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export function useAgent(currentUrl: string) {
  const [state, setState] = useState<AgentState>('idle');
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef<any>(null);

  const transcriptRef = useRef('');
  const urlRef = useRef('');

  useEffect(() => {
    transcriptRef.current = transcript;
  }, [transcript]);

  useEffect(() => {
    urlRef.current = currentUrl;
  }, [currentUrl]);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        setTranscript(finalTranscript || interimTranscript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setState('idle');
      };

      recognitionRef.current.onend = () => {
        if (state === 'listening') {
          // If it ended naturally, process the command
          processCommand(transcriptRef.current);
        }
      };
    }
  }, [state]);

  const processCommand = async (finalText: string) => {
    if (!finalText.trim()) {
      setState('idle');
      return;
    }

    setState('processing');
    const userMessage: AgentMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: finalText,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, userMessage]);
    
    setTranscript('');

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `User is currently browsing: ${urlRef.current}\n\nUser says: ${finalText}`,
        config: {
          systemInstruction: 'You are OpenClaw, an integrated AI browser agent. Keep responses concise, conversational, and helpful. You are helping the user navigate the web and process information. You can see the URL they are browsing. Use the googleSearch tool to find information about the page they are on if they ask about it.',
          tools: [{ googleSearch: {} }]
        }
      });

      const replyText = response.text || 'I am not sure how to respond to that.';
      const agentMessage: AgentMessage = {
        id: (Date.now() + 1).toString(),
        role: 'agent',
        text: replyText,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, agentMessage]);
      speak(replyText);
    } catch (error) {
      console.error('Gemini API Error:', error);
      setState('idle');
    }
  };

  const speak = (text: string) => {
    setState('speaking');
    window.speechSynthesis.cancel(); // Interrupt any ongoing speech
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Try to find a good voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Natural')) || voices[0];
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    
    utterance.rate = 1.1; // Slightly faster for a more natural conversational feel
    
    utterance.onend = () => {
      setState('idle');
    };
    
    utterance.onerror = () => {
      setState('idle');
    };

    window.speechSynthesis.speak(utterance);
  };

  const toggleListening = useCallback(() => {
    if (state === 'listening') {
      recognitionRef.current?.stop();
      setState('processing');
    } else {
      // Interrupt agent if it's speaking
      if (state === 'speaking') {
        window.speechSynthesis.cancel();
      }
      setTranscript('');
      setState('listening');
      try {
        recognitionRef.current?.start();
      } catch (e) {
        console.error('Could not start recognition', e);
      }
    }
  }, [state]);

  const sendTextCommand = (text: string) => {
    processCommand(text);
  };

  return {
    state,
    transcript,
    messages,
    toggleListening,
    sendTextCommand
  };
}
