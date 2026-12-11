export type CategorySlug =
  | 'Todas'
  | 'Camisetas'
  | 'Blusas'
  | 'Bermudas'
  | 'Camisas'
  | 'Conjuntos';

export type CollectionFilter =
  | 'Todas'
  | 'Novidades'
  | 'Feminino'
  | 'Masculino'
  | 'Promoções';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CategorySlug, 'Todas'>;
  collections: Array<Exclude<CollectionFilter, 'Todas'>>;
  tag?: string;
  image: string;
  secondaryImage?: string;
  imagePosition?: string;
  description: string;
  composition: string;
  fit: string;
  colors: ProductColor[];
  sizes: string[];
}

export interface CategoryInfo {
  slug: Exclude<CategorySlug, 'Todas'>;
  title: string;
  subtitle: string;
  image: string;
  imagePosition?: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: string;
  image: string;
  imagePosition?: string;
  color: ProductColor;
  size: string;
  quantity: number;
}

export interface SavedOrder {
  id: string;
  date: string;
  customerName: string;
  itemsCount: number;
  status: string;
}
