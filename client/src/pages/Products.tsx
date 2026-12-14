import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

// "All" plus every category name that appears in the products (no repeats).
const categories = ["All", ...new Set(products.map((p) => p.category))];

export default function Products() {
  // State = values that React remembers. When one changes, the page redraws.
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const text = query.trim().toLowerCase();

  // Keep only the products that match BOTH the category and the search text.
  const visible = products.filter((p) => {
    const matchesCategory = category === "All" || p.category === category;
    const matchesText =
      text === "" ||
      p.name.toLowerCase().includes(text) ||
      p.description.toLowerCase().includes(text);
    return matchesCategory && matchesText;
  });

  function clearFilters() {
    setQuery("");
    setCategory("All");
  }

  return (
    <section>
      <h1 className="text-3xl font-bold text-slate-900">All products</h1>

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
                category === c
                  ? "border-indigo-600 bg-indigo-600 text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div>
          <label htmlFor="search" className="sr-only">
            Search products
          </label>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm md:w-72"
          />
        </div>
      </div>

      <p className="mt-4 text-sm text-slate-500">
        {visible.length} of {products.length} items
      </p>

      {visible.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-dashed border-slate-300 p-10 text-center">
          <p className="font-semibold text-slate-900">No products found</p>
          <p className="mt-1 text-sm text-slate-500">Try a different word or category.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
