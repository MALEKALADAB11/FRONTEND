import { DecimalPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Product } from '../../models';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
  readonly selected = output<Product>();

  readonly badgeColors: Record<string, string> = {
    hot: '#dc2626',
    new: '#7c3aed',
    recommended: '#059669',
    'low-stock': '#d97706',
  };

  getBadgeColor(): string {
    const badge = this.product().badge;
    if (!badge) return '';
    return this.badgeColors[badge] ?? '#64748b';
  }

  recommend(): void {
    this.selected.emit(this.product());
  }
}
