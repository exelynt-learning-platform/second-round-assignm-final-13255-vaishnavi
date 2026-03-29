import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { Message } from '../store/chat.state';

interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{ text: string }>
    }
  }>;
}

@Injectable({ providedIn: 'root' })
export class ClaudeApiService {

  constructor(private http: HttpClient) {}

  sendMessages(messages: Message[]): Observable<string> {

    // Convert messages to Gemini format
    // Gemini uses 'model' instead of 'assistant'
    const contents = messages
      .filter(msg => msg.text && msg.text.trim().length > 0)
      .map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.text }]
      }));

    // v1beta supports gemini-2.5-flash
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${environment.claudeApiKey}`;

    const body = {
      contents: contents,
      generationConfig: {
        maxOutputTokens: 1024,
        temperature: 0.7
      }
    };

    return this.http.post<GeminiResponse>(url, body).pipe(
      map(response => {
        if (
          response &&
          response.candidates &&
          response.candidates.length > 0 &&
          response.candidates[0].content &&
          response.candidates[0].content.parts &&
          response.candidates[0].content.parts.length > 0
        ) {
          return response.candidates[0].content.parts[0].text;
        }
        return 'Sorry, I could not generate a response. Please try again.';
      })
    );
  }
}