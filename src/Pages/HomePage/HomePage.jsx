import CTA from "../../Components/CTA"
import WhyUs from "../../Components/WhyUs"
import BecomeSellerBuyer from "./Components/BecomeSellerBuyer"
import Category from "./Components/Category"
import HeroSection from "./Components/HeroSection"
import Testimonial from "./Components/Testimonial"
import TopSellingProduct from "./Components/TopSellingProduct"
import TrendingProduct from "./Components/TrendingProduct"
const HomePage = () => {
  return (
    <>
    <div className="overflow-hidden">
    <HeroSection/>
    <Category/>
    <CTA/>
    <TrendingProduct/>
    <TopSellingProduct/>
    <WhyUs/>
    <BecomeSellerBuyer/>
    <Testimonial/>
</div>
    </>
  )
}

export default HomePage