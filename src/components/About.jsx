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
      className="relative bg-cream border-t border-almond/70 px-5 sm:px-6 lg:px-8 py-20 md:py-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* Main About Layout */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Image */}
          <div className="relative lg:col-span-5">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 -left-4 hidden sm:block h-full w-full rounded-[2rem] border border-gold/40 bg-gold/5"
            />

            <div className="group relative rounded-[2rem] overflow-hidden shadow-warm-lg ring-1 ring-espresso/10 bg-linen">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/d/d7/Cashew_Factory_at_Peranankila.jpg"
                alt="Cashew processing facility"
                loading="lazy"
                className="w-full h-[380px] sm:h-[460px] md:h-[520px] object-cover object-right transition duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/55 via-espresso/5 to-transparent"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute bottom-5 left-5 right-5 sm:right-auto rounded-2xl border border-white/60 bg-cream/92 backdrop-blur-md shadow-warm-lg p-5 sm:w-80">

              <div className="flex items-center gap-2 mb-1">
                <span className="h-[1.5px] w-4 bg-gold"></span>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                  Our Focus
                </p>
              </div>

              <p className="font-display font-bold text-espresso text-base leading-snug">
                Quality • Reliability • Long-Term Relationships
              </p>

            </div>

          </div>

          {/* Content */}
          <div className="lg:col-span-7">

            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-gold"></span>
              <p className="text-bronze text-xs font-semibold uppercase tracking-[0.22em]">
                About Us
              </p>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-espresso tracking-tight leading-[1.12] mb-6">
              A Business Built Around Quality Cashews
            </h2>

            <p className="text-stone-warm text-base sm:text-lg leading-relaxed mb-4">
              We are a cashew processing and bulk supply business
              focused on providing quality cashew kernels to
              wholesalers, dealers and other bulk buyers.
            </p>

            <p className="text-stone-warm text-base sm:text-lg leading-relaxed mb-9">
              From processing and grading to quality checks and
              bulk supply, our aim is to provide buyers with
              dependable products and straightforward communication.
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-4">

              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="group bg-ivory rounded-2xl p-5 border border-almond/90 shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-warm"
                >

                  <div className="flex items-start gap-3.5">

                    <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-linen to-gold-light/70 text-espresso ring-1 ring-gold/30 flex items-center justify-center font-bold text-sm transition duration-300 group-hover:scale-105">
                      ✓
                    </div>

                    <div>

                      <h3 className="font-display text-lg font-bold text-espresso mb-1">
                        {item.title}
                      </h3>

                      <p className="text-sm text-stone-warm leading-relaxed">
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
        <div className="relative mt-16 overflow-hidden rounded-[2rem] bg-gradient-to-r from-espresso via-cocoa to-walnut px-7 md:px-12 py-10 md:py-12 text-center shadow-warm-lg ring-1 ring-gold/25">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold/20 blur-3xl"
          />

          <div className="relative z-10">
            <p className="text-gold-light text-xs uppercase tracking-[0.24em] font-semibold mb-3">
              For Bulk Buyers
            </p>

            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-ivory mb-3">
              Tell Us What You Need
            </h3>

            <p className="text-gold-light/90 max-w-2xl mx-auto leading-relaxed">
              Share your required grade, quantity and packaging
              preference with us, and we can discuss availability
              and current wholesale pricing.
            </p>
          </div>

        </div>

        {/* Demo Notice */}
        <div className="mt-7 text-center">

          <p className="text-xs sm:text-sm text-stone-warm/80 italic">
            Business information shown here is for the demo version
            and will be replaced with the actual company details.
          </p>

        </div>

      </div>
    </section>
  );
}

export default About;