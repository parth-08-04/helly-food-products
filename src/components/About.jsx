function About() {
  const highlights = [
    {
      title: "Wholesale Focus",
      description:
        "Focused on supplying cashew kernels for dealers, wholesalers and bulk buyers.",
    },
    {
      title: "Quality Processing",
      description:
        "Careful processing, grading and quality checks are an important part of our workflow.",
    },
    {
      title: "Consistent Supply",
      description:
        "We aim to provide dependable supply according to buyer requirements and availability.",
    },
    {
      title: "Direct Communication",
      description:
        "Buyers can directly discuss grades, quantities, packaging and current pricing with us.",
    },
  ];

  return (
    <section
      id="about"
      className="bg-[#f8f5ef] px-6 md:px-8 py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Main About Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Image */}
          <div className="relative">

            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85"
                alt="Cashew processing facility"
                className="w-full h-[420px] md:h-[520px] object-cover"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute bottom-5 left-5 right-5 md:right-auto bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-5 md:w-72">

              <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                Our Focus
              </p>

              <p className="font-bold text-[#5c3b20]">
                Quality • Reliability • Long-Term Relationships
              </p>

            </div>

          </div>

          {/* Content */}
          <div>

            <p className="text-[#8b5e34] font-semibold uppercase tracking-[0.2em] mb-3">
              About Us
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-[#3f2a18] leading-tight mb-6">
              A Business Built Around Quality Cashews
            </h2>

            <p className="text-gray-600 leading-relaxed mb-5">
              We are a cashew processing and bulk supply business
              focused on providing quality cashew kernels to
              wholesalers, dealers and other bulk buyers.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              From processing and grading to quality checks and
              bulk supply, our aim is to provide buyers with
              dependable products and straightforward communication.
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-4">

              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-5 border border-[#ead9c4] hover:shadow-md transition"
                >

                  <div className="flex items-start gap-3">

                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#ead9c4] text-[#6b4423] flex items-center justify-center font-bold">
                      ✓
                    </div>

                    <div>

                      <h3 className="font-bold text-[#5c3b20] mb-1">
                        {item.title}
                      </h3>

                      <p className="text-sm text-gray-600 leading-relaxed">
                        {item.description}
                      </p>

                    </div>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

        {/* Buyer Statement */}
        <div className="mt-14 bg-[#6b4423] rounded-2xl px-6 md:px-10 py-8 text-center">

          <p className="text-[#ead9c4] text-sm uppercase tracking-[0.2em] font-semibold mb-3">
            For Bulk Buyers
          </p>

          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Tell Us What You Need
          </h3>

          <p className="text-[#f5e7d3] max-w-2xl mx-auto leading-relaxed">
            Share your required grade, quantity and packaging
            preference with us, and we can discuss availability
            and current wholesale pricing.
          </p>

        </div>

        {/* Demo Notice */}
        <div className="mt-6 text-center">

          <p className="text-sm text-gray-500">
            Business information shown here is for the demo version
            and will be replaced with the actual company details.
          </p>

        </div>

      </div>
    </section>
  );
}

export default About;