import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PerformanceTableComponent } from './performance-table';
import { TeamMember } from '../../models';

const mockMembers: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Sarah Mitchell',
    role: 'Sr. Sales Advisor',
    initials: 'SM',
    status: 'online',
    rank: 1,
    score: 96,
    sales: 47,
    conversion: 23.8,
    target: 55,
    trend: 'up',
  },
];

describe('PerformanceTableComponent', () => {
  let fixture: ComponentFixture<PerformanceTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerformanceTableComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(PerformanceTableComponent);
    fixture.componentRef.setInput('members', mockMembers);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render a row for each member', () => {
    const rows = fixture.nativeElement.querySelectorAll('.perf-table__row');
    expect(rows.length).toBe(1);
  });

  it('should display member name', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.perf-table__advisor-name')?.textContent?.trim()).toBe('Sarah Mitchell');
  });
});
