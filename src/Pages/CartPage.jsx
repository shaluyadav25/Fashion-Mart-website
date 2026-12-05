import { Link } from "react-router-dom";
import useCart from "../Components/useCart";

const CartPage = () => {
  const { items, updateQuantity, removeFromCart } = useCart();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="mx-auto min-h-[55vh] max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900">Your shopping bag</h1>
      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl bg-[#fff7fc] p-8 text-center">
          <p className="text-lg text-gray-700">Your bag is empty.</p>
          <Link to="/product" className="mt-5 inline-flex rounded-xl bg-[#c52a87] px-6 py-3 font-semibold text-white">Browse products</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_300px]">
          <div className="space-y-4">
            {items.map((item) => (
              <article key={item.id} className="flex gap-4 rounded-2xl border border-gray-200 p-4">
                <img src={item.image} alt="" className="h-28 w-24 rounded-xl bg-gray-100 object-cover" />
                <div className="min-w-0 flex-1">
                  <h2 className="font-semibold text-gray-900">{item.title}</h2>
                  <p className="mt-1 text-gray-600">₹{item.price.toLocaleString("en-IN")}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <label className="text-sm text-gray-700" htmlFor={`quantity-${item.id}`}>Qty</label>
                    <input id={`quantity-${item.id}`} type="number" min="1" max="99" value={item.quantity} onChange={(event) => updateQuantity(item.id, Math.max(1, Math.min(99, Number(event.target.value) || 1)))} className="w-16 rounded-lg border border-gray-300 px-2 py-1" />
                    <button type="button" onClick={() => removeFromCart(item.id)} className="text-sm font-semibold text-rose-700 underline">Remove</button>
                  </div>
                </div>
                <p className="font-bold text-gray-900">₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
              </article>
            ))}
          </div>
          <aside className="h-fit rounded-2xl bg-[#fff7fc] p-5">
            <h2 className="text-xl font-bold">Order summary</h2>
            <p className="mt-4 flex justify-between text-gray-700"><span>Subtotal</span><span>₹{total.toLocaleString("en-IN")}</span></p>
            <p className="mt-2 flex justify-between font-bold text-gray-900"><span>Total</span><span>₹{total.toLocaleString("en-IN")}</span></p>
            <Link to="/checkout" className="mt-5 flex min-h-12 items-center justify-center rounded-xl bg-[#211923] px-4 font-bold text-white hover:bg-[#c52a87]">Continue to checkout</Link>
          </aside>
        </div>
      )}
    </section>
  );
};

export default CartPage;
