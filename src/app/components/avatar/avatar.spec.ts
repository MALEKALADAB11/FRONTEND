import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AvatarComponent } from './avatar';

describe('AvatarComponent', () => {
  let fixture: ComponentFixture<AvatarComponent>;
  let component: AvatarComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvatarComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(AvatarComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render initials', () => {
    fixture.componentRef.setInput('initials', 'SM');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.avatar__initials')?.textContent?.trim()).toBe('SM');
  });

  it('should show status dot when status is provided', () => {
    fixture.componentRef.setInput('initials', 'SM');
    fixture.componentRef.setInput('status', 'online');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.avatar__status')).toBeTruthy();
    expect(el.querySelector('.avatar__status--online')).toBeTruthy();
  });

  it('should not show status dot when status is not provided', () => {
    fixture.componentRef.setInput('initials', 'SM');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.avatar__status')).toBeNull();
  });

  it('should apply correct size class', () => {
    fixture.componentRef.setInput('initials', 'SM');
    fixture.componentRef.setInput('size', 'lg');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.avatar--lg')).toBeTruthy();
  });
});
