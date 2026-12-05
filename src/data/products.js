import dress from "../assets/girl.webp";
import shirt from "../assets/images (18).jpg";
import jacket from "../assets/images (14).jpg";
import sneakers from "../assets/15334_tan.webp";
import formalShirt from "../assets/boy-jacket.jpg";
import sunglasses from "../assets/chashma.jpg";
import watch from "../assets/watch.webp";
import leatherJacket from "../assets/girls-jac.jpg";
import kidsDress from "../assets/images (5).jpg";
import backpack from "../assets/shopping (2).webp";

export const products = [
  { id: 1, title: "Women Floral Maxi Dress", category: "Women", price: 715, oldPrice: 1299, image: dress, tag: "Bestseller" },
  { id: 2, title: "Men Slim Fit Shirt", category: "Men", price: 280, oldPrice: 699, image: shirt, tag: "Popular" },
  { id: 3, title: "Women Regular Fit Jacket", category: "Women", price: 520, oldPrice: 1299, image: jacket },
  { id: 4, title: "Men Casual Sneakers", category: "Men", price: 630, oldPrice: 1799, image: sneakers },
  { id: 5, title: "Men Formal Shirt", category: "Men", price: 899, oldPrice: 2999, image: formalShirt },
  { id: 6, title: "UV Protection Sunglasses", category: "Accessories", price: 420, oldPrice: 999, image: sunglasses },
  { id: 7, title: "Everyday Smart Watch", category: "Accessories", price: 1199, oldPrice: 1999, image: watch, tag: "Trending" },
  { id: 8, title: "Premium Leather Jacket", category: "Women", price: 2399, oldPrice: 3999, image: leatherJacket },
  { id: 9, title: "Kids Everyday Dress", category: "Kids", price: 630, oldPrice: 1799, image: kidsDress },
  { id: 10, title: "Everyday Fashion Backpack", category: "Accessories", price: 840, oldPrice: 1800, image: backpack },
];

export const categories = ["All", "Women", "Men", "Kids", "Accessories"];
