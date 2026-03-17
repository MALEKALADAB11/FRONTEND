import { TestBed } from '@angular/core/testing';
import { AdvisorService } from './advisor.service';

describe('AdvisorService', () => {
  let service: AdvisorService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [AdvisorService] });
    service = TestBed.inject(AdvisorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return the advisor data', () => {
    const advisor = service.advisor();
    expect(advisor.name).toBe('Sarah Mitchell');
    expect(advisor.storeId).toBe('APD-001');
  });

  it('should update the advisor status', () => {
    service.updateStatus('away');
    expect(service.advisor().status).toBe('away');
  });

  it('should have credentials', () => {
    expect(service.credentials().length).toBeGreaterThan(0);
  });
});
