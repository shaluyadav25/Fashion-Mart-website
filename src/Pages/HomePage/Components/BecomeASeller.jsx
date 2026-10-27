import home from "../../../assets/images__2_-removebg-preview.png"

const BecomeASeller = () => {
  return (
     <>
     <div className="bg-linear-to-r from-[#E649A1] to-[#AF54EE] rounded-2xl w-170 p-5">
      <div className=" text-white  flex flex-col ">
      
          <img src={home} alt="h" className="h-60 w-55" />
          <h3 className="text-4xl my-5 font-bold">Become a Seller</h3>
          <p>Join our platform and start selling your products to millions of customers worldwide.</p>
          <ul className="gap-2 my-4">
            <li>✓ Zero Commission for First Month</li> 
            <li>✓ Easy Product Management</li>
            <li>✓ 24/7 Seller Support</li>
          </ul>
          <div>
            <button className="bg-white rounded-3xl text-[#DA2779] font-bold text-center h-12 w-40 p-2">Get Started</button>
          </div>
        
      </div>
     </div>
    </>
  )
}

export default BecomeASeller