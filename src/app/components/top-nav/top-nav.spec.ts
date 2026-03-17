import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TopNavComponent } from './top-nav';
import { AdvisorService } from '../../services/advisor.service';
import { ThemeService } from '../../services/theme.service';

describe('TopNavComponent', () => {
  let fixture: ComponentFixture<TopNavComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopNavComponent],
      providers: [AdvisorService, ThemeService],
    }).compileComponents();
    fixture = TestBed.createComponent(TopNavComponent);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the brand name', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.top-nav__brand-name')?.textContent).toContain('AutoCoach');
  });

  it('should display the advisor name', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.top-nav__advisor-name')?.textContent?.trim()).toBe('Sarah Mitchell');
  });
});
