export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  specifications: Record<string, string>;
  applications: string[];
  imageUrl: string;
  priceRange: string;
  isFeatured: boolean;
}

export interface ProductCategory {
  id: string;
  name: string;
  description: string;
  productCount: number;
}

export interface ProductFilterOptions {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
}