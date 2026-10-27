import { BatteryCharging, ShoppingCartPlus } from "lucide-react"

const TrendingProductCard = ({image,title,price,oldPrice,discount,para}) => {
  return (
    <>
    <div className="w-full max-w-[300px]  overflow-hidden rounded-xl bg-white  shadow-2xl transition-transform duration-300 hover:translate-y-1">
        <img src={image} alt={title} className="w-full h-64 object-cover" />
<div className="py-8 px-3">
    <h2 className="text-base font-semibold text-gray-900">{title}</h2>
    <p className="mt-2 text-sm text-gray-600">{para}</p>
    <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xl font-bold  text-gray-900">₹{price}</span>
        <span className="text-gray-400 text-sm line-through">₹{oldPrice}</span>
        <span>{discount}% off</span>
    </div>
    <div className="flex justify-between gap-2 mt-4">
        <button className="flex gap-1 bg-yellow-500 rounded-lg text-center text-xs w-40 h-10 p-3"> <ShoppingCartPlus /> ADD TO CARD</button>
        <button className="bg-orange-600 flex gap-2 rounded-lg text-center text-xs w-40 h-10 p-3 text-white"><BatteryCharging  />  BUY NOW</button>
    </div>
</div>
    </div>
    </>
  )
}

export default TrendingProductCard