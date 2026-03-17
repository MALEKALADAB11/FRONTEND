import { TestBed } from '@angular/core/testing';
import { CoachingService } from './coaching.service';

describe('CoachingService', () => {
  let service: CoachingService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [CoachingService] });
    service = TestBed.inject(CoachingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have initial coaching cards', () => {
    expect(service.coachingCards().length).toBeGreaterThan(0);
  });

  it('should have initial chat messages', () => {
    expect(service.chatMessages().length).toBeGreaterThan(0);
  });

  it('should add user message when sendMessage is called', () => {
    const initialCount = service.chatMessages().length;
    service.sendMessage('Hello');
    expect(service.chatMessages().length).toBe(initialCount + 1);
    expect(service.isTyping()).toBe(true);
  });

  it('should add AI response after delay', async () => {
    const initialCount = service.chatMessages().length;
    service.sendMessage('Hello');
    await new Promise(resolve => setTimeout(resolve, 1600));
    expect(service.chatMessages().length).toBe(initialCount + 2);
    expect(service.isTyping()).toBe(false);
  });

  it('should mark a card as dismissed', () => {
    const cardId = service.coachingCards()[0].id;
    service.dismissCard(cardId);
    const card = service.coachingCards().find(c => c.id === cardId);
    expect(card?.dismissed).toBe(true);
  });
});
