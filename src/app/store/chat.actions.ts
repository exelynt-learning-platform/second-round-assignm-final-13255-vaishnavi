import { createAction, props } from '@ngrx/store';
import { Message } from './chat.state';

// ── User sends a message ──────────────────────────────────────────────
export const sendMessage = createAction(
  '[Chat] Send Message',
  props<{ userText: string }>()
);

// ── API call succeeded ────────────────────────────────────────────────
export const sendMessageSuccess = createAction(
  '[Chat] Send Message Success',
  props<{ aiMessage: Message }>()
);

// ── API call failed ───────────────────────────────────────────────────
export const sendMessageFailure = createAction(
  '[Chat] Send Message Failure',
  props<{ error: string }>()
);

// ── Clear entire chat history ─────────────────────────────────────────
export const clearChat = createAction('[Chat] Clear Chat');

// ── Dismiss error banner ──────────────────────────────────────────────
export const clearError = createAction('[Chat] Clear Error');