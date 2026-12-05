import cta from "../assets/KO7JiQa.png";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="mx-auto my-16 max-w-7xl px-4 sm:px-6 lg:my-24 lg:px-8">
      <Link to="/product" aria-label="Browse the latest FashionMart offers" className="block overflow-hidden rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D12988]">
        <img src={cta} alt="Shop the latest FashionMart offers" loading="lazy" className="max-h-[360px] w-full object-cover transition duration-500 hover:scale-[1.02]" />
      </Link>
    </section>
  );
};

export default CTA;
