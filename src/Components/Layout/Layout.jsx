import { Outlet, useLocation } from "react-router-dom"
import { useEffect } from "react"
import Footer from "./Footer/Footer"
import TopNavbar from "./TopNavbar/TopNavbar"
import Navbar from "./Navbar/Navbar"
import CartProvider from "../CartProvider"

const Layout = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return

    const targets = document.querySelectorAll("main section h2, main section h3, main section p, main section a, main section img, main section article, main section li")
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible")
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })

    document.body.classList.add("scroll-reveal-ready")
    targets.forEach((target, index) => {
      target.style.setProperty("--reveal-delay", `${(index % 5) * 55}ms`)
      observer.observe(target)
    })

    return () => {
      observer.disconnect()
      document.body.classList.remove("scroll-reveal-ready")
    }
  }, [pathname])

  return (
    <CartProvider>
    <TopNavbar/>
    <Navbar/>
    <main>
        <Outlet/>
    </main>
    <Footer/>
    </CartProvider>
  )
}

export default Layout