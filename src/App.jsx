import { BrowserRouter, Route, Routes } from "react-router-dom"
import Layout from "./Components/Layout/Layout"
import HomePage from "./Pages/HomePage/HomePage"
import AboutPage from "./Pages/AboutPage/AboutPage"
import ProductPage from "./Pages/ProductPage/ProductPage"
import ContactPage from "./Pages/ContactPage/ContactPage"
import CartPage from "./Pages/CartPage"
import AuthPage from "./Pages/AuthPage"
import CheckoutPage from "./Pages/CheckoutPage"
import OrderSuccessPage from "./Pages/OrderSuccessPage"
import AccountPage from "./Pages/AccountPage"
import AdminPage from "./Pages/AdminPage"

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
      <Route path="/cart" element={<CartPage/>}/>
      <Route path="/login" element={<AuthPage/>}/>
      <Route path="/checkout" element={<CheckoutPage/>}/>
      <Route path="/order-success/:id" element={<OrderSuccessPage/>}/>
      <Route path="/account" element={<AccountPage/>}/>
      </Route>
      <Route path="/admin" element={<AdminPage/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App