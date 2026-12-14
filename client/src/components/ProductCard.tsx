import { Link } from "react-router";
import type { Product } from "../data/products";
import { formatPrice } from "../lib/format";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:shadow-md">
      <Link to={`/products/${product.id}`}>
        {/* Picture placeholder: a colored block with the first letter. Real pictures come later. */}
        <div
          className={`flex aspect-square items-center justify-center text-6xl font-bold ${product.tint}`}
          aria-hidden="true"
        >
          {product.name.charAt(0)}
        </div>
      </Link>

      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {product.category}
        </p>
        <h3 className="mt-1 font-semibold text-slate-900">
          <Link to={`/products/${product.id}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-lg font-bold text-slate-900">{formatPrice(product.price)}</p>
        <button
          type="button"
          className="mt-3 w-full rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
