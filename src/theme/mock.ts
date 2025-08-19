import { Msg } from '../theme/chat';
export const MOCK: Msg[] = [
  { id: 'a1', role: 'assistant', content: 'Merhaba! Nasıl yardımcı olabilirim?', createdAt: Date.now() - 5000 },
  { id: 'u1', role: 'user',      content: 'Astım nedir?',                          createdAt: Date.now() - 4000 },
  { id: 'a2', role: 'assistant', content: 'Astım, kronik bir solunum yolu hastalığıdır…', createdAt: Date.now() - 3000 },
];