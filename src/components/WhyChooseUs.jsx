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
    <section className="bg-[#f8f5ef] px-6 md:px-8 py-20">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-[#8b5e34] font-semibold uppercase tracking-[0.2em] mb-3">
            Why Choose Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#3f2a18] mb-4">
            Built Around Quality & Trust
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We focus on quality processing, consistent supply and
            dependable service for our wholesale customers.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {points.map((point) => (
            <div
              key={point.title}
              className="bg-white p-7 rounded-2xl shadow-sm hover:shadow-lg transition duration-300"
            >
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center bg-[#ead9c4] rounded-xl text-2xl mb-5">
                {point.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-[#5c3b20] mb-3">
                {point.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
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