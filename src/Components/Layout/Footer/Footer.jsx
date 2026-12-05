import NewsLetter from "../../NewsLetter";
import { Handbag } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <NewsLetter />
      <footer className="bg-[#17121b] px-4 pb-8 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-xl font-bold">
              <Handbag size={35} className="rounded-lg bg-linear-to-r from-[#D12988] to-[#a031d6] p-2" />
              FashionMart
            </Link>
            <p className="mt-4 max-w-xs text-base leading-6 text-white/70">
              Clothing and everyday accessories for the whole family.
            </p>
          </div>
          <div>
            <h2 className="font-bold">Explore</h2>
            <ul className="mt-4 space-y-3 text-base text-white/70">
              <li><Link className="hover:text-white" to="/">Home</Link></li>
              <li><Link className="hover:text-white" to="/about">About us</Link></li>
              <li><Link className="hover:text-white" to="/product">Shop products</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="font-bold">Help</h2>
            <ul className="mt-4 space-y-3 text-base text-white/70">
              <li><Link className="hover:text-white" to="/contact">Contact</Link></li>
              <li><Link className="hover:text-white" to="/contact#shipping">Shipping & returns</Link></li>
              <li><Link className="hover:text-white" to="/contact#faq">Common questions</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="font-bold">Shop with ease</h2>
            <p className="mt-4 text-base leading-6 text-white/70">Browse new looks, compare prices and find something for every day.</p>
          </div>
        </div>
        <div className="mx-auto max-w-6xl pt-6 text-base text-white/60">
          © {new Date().getFullYear()} FashionMart. All rights reserved.
        </div>
      </footer>
    </>
  );
};

export default Footer;