import { RotateCcw, Van } from "lucide-react";
import girls from "../../../assets/shopping.webp";
const HeroSection = () => {
  return (
    <>
      <div className="bg-linear-to-r from-[#F9DFF2] to-[#F9F5FF] min-h-screen flex flex-col lg:flex-row justify-between py-9 pl-10 lg:pl-25 pr-10 lg:pr-30">
        <div>
       
          <h1 className="leading-tight mb-10 font-extrabold text-3xl lg:text-6xl">
            {" "}
            <span className="bg-linear-to-r from-[#D12988] to-[#a031d6] bg-clip-text text-transparent">
              Discover <br />
            </span>{" "}
            Your Style
          </h1>
          <p className="text-gray-500 text-xl font-medium mb-5 w-65 lg:w-130">
            Step into a world of elegance and trendsetting fashion. From 
            casual chic to glamorous evening wear, find everything that 
            makes you shine. 
          </p>
          <div className="flex flex-col lg:flex-row justify-between">
            <div className="flex gap-2 bg-white shadow-2xl py-2 px-2 my-5 rounded-2xl w-60 h-20">
              <div>
                <Van
                  size={40}
                  className="h-13 p-2 bg-[#F9DFF2] text-purple-500 rounded-2xl fill-pink-400"
                />
              </div>
              <div>
                <h1 className="font-bold">Free Shipping</h1>
                <p className="text-gray-500">On orders 500Rs+</p>
              </div>
            </div>
            <div className="flex gap-2 bg-white shadow-2xl py-2  m-1 lg:m-5 px-2 mb-10 rounded-2xl w-60 h-20">
              <div>
                <RotateCcw
                  size={40}
                  className="h-13 p-2 bg-[#F9DFF2] rounded-2xl text-purple-500"
                />
              </div>
              <div>
                <h1 className="font-bold">Easy Returns </h1>
                <p className="text-gray-500">7-days policy</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-4">
            <button className="bg-linear-to-r from-[#D12988] to-[#a031d6] p-3 text-center text-lg  rounded-3xl h-12 w-40 text-white font-bold">
              Shop Now →
            </button>
            <button className="bg-white shadow-2xl p-3 text-center text-lg  rounded-3xl h-12 w-60 font-bold">
              Explore Collection
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-3 mt-10">
            <div className="border-r-2 border-gray-500 px-10">
              <h1 className="bg-linear-to-r from-[#D12988] to-[#a031d6] bg-clip-text text-transparent text-4xl font-bold">
                2M+
              </h1>
              <p className="text-gray-500  font-medium">Happy Customers</p>
            </div>
            <div className="border-r-2 border-gray-500 px-10">
              <h1 className="bg-linear-to-r from-[#D12988] to-[#a031d6] bg-clip-text text-transparent text-4xl font-bold">
                2M+
              </h1>
              <p className="text-gray-500  font-medium ">Average Rating</p>
            </div>
            <div className="border-r-2 border-gray-500 px-10">
              <h1 className="bg-linear-to-r from-[#D12988] to-[#a031d6] bg-clip-text text-transparent text-4xl font-bold">
                2M+
              </h1>
              <p className="text-gray-500  font-medium ">Product</p>
            </div>
          </div>
        </div>
        <div>
          <img src={girls} alt="img" className="h-154 w-120 rounded-2xl" />
        </div>
      </div>
    </>
  );
};

export default HeroSection;
