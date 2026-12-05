import { Link, useParams } from "react-router-dom";

const OrderSuccessPage = () => {
  const { id } = useParams();
  return (
    <section className="mx-auto min-h-[55vh] max-w-2xl px-4 py-16 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700" aria-hidden="true">✓</div>
      <h1 className="mt-5 text-3xl font-bold text-gray-900">Order placed successfully!</h1>
      <p className="mt-3 text-gray-600">Pay cash when your order is delivered. Order reference: <span className="font-semibold">{id}</span></p>
      <Link to="/account" className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-[#211923] px-6 font-bold text-white hover:bg-[#c52a87]">View your orders</Link>
    </section>
  );
};

export default OrderSuccessPage;
