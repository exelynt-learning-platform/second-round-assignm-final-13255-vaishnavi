import { Component, OnInit, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { selectLoading } from '../../store/chat.selectors';
import { sendMessage, clearChat } from '../../store/chat.actions';

@Component({
  selector: 'app-chat-input',
  templateUrl: './chat-input.component.html',
  styleUrls: ['./chat-input.component.css']
})
export class ChatInputComponent implements OnInit, OnDestroy {

  inputText: string = '';
  isLoading: boolean = false;  

  private loadingSub!: Subscription;

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.loadingSub = this.store
      .select(selectLoading)
      .subscribe(val => this.isLoading = val);
  }

  ngOnDestroy(): void {
    this.loadingSub.unsubscribe();
  }

  handleSend(): void {
    const trimmed = this.inputText.trim();
    if (!trimmed || this.isLoading) return;

    this.store.dispatch(sendMessage({ userText: trimmed }));
    this.inputText = '';
  }

  handleKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.handleSend();
    }
  }

  handleClear(): void {
    this.store.dispatch(clearChat());
  }
}