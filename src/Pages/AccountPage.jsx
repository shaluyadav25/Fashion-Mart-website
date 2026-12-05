import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../utils/api";

const AccountPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const user = JSON.parse(localStorage.getItem("fashion-mart-user") || "null");

  useEffect(() => {
    if (!localStorage.getItem("fashion-mart-token")) return;
    apiRequest("/orders/mine").then(({ orders: result }) => setOrders(result)).catch((requestError) => setError(requestError.message));
  }, []);

  const signOut = () => {
    localStorage.removeItem("fashion-mart-token");
    localStorage.removeItem("fashion-mart-user");
    navigate("/");
  };

  if (!user || !localStorage.getItem("fashion-mart-token")) return <section className="mx-auto max-w-xl px-4 py-16 text-center"><h1 className="text-2xl font-bold">Sign in to view your account</h1><Link to="/login" className="mt-5 inline-block rounded-xl bg-[#211923] px-6 py-3 font-bold text-white">Sign in</Link></section>;
  return (
    <section className="mx-auto min-h-[55vh] max-w-4xl px-4 py-12 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <div><h1 className="text-3xl font-bold">Hello, {user.name}</h1><p className="mt-1 text-gray-600">{user.email}</p></div>
        <div className="flex items-center gap-3">
          {user.role === "admin" && <Link to="/admin" className="font-semibold text-[#bd267e] underline">Admin panel</Link>}
          <button type="button" onClick={signOut} className="rounded-lg border border-gray-300 px-4 py-2 font-semibold">Sign out</button>
        </div>
      </div>
      <h2 className="mt-9 text-xl font-bold">Your orders</h2>
      {error && <p role="alert" className="mt-4 text-rose-700">{error}</p>}
      {!error && orders.length === 0 && <p className="mt-4 text-gray-600">No orders yet. <Link to="/product" className="text-[#bd267e] underline">Browse products</Link></p>}
      <div className="mt-4 space-y-4">
        {orders.map((order) => <article key={order._id} className="rounded-xl border border-gray-200 p-5">
          <div className="flex flex-wrap justify-between gap-2"><p className="font-semibold">Order {order._id}</p><p className="capitalize text-gray-700">{order.status}</p></div>
          <p className="mt-2 text-sm text-gray-600">{order.items.map((item) => `${item.title} × ${item.quantity}`).join(", ")}</p>
          <p className="mt-2 font-bold">₹{order.total.toLocaleString("en-IN")} · Cash on delivery</p>
        </article>)}
      </div>
    </section>
  );
};

export default AccountPage;
