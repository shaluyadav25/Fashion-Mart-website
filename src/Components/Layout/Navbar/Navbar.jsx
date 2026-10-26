import { useState } from "react";
import {
  Handbag,
  Heart,
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
} from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow-lg">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

        {/* Logo */}
        <a href="#" className="flex shrink-0 items-center gap-2">
          <Handbag
            size={42}
            className="rounded-xl bg-linear-to-r from-[#D12988] to-[#a031d6] p-2 text-white"
          />

          <span className="bg-linear-to-r from-[#D12988] to-[#a031d6] bg-clip-text text-xl font-bold text-transparent sm:text-2xl">
            FashionMart
          </span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-6 text-base font-medium md:flex lg:gap-8">
          <li>
            <a href="#" className="transition hover:text-[#D12988]">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="transition hover:text-[#D12988]">
              About
            </a>
          </li>
          <li>
            <a href="#" className="transition hover:text-[#D12988]">
              Products
            </a>
          </li>
          <li>
            <a href="#" className="transition hover:text-[#D12988]">
              Contact
            </a>
          </li>
        </ul>

        {/* Right Side Icons */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-4">

          {/* Desktop Icons */}
          <div className="hidden items-center gap-4 md:flex lg:gap-5">
            <button aria-label="Search">
              <Search size={21} />
            </button>
            <button aria-label="Wishlist">
              <Heart size={21} />
            </button>
            <button aria-label="Account">
              <User size={21} />
            </button>
          </div>

          {/* Cart */}
          <button
            aria-label="Shopping cart"
            className="relative"
          >
            <ShoppingCart size={23} />
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-linear-to-r from-[#D12988] to-[#a031d6] text-[10px] text-white">
              0
            </span>
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-1 md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-gray-100 bg-white px-5 py-4 shadow-md md:hidden">
          <ul className="flex flex-col gap-4 text-base font-medium">
            <li>
              <a
                href="#"
                onClick={() => setIsOpen(false)}
                className="block hover:text-[#D12988]"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={() => setIsOpen(false)}
                className="block hover:text-[#D12988]"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={() => setIsOpen(false)}
                className="block hover:text-[#D12988]"
              >
                Products
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={() => setIsOpen(false)}
                className="block hover:text-[#D12988]"
              >
                Contact
              </a>
            </li>
          </ul>

          {/* Mobile Extra Icons */}
          <div className="mt-5 flex gap-6 border-t border-gray-100 pt-4">
            <button aria-label="Search">
              <Search size={21} />
            </button>
            <button aria-label="Wishlist">
              <Heart size={21} />
            </button>
            <button aria-label="Account">
              <User size={21} />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
