import { TestBed } from '@angular/core/testing';
import { DashboardService } from './dashboard.service';

describe('DashboardService', () => {
  let service: DashboardService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [DashboardService] });
    service = TestBed.inject(DashboardService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have 6 KPIs', () => {
    expect(service.kpis().length).toBe(6);
  });

  it('should have 5 team members', () => {
    expect(service.teamMembers().length).toBe(5);
  });

  it('should set isLoading to true then false when refreshData is called', async () => {
    service.refreshData();
    expect(service.isLoading()).toBe(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    expect(service.isLoading()).toBe(false);
  });
});
