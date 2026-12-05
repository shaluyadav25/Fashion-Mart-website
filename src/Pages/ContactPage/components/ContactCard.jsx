
import { Link } from "react-router-dom";
import womenImage from "../../../assets/girl-now.jpeg";
import menImage from "../../../assets/men.jpeg";
import kidsImage from "../../../assets/kids.jpeg";

const ContactCard = () => {
  const collections = [
    { title: "Women", image: womenImage },
    { title: "Men", image: menImage },
    { title: "Kids", image: kidsImage },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h2 className="mb-6 text-2xl font-bold text-[#28202b] sm:text-3xl">While you’re here, explore a collection</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {collections.map(({ title, image }) => (
          <Link key={title} to={`/product?category=${title}`} className="group relative overflow-hidden rounded-2xl bg-[#f8f3f7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D12988]">
            <img src={image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
            <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-5 pb-4 pt-12 text-xl font-bold text-white">{title}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default ContactCard