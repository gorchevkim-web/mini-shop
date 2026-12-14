import type { Product } from "../types";

// Temporary storage: a plain list in memory. In Phase 4 this moves into PostgreSQL.
export const products: Product[] = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 249, description: "Over-ear headphones with deep bass and 30 hours of battery." },
  { id: 2, name: "Smart Watch", category: "Electronics", price: 399, description: "Tracks steps, sleep and heart rate. Water resistant." },
  { id: 3, name: "Bluetooth Speaker", category: "Electronics", price: 129, description: "Small speaker with clear sound for the home or the beach." },
  { id: 4, name: "Cotton T-Shirt", category: "Fashion", price: 59, description: "Soft everyday t-shirt made of 100% cotton." },
  { id: 5, name: "Running Sneakers", category: "Fashion", price: 219, description: "Light sneakers with a cushioned sole for daily runs." },
  { id: 6, name: "Leather Backpack", category: "Fashion", price: 289, description: "Roomy backpack with a padded pocket for a 15 inch laptop." },
  { id: 7, name: "Ceramic Coffee Mug", category: "Home", price: 29, description: "Hand-glazed mug that keeps your coffee warm longer." },
  { id: 8, name: "Desk Lamp", category: "Home", price: 79, description: "Adjustable LED lamp with three brightness levels." },
  { id: 9, name: "Face Serum", category: "Beauty", price: 99, description: "Light daily serum with vitamin C for brighter skin." },
  { id: 10, name: "Scented Candle", category: "Beauty", price: 45, description: "Soy wax candle with a calm vanilla and cedar scent." },
];
