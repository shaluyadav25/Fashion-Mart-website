import { BrowserRouter, Route, Routes } from "react-router-dom"
import Layout from "./Components/Layout/Layout"
import HomePage from "./Pages/HomePage/HomePage"
import AboutPage from "./Pages/AboutPage/AboutPage"
import ProductPage from "./Pages/ProductPage/ProductPage"
import ContactPage from "./Pages/ContactPage/ContactPage"

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route element={<Layout/>}>
      
      <Route path="/" element={<HomePage/>}/>
      <Route path="/about" element={<AboutPage/>}/>
      <Route path="/product" element={<ProductPage/>}/>
      <Route path="/contact" element={<ContactPage/>}/>
      </Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App