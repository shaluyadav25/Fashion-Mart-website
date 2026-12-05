
import TrendingProductCard from "./TrendingProductCard";
import { products } from "../../../data/products";
import { Link } from "react-router-dom";

const TrendingProduct = () => {
  return (
    <section id="trending" className="mx-auto my-16 max-w-7xl px-4 sm:px-6 lg:my-24 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-3xl font-bold text-[#28202b] sm:text-4xl">Trending products</h2>
          <p className="mt-2 text-gray-600">Fresh picks for the season, ready to make their way into your wardrobe.</p>
        </div>
        <Link to="/product" className="font-bold text-[#bd267e] hover:underline">Shop all products</Link>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.slice(0, 8).map((product) => <TrendingProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
};

export default TrendingProduct;
