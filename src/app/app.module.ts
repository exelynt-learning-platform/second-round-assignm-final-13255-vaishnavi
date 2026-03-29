import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

// NgRx
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';

// Components
import { AppComponent } from './app.component';
import { ChatInputComponent } from './components/chat-input/chat-input.component';
import { ChatWindowComponent } from './components/chat-window/chat-window.component';
import { MessageBubbleComponent } from './components/message-bubble/message-bubble.component';

// Store
import { chatReducer } from './store/chat.reducer';
import { ChatEffects } from './store/chat.effects';
import { environment } from '../environments/environment';

@NgModule({
  declarations: [
    AppComponent,
    ChatInputComponent,
    ChatWindowComponent,
    MessageBubbleComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    // Register chat reducer under 'chat' key in global store
    StoreModule.forRoot({ chat: chatReducer }),
    // Register Effects
    EffectsModule.forRoot([ChatEffects]),
    // Redux DevTools — disabled in production
    StoreDevtoolsModule.instrument({
      maxAge: 25,
      logOnly: environment.production
    })
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}