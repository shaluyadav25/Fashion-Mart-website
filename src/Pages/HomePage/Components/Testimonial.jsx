const Testimonial = () => {
  return (
    <div className="flex flex-col justify-center text-center px-5 py-10">
      <h1 className="bg-linear-to-r from-[#D12988] to-[#a031d6] bg-clip-text text-transparent font-bold leading-tight text-2xl mb-3 lg:text-5xl">
        What Our Customers Say
      </h1>

      <p className="text-lg text-gray-600">
        Join thousands of satisfied fashion lovers
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-12 mb-5">

        {/* Card 1 */}
        <div className="flex flex-col gap-4 text-left bg-gray-50 shadow-lg rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
          <p className="text-yellow-500 text-2xl">★★★★★</p>

          <p className="text-gray-600 italic leading-6">
            "Absolutely love FashionNova! The quality is amazing and shipping was super fast. I've already ordered three more times!"
          </p>

          <div className="flex items-center gap-3 mt-auto">
            <div className="bg-[#F9DFF2] text-[#DA2779] rounded-full h-12 w-12 flex items-center justify-center font-bold shrink-0">
              SY
            </div>

            <div>
              <h3 className="font-bold text-gray-900">Shalu Yadav</h3>
              <p className="text-sm text-gray-500">Verified Buyer</p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="flex flex-col gap-4 text-left bg-gray-50 shadow-lg rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
          <p className="text-yellow-500 text-2xl">★★★★★</p>

          <p className="text-gray-600 italic leading-6">
            "Best online shopping experience ever! The products look exactly like the pictures and the customer service is top-notch."
          </p>

          <div className="flex items-center gap-3 mt-auto">
            <div className="bg-blue-200 text-blue-600 rounded-full h-12 w-12 flex items-center justify-center font-bold shrink-0">
              JD
            </div>

            <div>
              <h3 className="font-bold text-gray-900">James Davis</h3>
              <p className="text-sm text-gray-500">Verified Buyer</p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="flex flex-col gap-4 text-left bg-gray-50 shadow-lg rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
          <p className="text-yellow-500 text-2xl">★★★★★</p>

          <p className="text-gray-600 italic leading-6">
            "I'm obsessed! The styles are trendy, prices are affordable, and everything fits perfectly. My new go-to fashion store!"
          </p>

          <div className="flex items-center gap-3 mt-auto">
            <div className="bg-purple-200 text-purple-600 rounded-full h-12 w-12 flex items-center justify-center font-bold shrink-0">
              EW
            </div>

            <div>
              <h3 className="font-bold text-gray-900">Emily Wilson</h3>
              <p className="text-sm text-gray-500">Verified Buyer</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Testimonial;