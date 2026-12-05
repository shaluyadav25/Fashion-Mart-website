
import { Mail } from "lucide-react";

const NewsLetter = () => {
  return (
    <section className="bg-[#17121b] px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <Mail size={34} className="mb-4 text-pink-400" aria-hidden="true" />
        <h2 className="text-3xl font-bold sm:text-4xl">A little more style in your inbox</h2>
        <p className="mt-3 max-w-xl text-base leading-6 text-white/75">
          Get new arrivals, collection notes and offers from FashionMart.
        </p>
        <form action="mailto:hello@fashionmart.in" method="post" encType="text/plain" className="mt-7 flex w-full max-w-lg flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Your email address"
            required
            className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-pink-400"
          />
          <button type="submit" className="rounded-xl bg-[#D12988] px-6 py-3 font-semibold text-white transition hover:bg-[#b82075] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Join the list
          </button>
        </form>
        <p className="mt-3 text-base leading-6 text-white/70">Submitting opens your email app; no mailing-list service is connected yet.</p>
      </div>
    </section>
  )
}

export default NewsLetter