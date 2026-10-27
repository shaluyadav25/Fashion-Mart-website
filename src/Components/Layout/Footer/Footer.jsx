import { Mail } from "lucide-react";
import NewsLetter from "../../NewsLetter";

const Footer = () => {
  return (
    <>
      <div className="bg-[#111827] text-white py-16 px-4">
        <div className="flex flex-col items-center justify-center text-center">

          <Mail
            size={40}
            className="text-pink-500 mb-5"
          />

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Subscribe to Our Newsletter
          </h2>

          <p className="text-gray-300">
            Get the latest updates on new products and exclusive offers
          </p>

          <p className="my-3 text-pink-400">
            Join 50,000+ fashion lovers and get 10% off your first order!
          </p>

          <form className="mt-5 flex w-full max-w-md overflow-hidden rounded-full bg-[#E6EEFF]">
            <input
              type="email"
              name="email"
              placeholder="Enter your Email"
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-gray-900 outline-none"
              required
            />

            <button
              type="submit"
              className="bg-pink-600 px-6 py-3 text-sm text-white transition-colors hover:bg-pink-700 sm:px-8"
            >
              Subscribe
            </button>
          </form>

        </div>
      </div>

      <NewsLetter />
    </>
  );
};

export default Footer;