import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidebarComponent } from './sidebar';
import { AdvisorService } from '../../services/advisor.service';
import { CoachingService } from '../../services/coaching.service';

describe('SidebarComponent', () => {
  let fixture: ComponentFixture<SidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarComponent],
      providers: [AdvisorService, CoachingService],
    }).compileComponents();
    fixture = TestBed.createComponent(SidebarComponent);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the advisor name', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.sidebar__profile-name')?.textContent?.trim()).toBe('Sarah Mitchell');
  });

  it('should render coaching cards section', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.sidebar__coaching-list')).toBeTruthy();
  });
});
