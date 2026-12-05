
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "../../../assets/girl-now.jpeg";

const ProductHeroSection = () => {
  return (
    <section className="bg-linear-to-br from-[#fff1fa] via-[#fbf8ff] to-[#f4edff]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1fr_0.9fr] lg:gap-12 lg:px-8 lg:py-14">
        <div>
          <nav aria-label="Breadcrumb" className="mb-5 text-base text-gray-600">
            <Link to="/" className="hover:text-[#bd267e]">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span aria-current="page">Products</span>
          </nav>
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-[#231b28] sm:text-5xl lg:text-6xl">Find your next favourite</h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-gray-700">
            Browse everyday clothing and accessories across our latest collections.
          </p>
          <Link to="/product#product-list" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#c52a87] px-6 font-bold text-white transition hover:bg-[#a81f70] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c52a87]">
            Browse styles <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <img src={heroImage} alt="A new-season outfit from the FashionMart collection" fetchPriority="high" className="aspect-[2/3] w-full rounded-3xl object-cover" />
      </div>
    </section>
  )
}

export default ProductHeroSection