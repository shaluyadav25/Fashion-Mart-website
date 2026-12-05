
import { Mail, MessageCircle } from "lucide-react";

const FindUs = () => {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-16">
      <div id="message" className="scroll-mt-28">
        <h2 className="text-3xl font-bold text-[#28202b]">Send us a message</h2>
        <p className="mt-3 max-w-[60ch] leading-7 text-gray-700">Fill in the details below. Submitting will open a new message in your email app.</p>
        <form action="mailto:hello@fashionmart.in" method="post" encType="text/plain" className="mt-7 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-2 block text-base font-semibold">Your name</label>
            <input id="contact-name" name="name" autoComplete="name" required className="min-h-12 w-full rounded-xl border border-gray-300 px-4 outline-none focus:border-[#c52a87] focus:ring-2 focus:ring-pink-100" />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-2 block text-base font-semibold">Email address</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required className="min-h-12 w-full rounded-xl border border-gray-300 px-4 outline-none focus:border-[#c52a87] focus:ring-2 focus:ring-pink-100" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="contact-topic" className="mb-2 block text-base font-semibold">What can we help with?</label>
            <select id="contact-topic" name="topic" defaultValue="Order question" className="min-h-12 w-full rounded-xl border border-gray-300 bg-white px-4 outline-none focus:border-[#c52a87] focus:ring-2 focus:ring-pink-100">
              <option>Order question</option>
              <option>Returns and shipping</option>
              <option>Seller enquiry</option>
              <option>Something else</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="contact-message" className="mb-2 block text-base font-semibold">Message</label>
            <textarea id="contact-message" name="message" rows="5" required className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#c52a87] focus:ring-2 focus:ring-pink-100" />
          </div>
          <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#c52a87] px-6 font-bold text-white transition hover:bg-[#a81f70] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c52a87] sm:col-span-2 sm:w-fit">
            <Mail size={18} aria-hidden="true" /> Send message
          </button>
        </form>
        <p className="mt-3 text-base leading-6 text-gray-700">Email contact is a placeholder until the store’s support address is confirmed.</p>
      </div>
      <div className="space-y-8">
        <section id="shipping" className="scroll-mt-28">
          <div className="flex items-center gap-3">
            <MessageCircle size={25} className="text-[#c52a87]" aria-hidden="true" />
            <h2 className="text-2xl font-bold">Shipping and returns</h2>
          </div>
          <p className="mt-4 max-w-[60ch] leading-7 text-gray-700">Orders over ₹999 qualify for free shipping. Eligible items can be returned within 7 days; check the product and order details for any item-specific conditions.</p>
        </section>
        <section id="faq" className="scroll-mt-28">
          <h2 className="text-2xl font-bold">Common questions</h2>
          <div className="mt-4 space-y-3">
            <details className="rounded-2xl bg-[#f8f3f7] p-4">
              <summary className="cursor-pointer font-semibold">How do I find a product?</summary>
              <p className="mt-3 max-w-[60ch] leading-6 text-gray-700">Visit Products to search by name, browse a collection or sort by price.</p>
            </details>
            <details className="rounded-2xl bg-[#f8f3f7] p-4">
              <summary className="cursor-pointer font-semibold">How do I ask about an order?</summary>
              <p className="mt-3 max-w-[60ch] leading-6 text-gray-700">Use the message form and include your order details so the support team can help.</p>
            </details>
            <details className="rounded-2xl bg-[#f8f3f7] p-4">
              <summary className="cursor-pointer font-semibold">Can I sell through FashionMart?</summary>
              <p className="mt-3 max-w-[60ch] leading-6 text-gray-700">Choose “Seller enquiry” in the contact form and tell us about your collection.</p>
            </details>
          </div>
        </section>
      </div>
    </section>
  )
}

export default FindUs