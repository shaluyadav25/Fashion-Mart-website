import { useState } from "react";
import CartContext from "./CartContext";

const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("fashion-mart-cart") || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const updateItems = (nextItems) => {
    setItems(nextItems);
    localStorage.setItem("fashion-mart-cart", JSON.stringify(nextItems));
  };
  const addToCart = (product) => updateItems(
    items.some((item) => String(item.id) === String(product.id))
      ? items.map((item) => String(item.id) === String(product.id) ? { ...item, quantity: item.quantity + 1 } : item)
      : [...items, { ...product, quantity: 1 }],
  );
  const updateQuantity = (id, quantity) => updateItems(items
    .map((item) => String(item.id) === String(id) ? { ...item, quantity } : item)
    .filter((item) => item.quantity > 0));
  const removeFromCart = (id) => updateItems(items.filter((item) => String(item.id) !== String(id)));
  const clearCart = () => updateItems([]);
  const cartCount = items.reduce((total, item) => total + item.quantity, 0);
  const value = { items, cartCount, addToCart, updateQuantity, removeFromCart, clearCart };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;
