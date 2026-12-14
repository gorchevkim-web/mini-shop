export const CATEGORIES = ["Electronics", "Fashion", "Home", "Beauty"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Product = {
  id: number;
  name: string;
  category: Category;
  price: number; // AED
  description: string;
};
