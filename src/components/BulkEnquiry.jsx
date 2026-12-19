function BulkEnquiry() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-espresso-deep via-espresso to-walnut px-5 sm:px-6 lg:px-8 py-22 md:py-26">
      {/* Subtle decorative glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-80 w-[720px] rounded-full bg-gold/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-bronze/25 blur-3xl"
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">

        {/* Small Heading */}
        <div className="inline-flex items-center gap-3 mb-5">
          <span className="h-px w-8 bg-gold/70"></span>
          <p className="text-gold-light text-xs font-semibold uppercase tracking-[0.24em]">
            Bulk Orders
          </p>
          <span className="h-px w-8 bg-gold/70"></span>
        </div>

        {/* Main Heading */}
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-bold text-ivory tracking-tight leading-[1.12] mb-6">
          Looking for Cashews in Bulk?
        </h2>

        {/* Description */}
        <p className="text-gold-light/90 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-12">
          Tell us your required cashew grade and quantity.
          We can discuss availability, specifications and
          current wholesale pricing for your requirement.
        </p>

        {/* Enquiry Points */}
        <div className="grid sm:grid-cols-3 gap-5 max-w-3xl mx-auto mb-12">

          <div className="rounded-2xl bg-white/[0.06] border border-gold/25 border-t-gold/60 backdrop-blur-sm p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.1]">
            <p className="font-display text-lg text-ivory font-semibold">
              Wholesale Supply
            </p>

            <p className="text-gold-light/80 text-sm mt-1.5">
              Suitable for bulk buyers
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.06] border border-gold/25 border-t-gold/60 backdrop-blur-sm p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.1]">
            <p className="font-display text-lg text-ivory font-semibold">
              Grade Selection
            </p>

            <p className="text-gold-light/80 text-sm mt-1.5">
              Discuss your required grade
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.06] border border-gold/25 border-t-gold/60 backdrop-blur-sm p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.1]">
            <p className="font-display text-lg text-ivory font-semibold">
              Current Pricing
            </p>

            <p className="text-gold-light/80 text-sm mt-1.5">
              Get the latest price
            </p>
          </div>

        </div>

        {/* Main CTA */}
        <a
          href="#contact"
          className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-light text-espresso px-9 py-4 text-sm font-bold tracking-wide shadow-warm-lg transition duration-300 hover:-translate-y-0.5 hover:bg-ivory"
        >
          <span>Send Bulk Enquiry</span>
          <svg
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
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

      </div>
    </section>
  );
}

export default BulkEnquiry;