import home from "../../../assets/bag.png"
import { Link } from "react-router-dom";

const BecomeABuyer = () => {
  return (
    <section className="flex min-h-[360px] flex-col justify-between overflow-hidden rounded-3xl bg-linear-to-br from-[#3978df] to-[#1b929b] p-7 text-white sm:p-9">
      <div className="flex items-center justify-between gap-4">
        <div className="max-w-sm">
          <h2 className="text-3xl font-bold sm:text-4xl">Find your next favourite</h2>
          <p className="mt-3 leading-7 text-white/90">Browse clothing and accessories across the collections.</p>
        </div>
        <img src={home} alt="" loading="lazy" className="hidden h-36 w-36 object-contain sm:block" />
      </div>
      <Link to="/product" className="mt-7 inline-flex min-h-12 w-fit items-center rounded-full bg-white px-6 font-bold text-[#2869c8] transition hover:bg-blue-50">
        Start shopping
      </Link>
    </section>
  )
}

export default BecomeABuyer