
import womenImage from "../../../assets/men.jpeg";
import kidsImage from "../../../assets/kids.jpeg";

const AboutUs = () => {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
      <div className="grid grid-cols-2 items-end gap-4">
        <img src={womenImage} alt="A look from the clothing collection" loading="lazy" className="aspect-[3/4] w-full rounded-3xl object-cover" />
        <img src={kidsImage} alt="Clothing for kids in the FashionMart collection" loading="lazy" className="mb-10 aspect-[4/5] w-full rounded-3xl object-cover" />
      </div>
      <div>
        <h2 className="text-3xl font-bold text-[#28202b] sm:text-4xl">A shop for everyday style</h2>
        <p className="mt-5 max-w-[60ch] text-base leading-7 text-gray-700">
          Getting dressed should feel simple. FashionMart brings together clothing and accessories for women, men and kids, with collections that are easy to browse and straightforward to shop.
        </p>
        <p className="mt-4 max-w-[60ch] text-base leading-7 text-gray-700">
          From a familiar wardrobe staple to a new-season find, our goal is to help you choose pieces that fit your own routine and style.
        </p>
      </div>
    </section>
  )
}

export default AboutUs