
import { Link } from "react-router-dom";

const OurTeam = () => {
  const team = [
    { title: "Collection curation", description: "Finding useful pieces across our clothing and accessory collections." },
    { title: "Product discovery", description: "Making it easier to compare categories and find a good fit." },
    { title: "Seller connections", description: "Helping shoppers and sellers find their place in the marketplace." },
  ];

  return (
    <section className="bg-[#f8f3f7] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <h2 className="text-3xl font-bold text-[#28202b] sm:text-4xl">People behind the experience</h2>
          <p className="mt-3 max-w-[60ch] leading-7 text-gray-700">Different parts of the shop work together to keep discovery and support clear.</p>
          <Link to="/contact" className="mt-5 inline-flex font-bold text-[#bd267e] hover:underline">Talk to our team</Link>
        </div>
        <ul className="grid gap-6 sm:grid-cols-3">
          {team.map(({ title, description }) => (
            <li key={title}>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-2 max-w-[35ch] leading-6 text-gray-700">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default OurTeam