import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { switchMap, withLatestFrom, map, catchError, filter } from 'rxjs/operators';

import { ClaudeApiService } from '../services/claude-api.service';
import {
  sendMessage,
  sendMessageSuccess,
  sendMessageFailure
} from './chat.actions';
import { selectAllMessages } from './chat.selectors';
import { Message } from './chat.state';

const generateId = (): string =>
  Math.random().toString(36).substring(2) + Date.now().toString(36);

@Injectable()
export class ChatEffects {

  constructor(
    private actions$: Actions,
    private store: Store,
    private claudeApi: ClaudeApiService
  ) {}

  sendMessage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(sendMessage),

      // Filter out empty messages
      filter(action => !!action.userText && action.userText.trim().length > 0),

      withLatestFrom(this.store.select(selectAllMessages)),

      switchMap(([, messages]) => {

        // Filter out any undefined/invalid messages before sending to API
        const validMessages = messages.filter(
          msg => msg && msg.role && msg.text && msg.text.trim().length > 0
        );

        return this.claudeApi.sendMessages(validMessages).pipe(

          map(aiText => {
            // Guard: make sure we got a valid response
            if (!aiText || aiText.trim().length === 0) {
              return sendMessageFailure({
                error: 'Empty response received from AI.'
              });
            }

            const aiMessage: Message = {
              id: generateId(),
              role: 'assistant',
              text: aiText.trim(),
              timestamp: new Date().toISOString()
            };
            return sendMessageSuccess({ aiMessage });
          }),

          catchError(err => {
            const errorMsg =
              err?.error?.error?.message ||
              err?.message ||
              'API call failed. Please check your API key or network.';
            return of(sendMessageFailure({ error: errorMsg }));
          })
        );
      })
    )
  );
}