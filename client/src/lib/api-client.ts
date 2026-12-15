import { API_URL } from "../api";
import { getToken } from "./token";
import type { Product } from "../types/product";

export type SortOption = "featured" | "price_asc" | "price_desc" | "name";

export type ProductQuery = {
  search?: string;
  category?: string;
  sort?: SortOption;
  ids?: number[];
  limit?: number;
};

// An error that remembers the HTTP status and, for 400 answers, which form field was wrong.
export class ApiError extends Error {
  status: number;
  fieldErrors: Record<string, string[]>;

  constructor(message: string, status: number, fieldErrors: Record<string, string[]> = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

type RequestOptions = { method?: "GET" | "POST"; body?: unknown; signal?: AbortSignal };

// One function for every request, so errors are handled in ONE place.
async function request<T>(path: string, { method = "GET", body, signal }: RequestOptions = {}): Promise<T> {
  let res: Response;
  try {
    const headers: Record<string, string> = {};
    if (body !== undefined) headers["Content-Type"] = "application/json";
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`; // proves who we are
    res = await fetch(`${API_URL}${path}`, {
      method,
      signal,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (err) {
    if (signal?.aborted) throw err; // the page asked to cancel, not a real error
    throw new Error("Cannot reach the server. Is it running?", { cause: err });
  }

  if (!res.ok) {
    let message = `The server answered with status ${res.status}`;
    let fieldErrors: Record<string, string[]> = {};
    try {
      const data = await res.json();
      if (data?.error?.message) message = data.error.message;
      if (data?.error?.details && typeof data.error.details === "object") fieldErrors = data.error.details;
    } catch {
      // the body was not JSON, keep the default message
    }
    throw new ApiError(message, res.status, fieldErrors);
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
  return request<{ items: Product[]; total: number }>(`/api/products${qs ? `?${qs}` : ""}`, { signal });
}

export function fetchProduct(id: string, signal?: AbortSignal) {
  return request<{ item: Product }>(`/api/products/${encodeURIComponent(id)}`, { signal });
}

export type RegisterInput = { name: string; email: string; password: string };
export type PublicUser = { id: number; name: string; email: string; role: "CUSTOMER" | "ADMIN" };

export function registerUser(input: RegisterInput) {
  return request<{ user: PublicUser }>("/api/auth/register", { method: "POST", body: input });
}

export function loginUser(input: { email: string; password: string }) {
  return request<{ token: string; user: PublicUser }>("/api/auth/login", { method: "POST", body: input });
}

export function fetchMe(signal?: AbortSignal) {
  return request<{ user: PublicUser }>("/api/auth/me", { signal });
}
