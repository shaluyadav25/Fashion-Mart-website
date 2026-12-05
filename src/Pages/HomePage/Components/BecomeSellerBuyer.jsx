import BecomeABuyer from "./BecomeABuyer"
import BecomeASeller from "./BecomeASeller"


const BecomeSellerBuyer = () => {
  return (
    <section className="mx-auto my-16 grid max-w-7xl gap-5 px-4 sm:px-6 lg:my-24 lg:grid-cols-2 lg:px-8">
      <BecomeASeller />
      <BecomeABuyer />
    </section>
  )
}

export default BecomeSellerBuyer