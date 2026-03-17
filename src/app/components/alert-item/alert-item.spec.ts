import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlertItemComponent } from './alert-item';
import { Alert } from '../../models';

const mockAlert: Alert = {
  id: 'alert-1',
  type: 'urgent',
  title: 'Test Alert',
  message: 'This is a test alert message.',
  timestamp: new Date(),
  read: false,
  actionLabel: 'View',
};

describe('AlertItemComponent', () => {
  let fixture: ComponentFixture<AlertItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertItemComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(AlertItemComponent);
    fixture.componentRef.setInput('alert', mockAlert);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should apply the correct type class', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.alert-item--urgent')).toBeTruthy();
  });

  it('should display title and message', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.alert-item__title')?.textContent?.trim()).toBe('Test Alert');
    expect(el.querySelector('.alert-item__message')?.textContent?.trim()).toBe('This is a test alert message.');
  });

  it('should emit dismissed event on dismiss click', () => {
    let emittedId = '';
    fixture.componentInstance.dismissed.subscribe((id: string) => (emittedId = id));
    const btn = fixture.nativeElement.querySelector('.alert-item__dismiss') as HTMLButtonElement;
    btn.click();
    expect(emittedId).toBe('alert-1');
  });
});
