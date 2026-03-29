import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { chatReducer } from './store/chat.reducer';
import { ChatEffects } from './store/chat.effects';
import { ChatInputComponent } from './components/chat-input/chat-input.component';
import { ChatWindowComponent } from './components/chat-window/chat-window.component';
import { MessageBubbleComponent } from './components/message-bubble/message-bubble.component';

describe('AppComponent', () => {

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        AppComponent,
        ChatInputComponent,
        ChatWindowComponent,
        MessageBubbleComponent
      ],
      imports: [
        FormsModule,
        HttpClientModule,
        StoreModule.forRoot({ chat: chatReducer }),
        EffectsModule.forRoot([ChatEffects])
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

});
