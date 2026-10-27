
import img1 from "../../../assets/girl-now.jpeg";
import img2 from "../../../assets/men.jpeg";
import img3 from "../../../assets/kids.jpeg";

const Category = () => {
  return (
    <div className="my-15 mx-10 p-5">
      <h1 className="text-center bg-linear-to-r from-[#DA2779] to-[#A031D6] bg-clip-text text-transparent mb-2 text-3xl lg:text-5xl font-bold leading-tight">
        Shop by Category
      </h1>

      <p className="text-center text-gray-500 text-lg mb-10">
        Explore our curated collections designed for every style and occasion
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Women */}
        <div className="relative group overflow-hidden rounded-2xl">
          <img
            src={img1}
            alt="Women"
            className="w-full h-130 object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent"></div>

          <div className="absolute bottom-8 left-8 z-10 text-white">
            <h2 className="text-4xl font-bold">Women</h2>
            <div className="opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
              <p className="mt-2 text-lg">Discover your style</p>
              <button className="mt-3 bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-pink-500 hover:text-white transition">
                Shop Now
              </button>
            </div>
          </div>
        </div>

        {/* Men */}
        <div className="relative group overflow-hidden rounded-2xl">
          <img
            src={img2}
            alt="Men"
            className="w-full h-130 object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent"></div>

          <div className="absolute bottom-8 left-8 z-10 text-white">
            <h2 className="text-4xl font-bold">Men</h2>
            <div className="opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
              <p className="mt-2 text-lg">Upgrade your wardrobe</p>
              <button className="mt-3 bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-pink-500 hover:text-white transition">
                Shop Now
              </button>
            </div>
          </div>
        </div>

        {/* Kids */}
        <div className="relative group overflow-hidden rounded-2xl">
          <img
            src={img3}
            alt="Kids"
            className="w-full h-130 object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent"></div>

          <div className="absolute bottom-8 left-8 z-10 text-white">
            <h2 className="text-4xl font-bold">Kids</h2>
            <div className="opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
              <p className="mt-2 text-lg">Cute styles for little ones</p>
              <button className="mt-3 bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-pink-500 hover:text-white transition">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
