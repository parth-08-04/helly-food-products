function Processing() {
  const steps = [
    {
      number: "01",
      title: "Raw Cashew Selection",
      description:
        "Raw cashews are selected and prepared for the processing process.",
    },
    {
      number: "02",
      title: "Processing",
      description:
        "The raw cashews go through the required processing stages to obtain the edible kernels.",
    },
    {
      number: "03",
      title: "Grading & Sorting",
      description:
        "Kernels are carefully sorted and graded according to size, quality and type.",
    },
    {
      number: "04",
      title: "Quality Check",
      description:
        "Finished kernels are checked before they are prepared for packaging and bulk supply.",
    },
  ];

  return (
    <section
      id="processing"
      className="relative bg-ivory border-t border-almond/70 px-5 sm:px-6 lg:px-8 py-20 md:py-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">

          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-gold"></span>
            <p className="text-bronze text-xs font-semibold uppercase tracking-[0.22em]">
              Our Process
            </p>
            <span className="h-px w-8 bg-gold"></span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-espresso tracking-tight mb-5">
            From Raw Cashew to Quality Kernels
          </h2>

          <p className="text-stone-warm text-base sm:text-lg leading-relaxed">
            Our processing journey focuses on careful handling,
            grading and quality checks before the finished kernels
            are prepared for bulk buyers.
          </p>

        </div>

        {/* Process Layout */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">

          {/* Left Image */}
          <div className="relative lg:col-span-6">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -left-4 hidden sm:block h-full w-full rounded-[2rem] border border-gold/40 bg-linen/50"
            />

            <div className="group relative rounded-[2rem] overflow-hidden shadow-warm-lg ring-1 ring-espresso/10 bg-linen">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Factory_workers_engaged_in_deshelling%2C_scooping%2C_and_kernel_separation_of_cashew_nuts.jpg"
                alt="Cashew processing facility"
                loading="lazy"
                className="w-full h-[380px] sm:h-[460px] md:h-[540px] object-cover object-center transition duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/55 via-espresso/5 to-transparent"
              />
            </div>

            {/* Image Label */}
            <div className="absolute bottom-5 left-5 right-5 sm:right-auto rounded-2xl border border-white/60 bg-cream/92 backdrop-blur-md shadow-warm-lg px-5 py-4 sm:w-80">

              <div className="flex items-center gap-2 mb-1">
                <span className="h-[1.5px] w-4 bg-gold"></span>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                  Processing Focus
                </p>
              </div>

              <p className="font-display font-bold text-espresso text-base">
                Quality • Grading • Consistency
              </p>

            </div>

          </div>

          {/* Right Process Steps */}
          <div className="relative lg:col-span-6">

            {/* Connecting Line */}
            <div
              aria-hidden="true"
              className="absolute left-[2.15rem] top-10 bottom-10 w-[2px] bg-gradient-to-b from-gold via-sand to-gold/30 hidden sm:block"
            ></div>

            <div className="space-y-5">

              {steps.map((step) => (
                <div
                  key={step.number}
                  className="group relative flex gap-5 p-5 sm:p-6 rounded-2xl bg-cream border border-almond/90 shadow-warm transition duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-warm-lg"
                >

                  {/* Number */}
                  <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-full bg-espresso text-gold-light flex items-center justify-center font-display text-base font-bold ring-4 ring-ivory shadow-sm transition duration-300 group-hover:bg-walnut group-hover:scale-105">
                    {step.number}
                  </div>

                  {/* Content */}
                  <div className="pt-0.5">

                    <h3 className="font-display text-xl font-bold text-espresso mb-1.5">
                      {step.title}
                    </h3>

                    <p className="text-stone-warm text-[15px] leading-relaxed">
                      {step.description}
                    </p>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

        {/* Process Flow */}
        <div className="mt-16">

          <div className="rounded-[1.75rem] bg-linen border border-almond/90 px-6 py-8 md:px-10 md:py-9 shadow-xs">

            <div className="flex items-center justify-center gap-3 mb-7">
              <span className="h-px w-8 bg-gold/70"></span>
              <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-bronze">
                Our Demonstration Process Flow
              </p>
              <span className="h-px w-8 bg-gold/70"></span>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-2.5 md:gap-3 flex-wrap">

              <div className="w-full md:w-auto text-center rounded-full bg-cream border border-almond px-6 py-3 text-sm font-semibold text-espresso shadow-xs">
                Raw Cashew
              </div>

              <span className="text-gold text-xl font-bold rotate-90 md:rotate-0">
                →
              </span>

              <div className="w-full md:w-auto text-center rounded-full bg-cream border border-almond px-6 py-3 text-sm font-semibold text-espresso shadow-xs">
                Processing
              </div>

              <span className="text-gold text-xl font-bold rotate-90 md:rotate-0">
                →
              </span>

              <div className="w-full md:w-auto text-center rounded-full bg-cream border border-almond px-6 py-3 text-sm font-semibold text-espresso shadow-xs">
                Grading
              </div>

              <span className="text-gold text-xl font-bold rotate-90 md:rotate-0">
                →
              </span>

              <div className="w-full md:w-auto text-center rounded-full bg-cream border border-almond px-6 py-3 text-sm font-semibold text-espresso shadow-xs">
                Quality Check
              </div>

              <span className="text-gold text-xl font-bold rotate-90 md:rotate-0">
                →
              </span>

              <div className="w-full md:w-auto text-center rounded-full bg-espresso text-gold-light border border-gold/30 px-6 py-3 text-sm font-bold shadow-warm">
                Bulk Supply
              </div>

            </div>

          </div>

        </div>

        {/* Demo Notice */}
        <div className="mt-7 text-center">

          <p className="text-xs sm:text-sm text-stone-warm/80 italic">
            Processing stages shown here are for demonstration and
            will be updated according to the actual process followed
            at the facility.
          </p>

        </div>

      </div>
    </section>
  );
}

export default Processing;