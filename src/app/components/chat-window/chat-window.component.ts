import { Component, OnInit, AfterViewChecked, ElementRef, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { Message } from '../../store/chat.state';
import { selectAllMessages, selectLoading, selectError } from '../../store/chat.selectors';
import { clearError } from '../../store/chat.actions';

@Component({
  selector: 'app-chat-window',
  templateUrl: './chat-window.component.html',
  styleUrls: ['./chat-window.component.css']
})
export class ChatWindowComponent implements OnInit, AfterViewChecked {

  // Reference to invisible bottom div for auto-scroll
  @ViewChild('scrollAnchor') scrollAnchor!: ElementRef;

  // Observables from NgRx selectors
  messages$!: Observable<Message[]>;
  loading$!:  Observable<boolean>;
  error$!:    Observable<string | null>;

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.messages$ = this.store.select(selectAllMessages);
    this.loading$  = this.store.select(selectLoading);
    this.error$    = this.store.select(selectError);
  }

  // Auto scroll to bottom after every change
  ngAfterViewChecked(): void {
    if (this.scrollAnchor) {
      this.scrollAnchor.nativeElement.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // trackBy for performance — avoids re-rendering unchanged messages
  trackById(_: number, msg: Message): string {
    return msg.id;
  }

  dismissError(): void {
    this.store.dispatch(clearError());
  }
}