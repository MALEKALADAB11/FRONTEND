export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  margin: number;
  stock: number;
  sold: number;
  image?: string;
  badge?: 'hot' | 'new' | 'recommended' | 'low-stock';
  aiScore: number;
  description: string;
}
