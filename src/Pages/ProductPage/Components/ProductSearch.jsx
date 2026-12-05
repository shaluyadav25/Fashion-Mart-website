
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { categories, products } from "../../../data/products";
import TrendingProductCard from "../../HomePage/Components/TrendingProductCard";
import { apiRequest } from "../../../utils/api";

const ProductSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "All";
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [catalog, setCatalog] = useState(products);
  const [catalogError, setCatalogError] = useState("");

  useEffect(() => {
    apiRequest("/products")
      .then(({ products: apiProducts }) => setCatalog(apiProducts.map((product) => {
        const localProduct = products.find((item) => String(item.id) === product._id);
        return { ...localProduct, ...product, id: product._id, image: localProduct?.image || product.image };
      })))
      .catch((error) => setCatalogError(error.message));
  }, []);

  const filtered = catalog.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = `${product.title} ${product.category}`.toLowerCase().includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });
  const visibleProducts = [...filtered].sort((a, b) => {
    if (sort === "price-low") return a.price - b.price;
    if (sort === "price-high") return b.price - a.price;
    return String(a.id).localeCompare(String(b.id), undefined, { numeric: true });
  });

  const chooseCategory = (category) => {
    setSearchParams(category === "All" ? {} : { category });
  };

  return (
    <section id="product-list" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" aria-hidden="true" />
          <label htmlFor="product-search" className="sr-only">Search products</label>
          <input
            id="product-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search clothing and accessories"
            className="min-h-12 w-full rounded-xl border border-gray-300 bg-white pl-11 pr-4 outline-none focus:border-[#c52a87] focus:ring-2 focus:ring-pink-100"
          />
        </div>
        <label className="flex items-center gap-3 text-base font-medium text-gray-700">
          Sort by
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="min-h-12 rounded-xl border border-gray-300 bg-white px-3 text-gray-900 outline-none focus:border-[#c52a87] focus:ring-2 focus:ring-pink-100"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
          </select>
        </label>
      </div>
      <div className="mt-7 flex flex-wrap gap-2" aria-label="Filter products by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => chooseCategory(category)}
            aria-pressed={selectedCategory === category}
            className={`min-h-11 rounded-full px-5 text-base font-semibold transition ${selectedCategory === category ? "bg-[#c52a87] text-white" : "bg-[#f7f1f6] text-gray-800 hover:bg-pink-100"}`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="mb-5 mt-8 flex items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-900">{selectedCategory === "All" ? "All products" : `${selectedCategory} collection`}</h2>
        <p className="text-base text-gray-700" aria-live="polite">{visibleProducts.length} styles</p>
      </div>
      {catalogError && <p role="status" className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">Showing the sample catalog. Live products unavailable: {catalogError}</p>}
      {visibleProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => <TrendingProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="rounded-2xl bg-[#f8f3f7] px-5 py-14 text-center">
          <h3 className="text-xl font-bold">No matching styles</h3>
          <p className="mt-2 text-gray-700">Try another search or choose a different collection.</p>
          <button type="button" onClick={() => { setSearch(""); chooseCategory("All"); }} className="mt-5 min-h-11 rounded-full bg-[#c52a87] px-6 font-semibold text-white hover:bg-[#a81f70]">
            Clear filters
          </button>
        </div>
      )}
    </section>
  )
}

export default ProductSearch