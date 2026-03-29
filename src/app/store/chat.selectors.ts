import { createSelector, createFeatureSelector } from '@ngrx/store';
import { ChatState } from './chat.state';

// Points to the 'chat' key in the global NgRx store
const selectChatState = createFeatureSelector<ChatState>('chat');

// Individual selectors — used in components via store.select()
export const selectAllMessages = createSelector(
  selectChatState,
  (state) => state.messages
);

export const selectLoading = createSelector(
  selectChatState,
  (state) => state.loading
);

export const selectError = createSelector(
  selectChatState,
  (state) => state.error
);