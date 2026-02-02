import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Header({ search, setSearch }) {

  const { cart } = useContext(CartContext);

  return (
    <header className="sticky top-0 z-50 glass border-b">

      <div className="max-w-7xl mx-auto flex items-center gap-6 px-6 py-3">

        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-semibold tracking-tight text-slate-900"
        >
          MyStore
        </Link>

        {/* Search */}
        <div className="flex-1">

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="
              w-full
              px-4 py-2
              rounded-xl
              bg-gray-100
              focus:bg-white
              focus:ring-2
              focus:ring-blue-500
              outline-none
              transition
            "
          />

        </div>

        {/* Cart */}
        <Link
          to="/cart"
          className="relative text-slate-700 hover:text-blue-600 transition"
        >
          🛒

          {cart.length > 0 && (
            <span className="
              absolute -top-1 -right-2
              bg-blue-600
              text-white
              text-xs
              px-1.5
              rounded-full
            ">
              {cart.length}
            </span>
          )}

        </Link>

      </div>
    </header>
  );
}

export default Header;
