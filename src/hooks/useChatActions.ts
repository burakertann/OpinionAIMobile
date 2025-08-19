import { useCallback } from 'react';
import { Keyboard } from 'react-native';
import { complete } from '../services/aiclient';
import type { ChatMessage } from '../chat/chat.types';

interface UseChatActionsParams {
  input: string;
  setInput: (value: string) => void;
  activeConvId: string;
  addMessage: (convId: string, message: ChatMessage) => void;
  setIsGenerating: (value: boolean) => void;
  setMode: (mode: 'chat' | 'listen') => void;
  ctrl: React.MutableRefObject<AbortController | null>;
}

export function useChatActions({
  input,
  setInput,
  activeConvId,
  addMessage,
  setIsGenerating,
  setMode,
  ctrl,
}: UseChatActionsParams) {

  const handleSend = useCallback(async () => {
    const text = input.trim();
    if (!text) return;

    // 1) Kullanıcı mesajı oluştur
    const userMsg: ChatMessage = {
      id: `${Date.now()}`,
      role: 'user',
      content: text,
      createdAt: Date.now(),
    };

    // 2) Aktif sohbete ekle
    addMessage(activeConvId, userMsg);
    setInput('');

    // 3) AI cevabı simülasyonu
    ctrl.current?.abort();
    ctrl.current = new AbortController();
    setIsGenerating(true);

    try {
      const answer = await complete({ 
        prompt: text, 
        signal: ctrl.current.signal 
      });
      
      const aiMsg: ChatMessage = {
        id: `${Date.now()}-a`,
        role: 'assistant',
        content: answer,
        createdAt: Date.now(),
      };

      addMessage(activeConvId, aiMsg);
    } catch (e: any) {
      if (e?.name !== 'AbortError') {
        console.warn('AI error:', e);
      }
    } finally {
      setIsGenerating(false);
    }
  }, [input, activeConvId, addMessage, setInput, setIsGenerating, ctrl]);

  const onMicPress = useCallback(() => {
    Keyboard.dismiss();
    setMode('listen');
  }, [setMode]);

  const onListenCancel = useCallback(() => {
    setMode('chat');
  }, [setMode]);

  const onListenFinish = useCallback(() => {
    setMode('chat');
  }, [setMode]);

  return {
    handleSend,
    onMicPress,
    onListenCancel,
    onListenFinish,
  };
}
