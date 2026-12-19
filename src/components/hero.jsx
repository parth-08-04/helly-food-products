function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ivory min-h-[86vh] flex items-center px-5 sm:px-6 lg:px-8 py-16 md:py-22"
    >
      {/* Ambient luxury glows & subtle grain pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-subtle-dots opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 h-[480px] w-[480px] rounded-full bg-gold/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-full bg-sand/35 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">

        {/* Left Content */}
        <div className="lg:col-span-6 animate-soft-rise">

          {/* Small Label */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-cream px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-walnut shadow-xs mb-7">
            <span className="h-2 w-2 rounded-full bg-gold ring-4 ring-gold/20"></span>
            Wholesale Cashew Supplier
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-bold tracking-tight text-espresso leading-[1.08] mb-6">
            Quality Cashews.
            <br />
            <span className="italic font-semibold text-bronze">
              Trusted in Bulk.
            </span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-stone-warm leading-relaxed max-w-xl mb-9">
            We process and supply quality cashew kernels for
            wholesalers, dealers and bulk buyers. Explore our
            available grades and contact us for your quantity
            and pricing requirements.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">

            <a
              href="#grades"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-espresso px-8 py-4 text-sm font-semibold tracking-wide text-ivory shadow-warm transition duration-300 hover:-translate-y-0.5 hover:bg-walnut hover:shadow-warm-lg"
            >
              <span>View Cashew Grades</span>
              <svg
                className="h-4 w-4 text-gold-light transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-walnut/40 bg-cream/80 px-8 py-4 text-sm font-semibold tracking-wide text-espresso backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-espresso hover:bg-linen"
            >
              Bulk Enquiry
            </a>

          </div>

          {/* Trust Points */}
          <div className="mt-12 grid grid-cols-3 divide-x divide-almond border-t border-almond pt-7 max-w-lg animate-soft-rise-delay-1">

            <div className="pr-4">
              <p className="font-display text-xl sm:text-2xl font-bold text-espresso">
                Bulk
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-medium uppercase tracking-wider text-stone-warm">
                Supply
              </p>
            </div>

            <div className="px-4 sm:px-6">
              <p className="font-display text-xl sm:text-2xl font-bold text-espresso">
                Quality
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-medium uppercase tracking-wider text-stone-warm">
                Processing
              </p>
            </div>

            <div className="pl-4 sm:pl-6">
              <p className="font-display text-xl sm:text-2xl font-bold text-espresso">
                Direct
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-medium uppercase tracking-wider text-stone-warm">
                Enquiry
              </p>
            </div>

          </div>

        </div>

        {/* Right Image */}
        <div className="relative lg:col-span-6 animate-soft-rise-delay-2">

          {/* Offset decorative golden frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 -right-4 hidden sm:block h-full w-full rounded-[2rem] border border-gold/40 bg-gold/5"
          />

          {/* Main Image */}
          <div className="group relative rounded-[2rem] overflow-hidden shadow-warm-lg ring-1 ring-espresso/10 bg-linen">
            <img
              src="https://images.pexels.com/photos/33653865/pexels-photo-33653865.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Premium cashew kernels"
              className="w-full h-[380px] sm:h-[460px] md:h-[540px] object-cover transition duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/55 via-espresso/5 to-transparent"
            />
          </div>

          {/* Floating Information Card */}
          <div className="absolute left-4 right-4 sm:left-6 sm:right-auto bottom-4 sm:bottom-6 rounded-2xl border border-white/60 bg-cream/92 backdrop-blur-md shadow-warm-lg p-5 sm:w-80">

            <div className="flex items-center gap-2 mb-1.5">
              <span className="h-[1.5px] w-5 bg-gold"></span>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                Bulk Supply
              </p>
            </div>

            <h3 className="font-display text-xl font-bold text-espresso mb-3">
              Cashew Kernels
            </h3>

            <div className="flex items-center justify-between border-t border-almond pt-3 text-sm">
              <span className="text-stone-warm font-medium">
                Grades
              </span>

              <span className="rounded-full bg-linen px-3 py-1 text-xs font-bold tracking-wide text-walnut ring-1 ring-gold/25">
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