import { createReducer, on } from '@ngrx/store';
import { initialChatState } from './chat.state';
import {
  sendMessage,
  sendMessageSuccess,
  sendMessageFailure,
  clearChat,
  clearError
} from './chat.actions';

// Helper to generate unique IDs (Angular 16 safe)
const generateId = (): string =>
  Math.random().toString(36).substring(2) + Date.now().toString(36);

export const chatReducer = createReducer(
  initialChatState,

  on(sendMessage, (state, { userText }) => {
    // Guard: don't add empty messages
    if (!userText || !userText.trim()) {
      return state;
    }

    const userMessage = {
      id: generateId(),
      role: 'user' as const,
      text: userText.trim(),
      timestamp: new Date().toISOString()
    };

    return {
      ...state,
      loading: true,
      error: null,
      messages: [...state.messages, userMessage]
    };
  }),

  on(sendMessageSuccess, (state, { aiMessage }) => {
    // Guard: don't add if aiMessage is undefined
    if (!aiMessage || !aiMessage.text) {
      return { ...state, loading: false };
    }

    return {
      ...state,
      loading: false,
      messages: [...state.messages, aiMessage]
    };
  }),

  on(sendMessageFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error: error || 'Something went wrong.'
  })),

  on(clearChat, () => ({ ...initialChatState })),

  on(clearError, (state) => ({ ...state, error: null }))
);