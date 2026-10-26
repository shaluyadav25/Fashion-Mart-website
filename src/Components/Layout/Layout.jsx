import { Outlet } from "react-router-dom"
import Footer from "./Footer/Footer"
import TopNavbar from "./TopNavbar/TopNavbar"
import Navbar from "./Navbar/Navbar"

const Layout = () => {
  return (
    <>
    <TopNavbar/>
    <Navbar/>
    <main>
        <Outlet/>
    </main>
    <Footer/>
    </>
  )
}

export default Layout