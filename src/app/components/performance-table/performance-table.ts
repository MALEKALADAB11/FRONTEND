import { Component, input } from '@angular/core';
import { TeamMember } from '../../models';
import { AvatarComponent } from '../avatar/avatar';
import { StatusBadgeComponent } from '../status-badge/status-badge';
import { ProgressBarComponent } from '../progress-bar/progress-bar';

@Component({
  selector: 'app-performance-table',
  standalone: true,
  imports: [AvatarComponent, StatusBadgeComponent, ProgressBarComponent],
  templateUrl: './performance-table.html',
  styleUrl: './performance-table.scss',
})
export class PerformanceTableComponent {
  readonly members = input<TeamMember[]>([]);

  getProgressPercentage(member: TeamMember): number {
    if (member.target <= 0) return 0;
    return Math.min(100, Math.round((member.sales / member.target) * 100));
  }

  getTrendIcon(trend: TeamMember['trend']): string {
    if (trend === 'up') return '↑';
    if (trend === 'down') return '↓';
    return '→';
  }

  getTrendClass(trend: TeamMember['trend']): string {
    if (trend === 'up') return 'trend--up';
    if (trend === 'down') return 'trend--down';
    return 'trend--stable';
  }
}
