import { Component, input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  templateUrl: './status-badge.html',
  styleUrl: './status-badge.scss',
})
export class StatusBadgeComponent {
  readonly status = input<'online' | 'offline' | 'away' | 'pending' | 'active' | 'inactive'>('offline');
  readonly label = input<string | undefined>(undefined);
}
