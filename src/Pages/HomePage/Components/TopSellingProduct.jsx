import TrendingProductCard from "./TrendingProductCard"
import { products } from "../../../data/products";

const TopSellingProduct = () => {
  return (
    <section className="bg-[#fff7fc] py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-[#28202b] sm:text-4xl">Top picks this week</h2>
          <p className="mt-2 text-gray-600">A few customer favourites to get your next outfit started.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(2, 10).map((product) => <TrendingProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </section>
  )
}

export default TopSellingProduct