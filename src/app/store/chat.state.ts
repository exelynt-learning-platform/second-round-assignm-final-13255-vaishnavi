// Represents a single chat message
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

// The full NgRx state slice for chat
export interface ChatState {
  messages: Message[];   // All messages in the conversation
  loading: boolean;      // True while waiting for API response
  error: string | null;  // Error message, or null if none
}

// Initial state — empty chat, not loading, no error
export const initialChatState: ChatState = {
  messages: [],
  loading: false,
  error: null
};