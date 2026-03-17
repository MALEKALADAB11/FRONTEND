import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCardComponent } from './product-card';
import { Product } from '../../models';

const mockProduct: Product = {
  id: 'prod-1',
  name: 'Premium Protection Package',
  category: 'Protection',
  price: 2499,
  margin: 68,
  stock: 999,
  sold: 142,
  badge: 'hot',
  aiScore: 94,
  description: 'Comprehensive protection package.',
};

describe('ProductCardComponent', () => {
  let fixture: ComponentFixture<ProductCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCardComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(ProductCardComponent);
    fixture.componentRef.setInput('product', mockProduct);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display product name', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.product-card__name')?.textContent?.trim()).toBe('Premium Protection Package');
  });

  it('should emit selected event on recommend click', () => {
    let emittedProduct: Product | null = null;
    fixture.componentInstance.selected.subscribe((p: Product) => (emittedProduct = p));
    const btn = fixture.nativeElement.querySelector('.product-card__recommend') as HTMLButtonElement;
    btn.click();
    expect(emittedProduct).toBeTruthy();
  });
});
