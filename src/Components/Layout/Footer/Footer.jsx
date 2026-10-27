import NewsLetter from "../../NewsLetter"

const Footer = () => {
  return (
    <>
      <div className="bg-[#111827] text-white">
        <div className="flex flex-col justify-center text-center">
          <h2 className="text-3xl font-bold my-10">Subscribe to Our Newsletter</h2>
        <p >Get the latest updates on new products and exclusive offers</p>
        <p className="my-2 text-pink-600" >Join 50,000+ fashion lovers and get 10% off your first order!</p>
        </div>
      </div>
      <NewsLetter/>
    </>
  )
}

export default Footer