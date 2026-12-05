
import { Link } from "react-router-dom";
import heroImage from "../../../assets/girl-now.jpeg";

const AboutHeroSection = () => {
  return (
    <section className="bg-linear-to-br from-[#fff1fa] via-[#fbf8ff] to-[#f4edff]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div>
          <nav aria-label="Breadcrumb" className="mb-5 text-base text-gray-600">
            <Link to="/" className="hover:text-[#bd267e]">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span aria-current="page">About</span>
          </nav>
          <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-[#231b28] sm:text-5xl lg:text-6xl">
            Fashion for the way you live
          </h1>
          <p className="mt-5 max-w-[60ch] text-lg leading-8 text-gray-700">
            FashionMart brings everyday clothing and useful accessories together in one easy place to shop.
          </p>
          <Link to="/product" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-[#c52a87] px-7 font-bold text-white transition hover:bg-[#a81f70]">
            Explore the collection
          </Link>
        </div>
        <img src={heroImage} alt="A seasonal fashion look from the FashionMart collection" className="aspect-[2/3] w-full rounded-3xl object-cover" />
      </div>
    </section>
  )
}

export default AboutHeroSection