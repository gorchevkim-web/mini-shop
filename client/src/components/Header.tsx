export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a href="/" className="text-xl font-bold text-slate-900">
          Mini Shop
        </a>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="/" className="hover:text-slate-900">Home</a>
          <a href="/products" className="hover:text-slate-900">Products</a>
          <a href="/cart" className="hover:text-slate-900">Cart</a>
          <a
            href="/login"
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-white hover:bg-indigo-700"
          >
            Login
          </a>
        </nav>
      </div>
    </header>
  );
}
