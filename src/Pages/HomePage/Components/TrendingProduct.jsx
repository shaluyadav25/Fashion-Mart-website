
import img1 from "../../../assets/girl.webp"
import img2 from "../../../assets/images (18).jpg"
import img3 from "../../../assets/images (14).jpg"
import img4 from "../../../assets/15334_tan.webp"
import img5 from "../../../assets/boy-jacket.jpg"
import img6 from "../../../assets/chashma.jpg"
import img7 from "../../../assets/watch.webp"
import img8 from "../../../assets/girls-jac.jpg"



import { Flame } from "lucide-react";
import TrendingProductCard from "./TrendingProductCard";

const TrendingProduct = () => {
  return (
    <>
      <div className="m-10 flex flex-col gap-2 justify-center items-center">
        <div className="flex bg-[#F9DFF2] text-[#DA2779] py-3 text-center w-40  px-3 font-bold rounded-2xl">
          <Flame className="text-black fill-amber-600 " />
          <p>Hot Deals</p>
        </div>
                  <h1 className="bg-linear-to-r from-[#D12988] to-[#a031d6] bg-clip-text text-transparent font-bold leading-tight text-5xl">Trending Products</h1>
                  <p className="text-xl text-gray-500 mb-15">What's hot right now - Shop the most loved styles of the season</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 m-5 mb-10">
        <TrendingProductCard image={img1} title="Women Floral Maxi Dress" price={715} oldPrice={1299} discount={45}/>
        <TrendingProductCard image={img2} title="Man Fit Shirt" price={280} oldPrice={699} discount={60}/>
        <TrendingProductCard image={img3} title="Women Regular Fit Jacket" price={520} oldPrice={1299} discount={60}/>
        <TrendingProductCard image={img4} title="Men Casual Sneakers" price={630} oldPrice={1799} discount={65}/>
        <TrendingProductCard image={img5} title="Men Slim Fit Formal Shirt" price={899} oldPrice={2999} discount={70}/>
        <TrendingProductCard image={img6} title="UV Protection Sunglasses" price={420} oldPrice={999} discount={55}/>
        <TrendingProductCard image={img7} title="Smart Watch" price={1199} oldPrice={1999} discount={45}/>
        <TrendingProductCard image={img8} title="Premium Leather Jacket" price={2399} oldPrice={3999} discount={40}/>
      </div>
    </>
  );
};

export default TrendingProduct;
