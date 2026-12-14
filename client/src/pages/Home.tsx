import { useEffect, useState } from "react";
import { Link } from "react-router";
import { API_URL } from "../api";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function Home() {
  const [message, setMessage] = useState("Loading...");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/hello`)
      .then((res) => {
        if (!res.ok) throw new Error(`Server answered ${res.status}`);
        return res.json();
      })
      .then((data) => setMessage(data.message))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <section className="rounded-2xl bg-indigo-600 px-8 py-14 text-white">
        <h1 className="text-4xl font-bold">Shop smart. Learn fast.</h1>
        <p className="mt-3 max-w-xl text-indigo-100">
          A small online shop built step by step with React, Express and PostgreSQL.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded-lg bg-white px-5 py-2.5 font-semibold text-indigo-700 hover:bg-indigo-50"
        >
          Browse products
        </Link>
      </section>

      <section className="mt-10">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Featured products</h2>
          <Link to="/products" className="text-sm font-medium text-indigo-600 hover:underline">
            See all
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <p
        className={`mt-6 rounded-lg p-3 text-sm ${
          error ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"
        }`}
      >
        {error ? `Could not reach the API: ${error}` : `API says: ${message}`}
      </p>
    </>
  );
}
