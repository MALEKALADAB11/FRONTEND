import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChatPanelComponent } from './chat-panel';
import { CoachingService } from '../../services/coaching.service';

describe('ChatPanelComponent', () => {
  let fixture: ComponentFixture<ChatPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChatPanelComponent],
      providers: [CoachingService],
    }).compileComponents();
    fixture = TestBed.createComponent(ChatPanelComponent);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render initial messages', () => {
    const el: HTMLElement = fixture.nativeElement;
    const msgs = el.querySelectorAll('.chat-msg');
    expect(msgs.length).toBeGreaterThan(0);
  });

  it('should clear input after sending a message', () => {
    const component = fixture.componentInstance;
    component.messageInput = 'Hello';
    component.sendMessage();
    expect(component.messageInput).toBe('');
  });
});
