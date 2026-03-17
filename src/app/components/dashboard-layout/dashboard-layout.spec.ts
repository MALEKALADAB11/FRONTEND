import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardLayoutComponent } from './dashboard-layout';
import { DashboardService } from '../../services/dashboard.service';
import { ProductService } from '../../services/product.service';
import { ThemeService } from '../../services/theme.service';

describe('DashboardLayoutComponent', () => {
  let fixture: ComponentFixture<DashboardLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardLayoutComponent],
      providers: [DashboardService, ProductService, ThemeService],
    }).compileComponents();
    fixture = TestBed.createComponent(DashboardLayoutComponent);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the main content area', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.dashboard__main')).toBeTruthy();
  });

  it('should render KPI cards', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelectorAll('app-kpi-card').length).toBeGreaterThan(0);
  });
});
