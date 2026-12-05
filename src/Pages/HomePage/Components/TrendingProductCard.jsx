import { Check, ShoppingBag } from "lucide-react"
import { useState } from "react";
import useCart from "../../../Components/useCart";

const TrendingProductCard = ({ product }) => {
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
  };

  return (
    <article className="group overflow-hidden rounded-2xl bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative overflow-hidden bg-[#f6f1f5]">
        <img src={product.image} alt={product.title} loading="lazy" className="aspect-[4/4.5] w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
        <span className="absolute left-3 top-3 rounded-full bg-[#D12988] px-3 py-1 text-sm font-bold text-white">{discount}% off</span>
        {product.tag && <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-sm font-semibold text-gray-800">{product.tag}</span>}
      </div>
      <div className="p-4">
        <p className="text-base font-semibold text-[#bd267e]">{product.category}</p>
        <h3 className="mt-1 min-h-12 text-base font-semibold leading-6 text-gray-900">{product.title}</h3>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">₹{product.price.toLocaleString("en-IN")}</span>
          <span className="text-base text-gray-600 line-through">₹{product.oldPrice.toLocaleString("en-IN")}</span>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          aria-label={`${added ? "Added" : "Add"} ${product.title} to bag`}
          className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#211923] px-4 py-2 text-base font-bold text-white transition hover:bg-[#D12988] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D12988]"
        >
          {added ? <Check size={18} aria-hidden="true" /> : <ShoppingBag size={18} aria-hidden="true" />}
          {added ? "Added to bag" : "Add to bag"}
        </button>
      </div>
    </article>
  )
}

export default TrendingProductCard