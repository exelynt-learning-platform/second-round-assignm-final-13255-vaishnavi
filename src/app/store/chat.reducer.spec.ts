import { chatReducer } from './chat.reducer';
import { initialChatState } from './chat.state';
import {
  sendMessage,
  sendMessageSuccess,
  sendMessageFailure,
  clearChat,
  clearError
} from './chat.actions';

describe('Chat Reducer', () => {

  it('should return initial state', () => {
    const state = chatReducer(undefined, { type: '@@INIT' });
    expect(state).toEqual(initialChatState);
  });

  it('sendMessage: should set loading=true and add user message', () => {
    const state = chatReducer(initialChatState, sendMessage({ userText: 'Hello' }));
    expect(state.loading).toBeTrue();
    expect(state.messages.length).toBe(1);
    expect(state.messages[0].role).toBe('user');
    expect(state.messages[0].text).toBe('Hello');
  });

  it('sendMessageSuccess: should add AI message and set loading=false', () => {
    const aiMessage = {
      id: '2',
      role: 'assistant' as const,
      text: 'Hi there!',
      timestamp: ''
    };
    const prevState = { ...initialChatState, loading: true };
    const state = chatReducer(prevState, sendMessageSuccess({ aiMessage }));
    expect(state.loading).toBeFalse();
    expect(state.messages).toContain(aiMessage);
  });

  it('sendMessageFailure: should set error and loading=false', () => {
    const prevState = { ...initialChatState, loading: true };
    const state = chatReducer(prevState, sendMessageFailure({ error: 'API Error' }));
    expect(state.loading).toBeFalse();
    expect(state.error).toBe('API Error');
  });

  it('clearChat: should reset to initial state', () => {
    const dirtyState = {
      messages: [{ id: '1', role: 'user' as const, text: 'Hi', timestamp: '' }],
      loading: false,
      error: 'some error'
    };
    const state = chatReducer(dirtyState, clearChat());
    expect(state).toEqual(initialChatState);
  });

  it('clearError: should set error to null', () => {
    const stateWithError = { ...initialChatState, error: 'Something failed' };
    const state = chatReducer(stateWithError, clearError());
    expect(state.error).toBeNull();
  });

});