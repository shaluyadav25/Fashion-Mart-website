
const AboutOurValues = () => {
  const values = [
    { title: "Style for everyone", copy: "Collections for different ages, occasions and everyday plans." },
    { title: "Easy to explore", copy: "Clear categories and useful product details make browsing feel simple." },
    { title: "Made for real routines", copy: "Wearable picks that can fit into the way you already live." },
  ];

  return (
    <section className="bg-[#fff7fc] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <h2 className="text-3xl font-bold text-[#28202b] sm:text-4xl">What matters to us</h2>
          <p className="mt-3 max-w-[60ch] leading-7 text-gray-700">A good shopping experience starts with useful choices and clear information.</p>
        </div>
        <ul className="space-y-6">
          {values.map(({ title, copy }) => (
            <li key={title} className="max-w-[65ch]">
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 leading-7 text-gray-700">{copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default AboutOurValues