
import img1 from "../../../assets/girl-now.jpeg";
import img2 from "../../../assets/men.jpeg";
import img3 from "../../../assets/kids.jpeg";
import { Link } from "react-router-dom";

const Category = () => {
  const categories = [
    { name: "Women", description: "Dresses, tops, jeans and more", image: img1 },
    { name: "Men", description: "Shirts, everyday essentials and shoes", image: img2 },
    { name: "Kids", description: "Comfortable favourites for little ones", image: img3 },
  ];

  return (
    <section className="mx-auto my-16 max-w-7xl px-4 sm:px-6 lg:my-24 lg:px-8">
      <h2 className="mb-2 text-center text-3xl font-bold leading-tight text-[#28202b] sm:text-4xl lg:text-5xl">
        Shop by Category
      </h2>
      <p className="mb-10 text-center text-base text-gray-600 sm:text-lg">
        Explore our curated collections designed for every style and occasion
      </p>
      <div className="grid gap-5 md:grid-cols-3">
        {categories.map(({ name, description, image }) => (
          <Link
            key={name}
            to={`/product?category=${name}`}
            className="group relative overflow-hidden rounded-3xl bg-[#f7e9f2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D12988]"
          >
            <img src={image} alt="" loading="lazy" className="h-[390px] w-full object-cover transition duration-500 group-hover:scale-[1.03] sm:h-[440px]" />
            <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <h3 className="text-3xl font-bold sm:text-4xl">{name}</h3>
              <p className="mt-2 text-base text-white/90">{description}</p>
              <span className="mt-4 inline-flex rounded-full bg-white px-5 py-2.5 text-base font-bold text-gray-900 transition group-hover:bg-pink-100">
                Shop {name}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Category;
