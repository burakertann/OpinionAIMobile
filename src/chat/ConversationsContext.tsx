import React, { createContext, useContext, useMemo, useState } from 'react';
import { ChatMessage } from '../chat/chat.types';
import { mockMessages1, mockMessages2, mockMessages3 } from '../chat/mockMessages';

export type Conversation = { id: string; messages: ChatMessage[] };
export type ConversationMeta = { id: string; title: string; lastMsg: string; updatedAt: number };

const ellipsize = (s: string, n = 48) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
const toMeta = (conv: Conversation): ConversationMeta => {
  const msgs = conv.messages;
  const latest = msgs[0];
  const firstUser = msgs.find(m => m.role === 'user');
  const titleBase = firstUser?.content ?? 'Sohbet';
  const title = ellipsize(titleBase.replace(/\s+/g, ' ').trim(), 32);
  const lastMsg = ellipsize(latest?.content ?? '', 48);
  const updatedAt = latest?.createdAt ?? Date.now();
  return { id: conv.id, title, lastMsg, updatedAt };
};

type State = {
  conversations: Record<string, Conversation>;
  activeConvId: string;
  setActiveConvId: (id: string) => void;
  addMessage: (convId: string, msg: ChatMessage) => void;
  startNewConversation: () => string;
  conversationList: ConversationMeta[];
};

const Ctx = createContext<State | null>(null);

export function ConversationsProvider({ children }: { children: React.ReactNode }) {
  const [conversations, setConversations] = useState<Record<string, Conversation>>({
    'conv-1': { id: 'conv-1', messages: mockMessages1 },
    'conv-2': { id: 'conv-2', messages: mockMessages2 },
    'conv-3': { id: 'conv-3', messages: mockMessages3 },
  });
  const [activeConvId, setActiveConvId] = useState('conv-1');

  const addMessage = (convId: string, msg: ChatMessage) => {
    setConversations(prev => {
      const conv = prev[convId] ?? { id: convId, messages: [] };
      return { ...prev, [convId]: { ...conv, messages: [msg, ...conv.messages] } };
    });
  };

  const startNewConversation = () => {
    const newId = `conv-${Date.now()}`;
    setConversations(prev => ({ ...prev, [newId]: { id: newId, messages: [] } }));
    setActiveConvId(newId);
    return newId;
  };

  const conversationList = useMemo(
    () => Object.values(conversations).map(toMeta).sort((a, b) => b.updatedAt - a.updatedAt),
    [conversations]
  );

  return (
    <Ctx.Provider value={{
      conversations, activeConvId, setActiveConvId,
      addMessage, startNewConversation, conversationList
    }}>
      {children}
    </Ctx.Provider>
  );
}

export const useConversations = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error('useConversations must be used within ConversationsProvider');
  return v;
};
