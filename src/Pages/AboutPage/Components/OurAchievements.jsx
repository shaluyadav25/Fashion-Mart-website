
const OurAchievements = () => {
  const points = [
    { title: "Clear product details", copy: "See the essentials while you browse." },
    { title: "Straightforward returns", copy: "Review the return window before you order." },
    { title: "Secure shopping", copy: "Use the available payment options at checkout." },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <h2 className="text-3xl font-bold text-[#28202b] sm:text-4xl">A better way to browse</h2>
          <p className="mt-4 leading-7 text-gray-700">We keep the essentials close at hand, so you can spend less time finding your way around and more time choosing what you love.</p>
        </div>
        <ul className="grid gap-6 sm:grid-cols-3">
          {points.map(({ title, copy }) => (
            <li key={title}>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-2 max-w-[35ch] leading-6 text-gray-700">{copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default OurAchievements