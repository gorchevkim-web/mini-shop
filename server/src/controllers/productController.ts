import type { Request, Response } from "express";
import { products } from "../data/products";
import { idParamSchema, listQuerySchema } from "../schemas/product";
import { HttpError } from "../utils/httpError";

// GET /api/products?search=lamp&category=Home&sort=price_asc&limit=4&ids=1,2
export function listProducts(req: Request, res: Response) {
  const q = listQuerySchema.parse(req.query);

  let items = products;

  if (q.ids) {
    const wanted = new Set(q.ids.split(",").map(Number));
    items = items.filter((p) => wanted.has(p.id));
  }
  if (q.category) {
    items = items.filter((p) => p.category === q.category);
  }
  if (q.search) {
    const text = q.search.toLowerCase();
    items = items.filter(
      (p) => p.name.toLowerCase().includes(text) || p.description.toLowerCase().includes(text),
    );
  }

  // [...items] makes a copy, so sorting never changes the stored list
  if (q.sort === "price_asc") items = [...items].sort((a, b) => a.price - b.price);
  if (q.sort === "price_desc") items = [...items].sort((a, b) => b.price - a.price);
  if (q.sort === "name") items = [...items].sort((a, b) => a.name.localeCompare(b.name));

  const total = items.length;
  if (q.limit) items = items.slice(0, q.limit);

  res.json({ items, total });
}

// GET /api/products/3
export function getProduct(req: Request, res: Response) {
  const { id } = idParamSchema.parse(req.params);
  const item = products.find((p) => p.id === id);
  if (!item) throw new HttpError(404, "Product not found");
  res.json({ item });
}
