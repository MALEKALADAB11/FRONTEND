import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  readonly products = signal<Product[]>([
    {
      id: 'prod-1',
      name: 'Premium Protection Package',
      category: 'Protection',
      price: 2499,
      margin: 68,
      stock: 999,
      sold: 142,
      badge: 'hot',
      aiScore: 94,
      description: 'Comprehensive paint, fabric and interior protection with 5-year warranty.',
    },
    {
      id: 'prod-2',
      name: 'Tesla Model Y Long Range',
      category: 'EV',
      price: 52990,
      margin: 12,
      stock: 6,
      sold: 18,
      badge: 'recommended',
      aiScore: 91,
      description: 'Award-winning electric SUV with 330-mile range and premium autopilot.',
    },
    {
      id: 'prod-3',
      name: 'Extended Warranty Plus',
      category: 'Finance',
      price: 3200,
      margin: 72,
      stock: 999,
      sold: 89,
      badge: 'new',
      aiScore: 87,
      description: '7-year / 100,000-mile bumper-to-bumper warranty with roadside assistance.',
    },
    {
      id: 'prod-4',
      name: 'BMW 5 Series 530i',
      category: 'Luxury',
      price: 58900,
      margin: 9,
      stock: 3,
      sold: 7,
      badge: 'low-stock',
      aiScore: 83,
      description: 'Iconic luxury sedan with TwinPower Turbo and advanced driver assistance.',
    },
    {
      id: 'prod-5',
      name: 'GAP Insurance Coverage',
      category: 'Finance',
      price: 895,
      margin: 81,
      stock: 999,
      sold: 213,
      aiScore: 79,
      description: 'Guaranteed asset protection covering loan/lease balance after total loss.',
    },
    {
      id: 'prod-6',
      name: 'Toyota Camry XSE V6',
      category: 'Sedan',
      price: 34500,
      margin: 11,
      stock: 12,
      sold: 31,
      badge: 'recommended',
      aiScore: 76,
      description: 'Sporty midsize sedan with 301 HP V6 and sport-tuned suspension.',
    },
  ]);

  readonly selectedCategory = signal<string>('All');

  readonly filteredProducts = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'All') return this.products();
    return this.products().filter(p => p.category === cat);
  });

  filterByCategory(category: string): void {
    this.selectedCategory.set(category);
  }
}
