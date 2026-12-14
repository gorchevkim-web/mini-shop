import { API_URL } from "../api";
import type { Product } from "../types/product";

export type SortOption = "featured" | "price_asc" | "price_desc" | "name";

export type ProductQuery = {
  search?: string;
  category?: string;
  sort?: SortOption;
  ids?: number[];
  limit?: number;
};

// One function for every request, so errors are handled in ONE place.
async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, { signal });
  } catch (err) {
    if (signal?.aborted) throw err; // the page asked to cancel, not a real error
    throw new Error("Cannot reach the server. Is it running?", { cause: err });
  }

  if (!res.ok) {
    let message = `The server answered with status ${res.status}`;
    try {
      const body = await res.json();
      if (body?.error?.message) message = body.error.message;
    } catch {
      // the body was not JSON, keep the default message
    }
    throw new Error(message);
  }
  return (await res.json()) as T;
}

export function fetchProducts(query: ProductQuery = {}, signal?: AbortSignal) {
  const params = new URLSearchParams(); // builds ?a=1&b=2 and encodes special characters
  if (query.search) params.set("search", query.search);
  if (query.category) params.set("category", query.category);
  if (query.sort) params.set("sort", query.sort);
  if (query.ids) params.set("ids", query.ids.join(","));
  if (query.limit) params.set("limit", String(query.limit));
  const qs = params.toString();
  return request<{ items: Product[]; total: number }>(`/api/products${qs ? `?${qs}` : ""}`, signal);
}

export function fetchProduct(id: string, signal?: AbortSignal) {
  return request<{ item: Product }>(`/api/products/${encodeURIComponent(id)}`, signal);
}
