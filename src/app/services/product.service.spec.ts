import { TestBed } from '@angular/core/testing';
import { ProductService } from './product.service';

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [ProductService] });
    service = TestBed.inject(ProductService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return all products when category is All', () => {
    expect(service.filteredProducts().length).toBe(service.products().length);
  });

  it('should filter products by category', () => {
    service.filterByCategory('EV');
    const filtered = service.filteredProducts();
    expect(filtered.every(p => p.category === 'EV')).toBe(true);
  });

  it('should reset filter when category is All', () => {
    service.filterByCategory('Finance');
    service.filterByCategory('All');
    expect(service.filteredProducts().length).toBe(service.products().length);
  });
});
