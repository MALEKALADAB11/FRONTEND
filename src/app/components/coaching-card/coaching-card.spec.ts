import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CoachingCardComponent } from './coaching-card';
import { CoachingCard } from '../../models';

const mockCard: CoachingCard = {
  id: 'cc-1',
  title: 'Upsell Protection',
  suggestion: 'Try upselling protection packages.',
  category: 'sales',
  priority: 'high',
  auditScore: 62,
  improvement: 28,
  tags: ['upsell', 'protection'],
};

describe('CoachingCardComponent', () => {
  let fixture: ComponentFixture<CoachingCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoachingCardComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(CoachingCardComponent);
    fixture.componentRef.setInput('card', mockCard);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the card title', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.coaching-card__title')?.textContent?.trim()).toBe('Upsell Protection');
  });

  it('should emit dismissed event on dismiss click', () => {
    let dismissedId = '';
    fixture.componentInstance.dismissed.subscribe((id: string) => (dismissedId = id));
    const btn = fixture.nativeElement.querySelector('.coaching-card__dismiss') as HTMLButtonElement;
    btn.click();
    expect(dismissedId).toBe('cc-1');
  });
});
