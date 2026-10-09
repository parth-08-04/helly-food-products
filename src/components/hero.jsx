function Hero() {
  return (
    <section
      id="home"
      className="min-h-[85vh] flex items-center bg-[#f8f5ef] px-6 md:px-8 py-16"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* Left Content */}
        <div>

          {/* Small Label */}
          <div className="inline-flex items-center gap-2 bg-[#ead9c4] text-[#6b4423] px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-[#8b5e34]"></span>
            Wholesale Cashew Supplier
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold text-[#3f2a18] leading-tight mb-6">
            Quality Cashews.
            <br />
            <span className="text-[#6b4423]">
              Trusted in Bulk.
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg text-gray-600 leading-relaxed max-w-xl mb-8">
            We process and supply quality cashew kernels for
            wholesalers, dealers and bulk buyers. Explore our
            available grades and contact us for your quantity
            and pricing requirements.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">

            <a
              href="#grades"
              className="inline-block text-center bg-[#6b4423] text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-[#4f321a] transition shadow-sm"
            >
              View Cashew Grades
            </a>

            <a
              href="#contact"
              className="inline-block text-center border-2 border-[#6b4423] text-[#6b4423] px-7 py-3.5 rounded-lg font-semibold hover:bg-[#6b4423] hover:text-white transition"
            >
              Bulk Enquiry
            </a>

          </div>

          {/* Trust Points */}
          <div className="grid grid-cols-3 gap-4 mt-10 max-w-xl">

            <div>
              <p className="text-lg font-bold text-[#5c3b20]">
                Bulk
              </p>
              <p className="text-sm text-gray-500">
                Supply
              </p>
            </div>

            <div>
              <p className="text-lg font-bold text-[#5c3b20]">
                Quality
              </p>
              <p className="text-sm text-gray-500">
                Processing
              </p>
            </div>

            <div>
              <p className="text-lg font-bold text-[#5c3b20]">
                Direct
              </p>
              <p className="text-sm text-gray-500">
                Enquiry
              </p>
            </div>

          </div>

        </div>

        {/* Right Image */}
        <div className="relative">

          {/* Main Image */}
          <div className="rounded-3xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=85"
              alt="Premium cashew kernels"
              className="w-full h-[420px] md:h-[520px] object-cover"
            />
          </div>

          {/* Floating Information Card */}
          <div className="absolute left-4 right-4 md:left-6 md:right-auto bottom-5 md:bottom-6 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-5 md:w-72">

            <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">
              Bulk Supply
            </p>

            <h3 className="text-lg font-bold text-[#5c3b20] mb-2">
              Cashew Kernels
            </h3>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">
                Grades
              </span>

              <span className="font-semibold text-[#6b4423]">
                W180 • W240 • W320
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;