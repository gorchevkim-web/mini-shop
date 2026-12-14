import { Link, NavLink } from "react-router";

// NavLink tells us if its page is the current one (isActive), so we can highlight it.
const linkClass = ({ isActive }: { isActive: boolean }) =>
  `hover:text-slate-900 ${isActive ? "text-slate-900 underline underline-offset-8" : ""}`;

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-xl font-bold text-slate-900">
          Mini Shop
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/products" className={linkClass}>Products</NavLink>
          <NavLink to="/cart" className={linkClass}>Cart</NavLink>
          <Link
            to="/login"
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-white hover:bg-indigo-700"
          >
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}
