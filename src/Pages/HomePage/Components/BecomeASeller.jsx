import home from "../../../assets/images__2_-removebg-preview.png"
import { Link } from "react-router-dom";

const BecomeASeller = () => {
  return (
    <section className="flex min-h-[360px] flex-col justify-between overflow-hidden rounded-3xl bg-linear-to-br from-[#d93291] to-[#9638c4] p-7 text-white sm:p-9">
      <div className="flex items-center justify-between gap-4">
        <div className="max-w-sm">
          <h2 className="text-3xl font-bold sm:text-4xl">Sell with us</h2>
          <p className="mt-3 leading-7 text-white/90">Bring your collection to FashionMart shoppers and grow your storefront.</p>
        </div>
        <img src={home} alt="" loading="lazy" className="hidden h-36 w-36 object-contain sm:block" />
      </div>
      <Link to="/contact?topic=seller" className="mt-7 inline-flex min-h-12 w-fit items-center rounded-full bg-white px-6 font-bold text-[#b5267c] transition hover:bg-pink-50">
        Become a seller
      </Link>
    </section>
  )
}

export default BecomeASeller