// Temporary sample data. In Phase 4 these products will come from PostgreSQL via the API.
// Note: the Tailwind classes in "tint" are written out in full on purpose.
// Tailwind only creates CSS for class names it can find as complete text in your files.

export type Product = {
  id: number;
  name: string;
  category: "Electronics" | "Fashion" | "Home" | "Beauty";
  price: number; // in AED
  description: string;
  tint: string; // background + text color classes for the picture placeholder
};

export const products: Product[] = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 249, description: "Over-ear headphones with deep bass and 30 hours of battery.", tint: "bg-sky-100 text-sky-600" },
  { id: 2, name: "Smart Watch", category: "Electronics", price: 399, description: "Tracks steps, sleep and heart rate. Water resistant.", tint: "bg-indigo-100 text-indigo-600" },
  { id: 3, name: "Bluetooth Speaker", category: "Electronics", price: 129, description: "Small speaker with clear sound for the home or the beach.", tint: "bg-violet-100 text-violet-600" },
  { id: 4, name: "Cotton T-Shirt", category: "Fashion", price: 59, description: "Soft everyday t-shirt made of 100% cotton.", tint: "bg-rose-100 text-rose-600" },
  { id: 5, name: "Running Sneakers", category: "Fashion", price: 219, description: "Light sneakers with a cushioned sole for daily runs.", tint: "bg-orange-100 text-orange-600" },
  { id: 6, name: "Leather Backpack", category: "Fashion", price: 289, description: "Roomy backpack with a padded pocket for a 15 inch laptop.", tint: "bg-amber-100 text-amber-600" },
  { id: 7, name: "Ceramic Coffee Mug", category: "Home", price: 29, description: "Hand-glazed mug that keeps your coffee warm longer.", tint: "bg-emerald-100 text-emerald-600" },
  { id: 8, name: "Desk Lamp", category: "Home", price: 79, description: "Adjustable LED lamp with three brightness levels.", tint: "bg-yellow-100 text-yellow-600" },
  { id: 9, name: "Face Serum", category: "Beauty", price: 99, description: "Light daily serum with vitamin C for brighter skin.", tint: "bg-pink-100 text-pink-600" },
  { id: 10, name: "Scented Candle", category: "Beauty", price: 45, description: "Soy wax candle with a calm vanilla and cedar scent.", tint: "bg-teal-100 text-teal-600" },
];
