import { Car, HandCoins, Lock, RotateCcw } from "lucide-react";

const WhyUs = () => {
  return (
    <>
      <div className="flex flex-col justify-center text-center m-5 mb-10">
        <h1 className="bg-linear-to-r from-[#D12988] to-[#a031d6] bg-clip-text text-transparent font-bold leading-tight text-2xl lg:text-4xl">
          Why Shop With FashionNova?
        </h1>
        <p className="text-gray-500 mt-4 mb-10">
          Experience the difference with our premium service
        </p>
        <div className="flex flex-col lg:flex-row justify-around">
          <div className="flex flex-col justify-center items-center">
            <Car size={80} className="text-[#DA2779] fill-[#DA2779] bg-[#F9DFF2] rounded-full p-6" />
            <h2 className="text-2xl font-bold m-7">Free Shipping</h2>
            <p>On all orders over $50</p>
          </div>
          <div className="flex flex-col justify-center items-center">
            <RotateCcw  size={80} className="text-blue-700 font-semibold  bg-gray-200 rounded-full p-6"/>{" "}
            <h2 className="text-2xl font-bold m-7">Easy Returns</h2>
            <p>07-day hassle-free returns</p>
          </div>
          <div className="flex flex-col justify-center items-center">
            <Lock size={70} className="text-green-600  bg-green-200 font-bold rounded-full p-4" /> <h2 className="text-2xl font-bold m-7">Secure Payment</h2>
            <p>100% secure transactions</p>
          </div>
          <div className="flex flex-col justify-center items-center">
            <HandCoins size={80} className="text-purple-700  bg-[#F9DFF2] rounded-full p-6" />{" "}
            <h2 className="text-2xl font-bold m-7">24/7 Support</h2>
            <p>Always here to help you</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhyUs;
