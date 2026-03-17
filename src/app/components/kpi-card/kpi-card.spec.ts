import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KpiCardComponent } from './kpi-card';
import { KPI } from '../../models';

const mockKpi: KPI = {
  id: 'kpi-1',
  label: 'Revenue',
  value: '$284,500',
  change: 12.4,
  changeType: 'increase',
  trend: [210, 225, 240, 260, 284],
  color: '#dc2626',
  icon: '💰',
};

describe('KpiCardComponent', () => {
  let fixture: ComponentFixture<KpiCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KpiCardComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(KpiCardComponent);
    fixture.componentRef.setInput('kpi', mockKpi);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the KPI value', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.kpi-card__value')?.textContent?.trim()).toBe('$284,500');
  });

  it('should display the KPI label', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.kpi-card__label')?.textContent?.trim()).toBe('Revenue');
  });

  it('should show upward trend indicator for increase', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.kpi-card__trend--positive')).toBeTruthy();
  });

  it('should render sparkline bars', () => {
    const el: HTMLElement = fixture.nativeElement;
    const bars = el.querySelectorAll('.kpi-card__bar');
    expect(bars.length).toBe(mockKpi.trend.length);
  });
});
