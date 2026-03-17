import { Component, inject, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CoachingService } from '../../services/coaching.service';

@Component({
  selector: 'app-chat-panel',
  standalone: true,
  imports: [DatePipe, FormsModule],
  templateUrl: './chat-panel.html',
  styleUrl: './chat-panel.scss',
})
export class ChatPanelComponent implements AfterViewChecked {
  protected readonly coachingService = inject(CoachingService);

  @ViewChild('messagesContainer') private messagesContainer!: ElementRef<HTMLDivElement>;

  messageInput = '';
  private _shouldScroll = false;

  ngAfterViewChecked(): void {
    if (this._shouldScroll) {
      this._scrollToBottom();
      this._shouldScroll = false;
    }
  }

  sendMessage(): void {
    const text = this.messageInput.trim();
    if (!text) return;
    this.messageInput = '';
    this._shouldScroll = true;
    this.coachingService.sendMessage(text);
    setTimeout(() => { this._shouldScroll = true; }, 1600);
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  private _scrollToBottom(): void {
    try {
      const el = this.messagesContainer?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    } catch {}
  }
}
