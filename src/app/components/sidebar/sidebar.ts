import { Component, inject } from '@angular/core';
import { AdvisorService } from '../../services/advisor.service';
import { CoachingService } from '../../services/coaching.service';
import { AvatarComponent } from '../avatar/avatar';
import { KpiMiniComponent } from '../kpi-mini/kpi-mini';
import { CoachingCardComponent } from '../coaching-card/coaching-card';
import { AlertItemComponent } from '../alert-item/alert-item';
import { Alert } from '../../models';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [AvatarComponent, KpiMiniComponent, CoachingCardComponent, AlertItemComponent],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class SidebarComponent {
  protected readonly advisorService = inject(AdvisorService);
  protected readonly coachingService = inject(CoachingService);

  readonly kpiStrip = [
    { label: 'Revenue', value: '$284K', color: '#dc2626' },
    { label: 'Units', value: '47', color: '#7c3aed' },
    { label: 'Conv.', value: '23.8%', color: '#059669' },
  ];

  readonly alerts: Alert[] = [
    {
      id: 'a-1',
      type: 'urgent',
      title: 'Low EV Inventory',
      message: 'Tesla Model Y stock down to 6 units. Review pricing strategy.',
      timestamp: new Date(Date.now() - 1800000),
      read: false,
      actionLabel: 'View Inventory',
    },
    {
      id: 'a-2',
      type: 'warning',
      title: 'Follow-up Due',
      message: '3 hot leads not contacted in 4+ days.',
      timestamp: new Date(Date.now() - 7200000),
      read: false,
      actionLabel: 'View Leads',
    },
    {
      id: 'a-3',
      type: 'success',
      title: 'Target 85% Reached',
      message: 'You\'re on track for your monthly goal!',
      timestamp: new Date(Date.now() - 14400000),
      read: true,
    },
  ];

  dismissAlert(id: string): void {
    // In a real app, dispatch to a store/service
    const idx = this.alerts.findIndex(a => a.id === id);
    if (idx > -1) this.alerts.splice(idx, 1);
  }

  dismissCard(id: string): void {
    this.coachingService.dismissCard(id);
  }

  get visibleCards() {
    return this.coachingService.coachingCards().filter(c => !c.dismissed).slice(0, 3);
  }
}
