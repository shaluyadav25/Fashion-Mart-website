const Testimonial = () => {
  return (
    <section className="mx-auto my-16 max-w-7xl px-4 sm:px-6 lg:my-24 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-3xl font-bold text-[#28202b] sm:text-4xl">A few words from shoppers</h2>
          <p className="mt-2 text-gray-600">Sample reviews shown for layout preview.</p>
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {[
          ["“The quality is great and my order arrived quickly. I have already found a few new favourites.”", "A FashionMart shopper"],
          ["“The styles are easy to mix and match, and there is something for every day.”", "A FashionMart shopper"],
          ["“It was simple to browse, choose a size and find what I needed.”", "A FashionMart shopper"],
        ].map(([quote, byline], index) => (
          <blockquote key={index} className="rounded-2xl bg-[#f8f3f7] p-6">
            <p className="text-lg leading-7 text-gray-800">{quote}</p>
            <footer className="mt-5 text-base font-semibold text-[#bd267e]">{byline}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;