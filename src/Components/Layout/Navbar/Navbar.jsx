import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Handbag,
  Search,
  ShoppingCart,
  Menu,
  X,
} from "lucide-react";
import useCart from "../../useCart";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount } = useCart();
  const links = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Products", to: "/product" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex min-h-18 max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="FashionMart home">
          <Handbag size={42} className="rounded-xl bg-linear-to-r from-[#D12988] to-[#a031d6] p-2 text-white" />
          <span className="bg-linear-to-r from-[#D12988] to-[#a031d6] bg-clip-text text-xl font-bold text-transparent sm:text-2xl">
            FashionMart
          </span>
        </Link>

        <ul className="hidden items-center gap-6 text-sm font-medium md:flex lg:gap-8">
          {links.map(({ label, to }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) => `transition hover:text-[#D12988] ${isActive ? "text-[#D12988]" : "text-gray-700"}`}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <Link to="/product" aria-label="Browse and search products" className="hidden rounded-full p-2 transition hover:bg-pink-50 hover:text-[#D12988] sm:inline-flex">
            <Search size={20} />
          </Link>
          <Link to="/cart" aria-label={`Shopping bag, ${cartCount} items`} className="relative rounded-full p-2 transition hover:bg-pink-50 hover:text-[#D12988]">
            <ShoppingCart size={22} />
            <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D12988] px-1 text-[13px] font-bold text-white">
              {cartCount}
            </span>
          </Link>
          <Link to="/account" className="hidden text-sm font-semibold text-gray-700 hover:text-[#D12988] sm:inline">
            Account
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 transition hover:bg-pink-50 md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div id="mobile-navigation" className="border-t border-gray-100 bg-white px-5 py-4 shadow-md md:hidden">
          <ul className="flex flex-col gap-1 text-base font-medium">
            {links.map(({ label, to }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => `block rounded-lg px-3 py-3 hover:bg-pink-50 hover:text-[#D12988] ${isActive ? "text-[#D12988]" : ""}`}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
