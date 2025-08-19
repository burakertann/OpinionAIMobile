// src/chat/chat.reducer.ts
import { ChatAction, ChatState, Message } from './chat.types';

const newId = () => `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

export const initialState: ChatState = {
  messages: [],
  phase: 'idle',
  input: '',
  quota: { used: 0, limit: 3 }, // free plan: 3 soru
  ui: { autoScroll: true },
};

export function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case 'SET_INPUT':
      return { ...state, input: action.text };

    case 'ADD_USER_MESSAGE': {
      const msg: Message = {
        id: action.id ?? newId(),
        role: 'user',
        content: action.text,
        status: 'final',
        createdAt: action.createdAt ?? Date.now(),
      };
      return { ...state, messages: [...state.messages, msg], input: '' };
    }

    case 'START_ASSISTANT_MESSAGE': {
      const msg: Message = {
        id: action.id ?? newId(),
        role: 'assistant',
        content: '',
        status: 'streaming',
        createdAt: action.createdAt ?? Date.now(),
      };
      return { ...state, messages: [...state.messages, msg] };
    }

    case 'APPEND_ASSISTANT_CHUNK': {
      // Son mesaj assistant + streaming ise chunk ekle
      if (state.messages.length === 0) return state;
      const last = state.messages[state.messages.length - 1];
      if (!(last.role === 'assistant' && last.status === 'streaming')) return state;

      const updated: Message = { ...last, content: last.content + action.chunk };
      const msgs = state.messages.slice(0, -1).concat(updated);
      return { ...state, messages: msgs };
    }

    case 'FINISH_ASSISTANT_MESSAGE': {
      if (state.messages.length === 0) return { ...state, phase: 'idle' };
      const last = state.messages[state.messages.length - 1];
      if (last.role !== 'assistant') return { ...state, phase: 'idle' };

      const updated: Message = { ...last, status: 'final' };
      const msgs = state.messages.slice(0, -1).concat(updated);
      return { ...state, messages: msgs, phase: 'idle' };
    }

    case 'SET_PHASE':
      return { ...state, phase: action.phase };

    case 'INCREMENT_QUOTA':
      return { ...state, quota: { ...state.quota, used: state.quota.used + 1 } };

    case 'OPEN_QUOTA_MODAL':
      return { ...state, phase: 'quota_limit' };

    case 'CLOSE_QUOTA_MODAL':
      return { ...state, phase: 'idle' };

    case 'HYDRATE':
      // Persist’ten gelen parçalı state’i uygula
      return {
        ...state,
        ...action.state,
        quota: { ...state.quota, ...(action.state?.quota ?? {}) },
        ui: { ...state.ui, ...(action.state?.ui ?? {}) },
      };

    default:
      return state;
  }
}
