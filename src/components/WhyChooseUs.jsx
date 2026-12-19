function WhyChooseUs() {
  const points = [
    {
      icon: "✓",
      title: "Quality Products",
      description:
        "We focus on supplying carefully processed and properly graded cashew kernels.",
    },
    {
      icon: "📦",
      title: "Bulk Supply",
      description:
        "Our business is focused on wholesale and large-quantity requirements.",
    },
    {
      icon: "⚙️",
      title: "Careful Processing",
      description:
        "Cashews go through multiple processing and sorting stages before supply.",
    },
    {
      icon: "🤝",
      title: "Reliable Service",
      description:
        "We aim to build long-term relationships with dealers and bulk buyers.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-linen border-t border-almond/70 px-5 sm:px-6 lg:px-8 py-20 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[680px] rounded-full bg-gold/12 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-gold"></span>
            <p className="text-bronze text-xs font-semibold uppercase tracking-[0.22em]">
              Why Choose Us
            </p>
            <span className="h-px w-8 bg-gold"></span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-espresso tracking-tight mb-5">
            Built Around Quality & Trust
          </h2>

          <p className="text-stone-warm text-base sm:text-lg leading-relaxed">
            We focus on quality processing, consistent supply and
            dependable service for our wholesale customers.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {points.map((point) => (
            <div
              key={point.title}
              className="group relative overflow-hidden bg-cream p-7 rounded-[1.5rem] border border-almond/90 shadow-warm transition duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-warm-lg"
            >
              {/* Gold top hairline accent on hover */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-gold via-bronze to-walnut opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br from-linen to-gold-light/60 text-2xl text-espresso ring-1 ring-gold/30 shadow-xs mb-6 transition duration-300 group-hover:scale-105">
                {point.icon}
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-bold text-espresso mb-3">
                {point.title}
              </h3>

              {/* Description */}
              <p className="text-stone-warm text-[15px] leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;