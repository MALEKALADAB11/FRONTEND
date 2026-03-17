import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KpiMiniComponent } from './kpi-mini';

describe('KpiMiniComponent', () => {
  let fixture: ComponentFixture<KpiMiniComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KpiMiniComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(KpiMiniComponent);
    fixture.componentRef.setInput('kpi', { label: 'Revenue', value: '$284K', color: '#dc2626' });
  });

  it('should create the component', () => {
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display value and label', () => {
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.kpi-mini__value')?.textContent?.trim()).toBe('$284K');
    expect(el.querySelector('.kpi-mini__label')?.textContent?.trim()).toBe('Revenue');
  });
});
