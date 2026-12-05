import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import useCart from "../Components/useCart";
import { apiRequest } from "../utils/api";

const CheckoutPage = () => {
  const { items, clearCart } = useCart();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (!localStorage.getItem("fashion-mart-token")) return <Navigate to="/login?redirect=/checkout" replace />;
  if (items.length === 0) return <Navigate to="/cart" replace />;

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const handleSubmit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    const shipping = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const { orderId } = await apiRequest("/orders", {
        method: "POST",
        body: JSON.stringify({ shipping, items: items.map(({ id, quantity }) => ({ productId: String(id), quantity })) }),
      });
      clearCart();
      navigate(`/order-success/${orderId}`);
    } catch (requestError) {
      setError(requestError.message);
      setBusy(false);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
      <p className="mt-2 text-gray-600">Enter your delivery details. Pay in cash when your order arrives.</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold">Delivery address</h2>
          {[["name", "Full name", "text"], ["phone", "Phone number", "tel"], ["address", "Street address", "text"], ["city", "City", "text"], ["state", "State", "text"], ["postalCode", "Postal code", "text"]].map(([name, label, type]) => (
            <label key={name} className="block text-sm font-semibold text-gray-700">{label}<input required name={name} type={type} maxLength="120" autoComplete={name === "postalCode" ? "postal-code" : name} className="mt-1 min-h-12 w-full rounded-lg border border-gray-300 px-3 font-normal" /></label>
          ))}
          {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
          <button disabled={busy} className="min-h-12 w-full rounded-xl bg-[#211923] px-4 font-bold text-white hover:bg-[#c52a87] disabled:opacity-60">{busy ? "Placing order..." : `Place COD order · ₹${total.toLocaleString("en-IN")}`}</button>
          <Link to="/cart" className="block text-center text-sm text-[#bd267e] underline">Back to bag</Link>
        </form>
        <aside className="h-fit rounded-2xl bg-[#fff7fc] p-5">
          <h2 className="text-xl font-bold">Order summary</h2>
          {items.map((item) => <p key={item.id} className="mt-3 flex justify-between gap-3 text-sm text-gray-700"><span>{item.title} × {item.quantity}</span><span>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span></p>)}
          <p className="mt-5 flex justify-between border-t border-pink-200 pt-4 font-bold"><span>Total</span><span>₹{total.toLocaleString("en-IN")}</span></p>
        </aside>
      </div>
    </section>
  );
};

export default CheckoutPage;
