function BulkEnquiry() {
  return (
    <section className="bg-[#6b4423] px-6 md:px-8 py-20">
      <div className="max-w-5xl mx-auto text-center">

        {/* Small Heading */}
        <p className="text-[#ead9c4] font-semibold uppercase tracking-[0.2em] mb-4">
          Bulk Orders
        </p>

        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Looking for Cashews in Bulk?
        </h2>

        {/* Description */}
        <p className="text-[#f5e7d3] text-lg leading-relaxed max-w-2xl mx-auto mb-10">
          Tell us your required cashew grade and quantity.
          We can discuss availability, specifications and
          current wholesale pricing for your requirement.
        </p>

        {/* Enquiry Points */}
        <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-10">

          <div className="bg-white/10 border border-white/20 rounded-xl p-5">
            <p className="text-white font-semibold">
              Wholesale Supply
            </p>

            <p className="text-[#ead9c4] text-sm mt-1">
              Suitable for bulk buyers
            </p>
          </div>

          <div className="bg-white/10 border border-white/20 rounded-xl p-5">
            <p className="text-white font-semibold">
              Grade Selection
            </p>

            <p className="text-[#ead9c4] text-sm mt-1">
              Discuss your required grade
            </p>
          </div>

          <div className="bg-white/10 border border-white/20 rounded-xl p-5">
            <p className="text-white font-semibold">
              Current Pricing
            </p>

            <p className="text-[#ead9c4] text-sm mt-1">
              Get the latest price
            </p>
          </div>

        </div>

        {/* Main CTA */}
        <a
          href="#contact"
          className="inline-block bg-white text-[#6b4423] px-8 py-3.5 rounded-lg font-bold hover:bg-[#f5e7d3] transition"
        >
          Send Bulk Enquiry
        </a>

      </div>
    </section>
  );
}

export default BulkEnquiry;