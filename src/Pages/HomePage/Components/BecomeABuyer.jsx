import home from "../../../assets/bag.png"

const BecomeABuyer = () => {
  return (
     <>
     <div className="bg-linear-to-r from-[#3A83F4] to-[#19B1B0] rounded-2xl w-170 p-5">
      <div className=" text-white  flex flex-col gap-4">
      
          <img src={home} alt="h" className="h-60 w-55" />
          <h3 className="text-4xl font-bold">Become a Buyer</h3>
          <p>Discover amazing products from trusted sellers and enjoy exclusive deals.</p>
          <ul className="gap-2 my-4">
            <li>✓  Free Shipping on Orders 500Rs+</li> 
            <li>✓ 07-Day Easy Returns</li>
            <li>✓ Secure Payment Options</li>
          </ul>
          <div>
            <button className="bg-white rounded-3xl text-[#3A83F4] font-bold text-center h-12 w-40 p-2">Start Shopping</button>
          </div>
        
      </div>
     </div>
    </>
  )
}

export default BecomeABuyer