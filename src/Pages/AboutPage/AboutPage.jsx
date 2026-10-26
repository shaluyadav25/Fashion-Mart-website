import CTA from "../../Components/CTA"
import WhyUs from "../../Components/WhyUs"
import AboutHeroSection from "./Components/AboutHeroSection"
import AboutOurValues from "./Components/AboutOurValues"
import AboutUs from "./Components/AboutUs"
import OurAchievements from "./Components/OurAchievements"
import OurTeam from "./Components/OurTeam"

const AboutPage = () => {
  return (
    <>
    <div>
        <AboutHeroSection/>
        <AboutUs/>
        <WhyUs/>
        <AboutOurValues/>
        <OurTeam/>
        <OurAchievements/>
        <CTA/>
    </div>
    </>
  )
}

export default AboutPage