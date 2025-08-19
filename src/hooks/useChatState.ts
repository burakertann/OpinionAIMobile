import { useState, useRef, useCallback } from 'react';
import type { ChatMessage } from '../chat/chat.types';
import { mockMessages1, mockMessages2, mockMessages3 } from '../chat/mockMessages';

export type Conversation = { id: string; messages: ChatMessage[] };
export type ConversationMeta = { id: string; title: string; lastMsg: string; updatedAt: number };
export type Mode = 'chat' | 'listen';
export type SttStatus = 'idle' | 'recording' | 'processing' | 'error';

const ellipsize = (s: string, n = 48) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

function toMeta(conv: Conversation): ConversationMeta {
  const msgs = conv.messages;
  const latest = msgs[0];
  const firstUser = msgs.find(m => m.role === 'user');
  const titleBase = firstUser?.content ?? 'Sohbet';
  const title = ellipsize(titleBase.replace(/\s+/g, ' ').trim(), 32);
  const lastMsg = ellipsize(latest?.content ?? '', 48);
  const updatedAt = latest?.createdAt ?? Date.now();
  return { id: conv.id, title, lastMsg, updatedAt };
}

export function useChatState() {
  const [conversations, setConversations] = useState<Record<string, Conversation>>({
    'conv-1': { id: 'conv-1', messages: mockMessages1 },
    'conv-2': { id: 'conv-2', messages: mockMessages2 },
    'conv-3': { id: 'conv-3', messages: mockMessages3 },
  });
  
  const [activeConvId, setActiveConvId] = useState<string>('conv-1');
  const [input, setInput] = useState('');
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [inputBarHeight, setInputBarHeight] = useState(0);
  const [mode, setMode] = useState<Mode>('chat');
  const [sttStatus, setSttStatus] = useState<SttStatus>('idle');
  
  const ctrl = useRef<AbortController | null>(null);
  const initialAssistantCountRef = useRef(0);
  const hasPopupShownRef = useRef(false);
  const sttPartialRef = useRef<string>('');

  const activeMessages = conversations[activeConvId]?.messages ?? [];

  const conversationList = Object.values(conversations)
    .map(toMeta)
    .sort((a, b) => b.updatedAt - a.updatedAt);

  const startNewConversation = useCallback(() => {
    const newId = `conv-${Date.now()}`;
    setConversations(prev => ({
      ...prev,
      [newId]: { id: newId, messages: [] },
    }));
    setActiveConvId(newId);
    setDrawerOpen(false);
  }, []);

  const addMessage = useCallback((convId: string, message: ChatMessage) => {
    setConversations(prev => {
      const conv = prev[convId] ?? { id: convId, messages: [] };
      return {
        ...prev,
        [convId]: { ...conv, messages: [message, ...conv.messages] },
      };
    });
  }, []);

  return {
    // State
    conversations,
    activeConvId,
    input,
    isAtBottom,
    isGenerating,
    showPopup,
    drawerOpen,
    inputBarHeight,
    mode,
    sttStatus,
    activeMessages,
    conversationList,
    
    // Setters
    setActiveConvId,
    setInput,
    setIsAtBottom,
    setIsGenerating,
    setShowPopup,
    setDrawerOpen,
    setInputBarHeight,
    setMode,
    setSttStatus,
    
    // Actions
    startNewConversation,
    addMessage,
    
    // Refs
    ctrl,
    initialAssistantCountRef,
    hasPopupShownRef,
    sttPartialRef,
  };
}
