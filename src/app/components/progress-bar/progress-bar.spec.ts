import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProgressBarComponent } from './progress-bar';

describe('ProgressBarComponent', () => {
  let fixture: ComponentFixture<ProgressBarComponent>;
  let component: ProgressBarComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgressBarComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(ProgressBarComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should calculate the correct percentage', () => {
    fixture.componentRef.setInput('value', 75);
    fixture.componentRef.setInput('max', 100);
    fixture.detectChanges();
    expect(component.percentage()).toBe(75);
  });

  it('should clamp percentage to 100 when value exceeds max', () => {
    fixture.componentRef.setInput('value', 150);
    fixture.componentRef.setInput('max', 100);
    fixture.detectChanges();
    expect(component.percentage()).toBe(100);
  });

  it('should clamp percentage to 0 when value is negative', () => {
    fixture.componentRef.setInput('value', -10);
    fixture.componentRef.setInput('max', 100);
    fixture.detectChanges();
    expect(component.percentage()).toBe(0);
  });

  it('should render the fill bar', () => {
    fixture.componentRef.setInput('value', 50);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const fill = el.querySelector('.progress-bar__fill') as HTMLElement;
    expect(fill).toBeTruthy();
  });
});
