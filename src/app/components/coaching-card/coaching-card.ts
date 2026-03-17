import { Component, input, output } from '@angular/core';
import { CoachingCard } from '../../models';

@Component({
  selector: 'app-coaching-card',
  standalone: true,
  templateUrl: './coaching-card.html',
  styleUrl: './coaching-card.scss',
})
export class CoachingCardComponent {
  readonly card = input.required<CoachingCard>();
  readonly dismissed = output<string>();

  readonly categoryColors: Record<string, string> = {
    sales: '#dc2626',
    product: '#7c3aed',
    customer: '#0284c7',
    performance: '#059669',
  };

  readonly priorityColors: Record<string, string> = {
    high: '#dc2626',
    medium: '#d97706',
    low: '#64748b',
  };

  getCategoryColor(): string {
    return this.categoryColors[this.card().category] ?? '#64748b';
  }

  getPriorityColor(): string {
    return this.priorityColors[this.card().priority] ?? '#64748b';
  }

  dismiss(): void {
    this.dismissed.emit(this.card().id);
  }
}
