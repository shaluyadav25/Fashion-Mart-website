import img1 from "../../../assets/images (18).jpg"
import img2 from "../../../assets/images (14).jpg"
import img3 from "../../../assets/girl.webp"
import img4 from "../../../assets/watch.webp"
import img5 from "../../../assets/boy-jacket.jpg"
import img6 from "../../../assets/girl-now.jpeg"
import img7 from "../../../assets/images (5).jpg"
import img8 from "../../../assets/shopping (2).webp"

import TrendingProductCard from "./TrendingProductCard"

const TopSellingProduct = () => {
  return (
<>

  <div className="flex flex-col justify-center text-center ">
    <h2 className="bg-linear-to-r from-[#D12988] to-[#a031d6] bg-clip-text text-transparent font-bold leading-tight text-5xl">Top Selling Products</h2>
    <p className="text-gray-600 mb-3">Customer favorites - Join thousands of happy shoppers</p>
  </div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 m-10">
  <TrendingProductCard image={img1} title="Man Fit Shirt" price={280} oldPrice={699} discount={60}/>
  <TrendingProductCard image={img2} title="Women Regular Fit Jacket" price={520} oldPrice={1299} discount={60}/>
  <TrendingProductCard image={img3} title="Women Floral Maxi Dress" price={715} oldPrice={1299} discount={45}/>
  <TrendingProductCard image={img4} title="Smart Watch" price={1199} oldPrice={1999} discount={45}/>
  <TrendingProductCard image={img5} title="Premium Leather Jacket" price={2399} oldPrice={3999} discount={40}/>
  <TrendingProductCard image={img6} title=" Girls jeens top" price={840} oldPrice={1800} discount={55}/>
  <TrendingProductCard image={img7} title="Kids dress for baby girl" price={630} oldPrice={1799} discount={65}/>
  <TrendingProductCard image={img8} title="Men Slim Fit Formal Shirt" price={899} oldPrice={2999} discount={70}/>
</div>

</>    
  )
}

export default TopSellingProduct