import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { apiRequest } from "../utils/api";

const AuthPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [registering, setRegistering] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const body = Object.fromEntries(form.entries());
    try {
      const { token, user } = await apiRequest(`/auth/${registering ? "register" : "login"}`, { method: "POST", body: JSON.stringify(body) });
      localStorage.setItem("fashion-mart-token", token);
      localStorage.setItem("fashion-mart-user", JSON.stringify(user));
      navigate(searchParams.get("redirect") || "/account");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="mx-auto min-h-[55vh] max-w-lg px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">{registering ? "Create your account" : "Welcome back"}</h1>
      <p className="mt-2 text-gray-600">Sign in to place orders and track your purchases.</p>
      <form onSubmit={handleSubmit} className="mt-7 space-y-4 rounded-2xl border border-gray-200 p-6">
        {registering && <label className="block text-sm font-semibold text-gray-700">Name<input required minLength="2" maxLength="100" name="name" autoComplete="name" className="mt-1 min-h-12 w-full rounded-lg border border-gray-300 px-3 font-normal" /></label>}
        <label className="block text-sm font-semibold text-gray-700">Email<input required type="email" name="email" autoComplete="email" className="mt-1 min-h-12 w-full rounded-lg border border-gray-300 px-3 font-normal" /></label>
        <label className="block text-sm font-semibold text-gray-700">Password<input required minLength={registering ? 8 : undefined} type="password" name="password" autoComplete={registering ? "new-password" : "current-password"} className="mt-1 min-h-12 w-full rounded-lg border border-gray-300 px-3 font-normal" /></label>
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
        <button disabled={busy} className="min-h-12 w-full rounded-xl bg-[#211923] font-bold text-white hover:bg-[#c52a87] disabled:opacity-60">{busy ? "Please wait..." : registering ? "Create account" : "Sign in"}</button>
        <p className="text-center text-sm text-gray-600">
          {registering ? "Already registered? " : "New to Fashion Mart? "}
          <button type="button" onClick={() => { setRegistering(!registering); setError(""); }} className="font-semibold text-[#bd267e] underline">{registering ? "Sign in" : "Create an account"}</button>
        </p>
      </form>
      <p className="mt-4 text-center text-sm"><Link to="/cart" className="text-[#bd267e] underline">Return to bag</Link></p>
    </section>
  );
};

export default AuthPage;
