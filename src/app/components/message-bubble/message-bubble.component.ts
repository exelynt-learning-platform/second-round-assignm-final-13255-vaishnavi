import { Component, Input, OnChanges } from '@angular/core';
import { Message } from '../../store/chat.state';

@Component({
  selector: 'app-message-bubble',
  templateUrl: './message-bubble.component.html',
  styleUrls: ['./message-bubble.component.css']
})
export class MessageBubbleComponent {

  @Input() message!: Message;

  get isUser(): boolean {
    // Safety check — return false if message is undefined
    if (!this.message || !this.message.role) return false;
    return this.message.role === 'user';
  }

  get formattedTime(): string {
    if (!this.message || !this.message.timestamp) return '';
    return new Date(this.message.timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}