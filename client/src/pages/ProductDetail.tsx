import { Link, useParams } from "react-router";
import { products } from "../data/products";
import { formatPrice } from "../lib/format";

export default function ProductDetail() {
  // useParams reads the :id part of the address, for example /products/3 gives id = "3"
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <section>
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link to="/products" className="mt-4 inline-block text-indigo-600 hover:underline">
          Back to all products
        </Link>
      </section>
    );
  }

  return (
    <section>
      <Link to="/products" className="text-sm text-indigo-600 hover:underline">
        ← Back to all products
      </Link>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div
          className={`flex aspect-square items-center justify-center rounded-2xl text-9xl font-bold ${product.tint}`}
          aria-hidden="true"
        >
          {product.name.charAt(0)}
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {product.category}
          </p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">{product.name}</h1>
          <p className="mt-3 text-2xl font-bold text-slate-900">{formatPrice(product.price)}</p>
          <p className="mt-4 text-slate-600">{product.description}</p>
          <button
            type="button"
            className="mt-6 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Add to cart
          </button>
        </div>
      </div>
    </section>
  );
}
