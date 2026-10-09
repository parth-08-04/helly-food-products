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
      className="bg-white px-6 md:px-8 py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">

          <p className="text-[#8b5e34] font-semibold uppercase tracking-[0.2em] mb-3">
            Our Process
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#3f2a18] mb-4">
            From Raw Cashew to Quality Kernels
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Our processing journey focuses on careful handling,
            grading and quality checks before the finished kernels
            are prepared for bulk buyers.
          </p>

        </div>

        {/* Process Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Image */}
          <div className="relative">

            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85"
                alt="Cashew processing facility"
                className="w-full h-[420px] md:h-[520px] object-cover"
              />
            </div>

            {/* Image Label */}
            <div className="absolute bottom-5 left-5 right-5 md:right-auto bg-white/95 backdrop-blur-sm rounded-xl shadow-lg px-5 py-4 md:w-72">

              <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                Processing Focus
              </p>

              <p className="font-bold text-[#5c3b20]">
                Quality • Grading • Consistency
              </p>

            </div>

          </div>

          {/* Right Process Steps */}
          <div className="relative">

            {/* Connecting Line */}
            <div className="absolute left-6 top-6 bottom-6 w-px bg-[#ead9c4] hidden sm:block"></div>

            <div className="space-y-6">

              {steps.map((step) => (
                <div
                  key={step.number}
                  className="relative flex gap-5 p-5 rounded-2xl bg-[#f8f5ef] border border-transparent hover:border-[#ead9c4] hover:shadow-md transition duration-300"
                >

                  {/* Number */}
                  <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-full bg-[#6b4423] text-white flex items-center justify-center font-bold shadow-sm">
                    {step.number}
                  </div>

                  {/* Content */}
                  <div>

                    <h3 className="text-xl font-bold text-[#5c3b20] mb-2">
                      {step.title}
                    </h3>

                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

        {/* Process Flow */}
        <div className="mt-14">

          <div className="bg-[#f8f5ef] border border-[#ead9c4] rounded-2xl p-6 md:p-8">

            <p className="text-center text-sm font-semibold uppercase tracking-wider text-[#8b5e34] mb-6">
              Our Demonstration Process Flow
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-0">

              <div className="bg-white px-5 py-3 rounded-lg shadow-sm font-semibold text-[#5c3b20]">
                Raw Cashew
              </div>

              <span className="text-[#8b5e34] text-xl rotate-90 md:rotate-0">
                →
              </span>

              <div className="bg-white px-5 py-3 rounded-lg shadow-sm font-semibold text-[#5c3b20]">
                Processing
              </div>

              <span className="text-[#8b5e34] text-xl rotate-90 md:rotate-0">
                →
              </span>

              <div className="bg-white px-5 py-3 rounded-lg shadow-sm font-semibold text-[#5c3b20]">
                Grading
              </div>

              <span className="text-[#8b5e34] text-xl rotate-90 md:rotate-0">
                →
              </span>

              <div className="bg-white px-5 py-3 rounded-lg shadow-sm font-semibold text-[#5c3b20]">
                Quality Check
              </div>

              <span className="text-[#8b5e34] text-xl rotate-90 md:rotate-0">
                →
              </span>

              <div className="bg-[#6b4423] text-white px-5 py-3 rounded-lg shadow-sm font-semibold">
                Bulk Supply
              </div>

            </div>

          </div>

        </div>

        {/* Demo Notice */}
        <div className="mt-6 text-center">

          <p className="text-sm text-gray-500">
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