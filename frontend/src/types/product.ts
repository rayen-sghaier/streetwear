export type ProductCategory =
  | "Hoodies"
  | "T-Shirts"
  | "Pants"
  | "Jackets"
  | "Accessories";

export type StockStatus = "In Stock" | "Low Stock" | "Sold Out";

export type Product = {
  _id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  category: ProductCategory;
  sizes: string[];
  colors: string[];
  stockStatus: StockStatus;
  isNewDrop: boolean;
  isFeatured: boolean;
  images: string[];
  createdAt?: string;
  updatedAt?: string;
};

export type ProductFilters = {
  category?: ProductCategory | "All";
  size?: string;
  minPrice?: number;
  maxPrice?: number;
  newArrivals?: boolean;
  featured?: boolean;
  search?: string;
};

export const categories: ProductCategory[] = [
  "Hoodies",
  "T-Shirts",
  "Pants",
  "Jackets",
  "Accessories"
];

export const sizes = ["XS", "S", "M", "L", "XL", "28", "30", "32", "34", "36", "OS"];
