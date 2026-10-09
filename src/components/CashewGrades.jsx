function CashewGrades() {
  const grades = [
    {
      name: "W180",
      title: "Premium Large Kernels",
      description:
        "Large whole cashew kernels known for their premium appearance and suitable for high-quality food products and wholesale requirements.",
      size: "Large Whole Kernel",
      suitableFor: "Premium & gifting products",
      image:
        "https://images.unsplash.com/photo-1608797178974-15b35a64ede9?auto=format&fit=crop&w=900&q=85",
    },
    {
      name: "W240",
      title: "Premium Whole Kernels",
      description:
        "A popular whole-kernel grade offering a good balance of size, quality and value for dealers and bulk buyers.",
      size: "Medium-Large Whole Kernel",
      suitableFor: "Wholesale & food applications",
      image:
        "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=85",
    },
    {
      name: "W320",
      title: "Popular Whole Kernels",
      description:
        "A widely used whole cashew grade suitable for regular wholesale supply and a variety of food processing applications.",
      size: "Medium Whole Kernel",
      suitableFor: "Regular wholesale supply",
      image:
        "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=85",
    },
  ];

  const getWhatsAppLink = (gradeName) => {
    const message = `Hello, I am interested in ${gradeName} cashew kernels. Please share the current price, availability and bulk supply details.`;

    return `https://wa.me/919999999999?text=${encodeURIComponent(message)}`;
  };

  return (
    <section
      id="grades"
      className="bg-white px-6 md:px-8 py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">

          <p className="text-[#8b5e34] font-semibold uppercase tracking-[0.2em] mb-3">
            Product Catalogue
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#3f2a18] mb-4">
            Our Cashew Grades
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Explore our commonly supplied whole-kernel grades.
            Contact us for current availability, specifications,
            packaging options and wholesale pricing.
          </p>

        </div>

        {/* Product Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {grades.map((grade) => (
            <div
              key={grade.name}
              className="group bg-[#f8f5ef] rounded-2xl overflow-hidden border border-[#ead9c4] hover:shadow-xl transition duration-300"
            >

              {/* Product Image */}
              <div className="relative overflow-hidden">

                <img
                  src={grade.image}
                  alt={`${grade.name} cashew kernels`}
                  className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                />

                {/* Grade Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/95 backdrop-blur-sm text-[#5c3b20] px-4 py-2 rounded-full text-sm font-bold shadow-sm">
                    {grade.name}
                  </span>
                </div>

              </div>

              {/* Product Information */}
              <div className="p-7">

                <h3 className="text-2xl font-bold text-[#5c3b20] mb-2">
                  {grade.title}
                </h3>

                {/* Size */}
                <div className="flex items-center gap-2 mb-4">

                  <span className="w-2 h-2 rounded-full bg-[#8b5e34]"></span>

                  <span className="text-sm font-medium text-gray-600">
                    {grade.size}
                  </span>

                </div>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed mb-5">
                  {grade.description}
                </p>

                {/* Suitable For */}
                <div className="bg-white rounded-xl p-4 mb-5 border border-[#ead9c4]">

                  <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                    Suitable For
                  </p>

                  <p className="font-semibold text-[#5c3b20]">
                    {grade.suitableFor}
                  </p>

                </div>

                {/* Price */}
                <div className="border-t border-[#ead9c4] pt-5 mb-5">

                  <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                    Wholesale Price
                  </p>

                  <p className="text-lg font-bold text-[#6b4423]">
                    Contact for Current Price
                  </p>

                </div>

                {/* WhatsApp Enquiry */}
                <a
                  href={getWhatsAppLink(grade.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-[#6b4423] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#4f321a] transition"
                >
                  Enquire About {grade.name}
                </a>

              </div>

            </div>
          ))}

        </div>

        {/* Bulk Buyer Note */}
        <div className="mt-12 bg-[#f8f5ef] border border-[#ead9c4] rounded-2xl p-6 md:p-8">

          <div className="text-center max-w-3xl mx-auto">

            <p className="text-[#8b5e34] font-semibold uppercase tracking-wider text-sm mb-2">
              Bulk Requirements
            </p>

            <h3 className="text-2xl font-bold text-[#5c3b20] mb-3">
              Need a Specific Grade or Quantity?
            </h3>

            <p className="text-gray-600 leading-relaxed">
              Tell us your required grade, quantity and packaging
              preference. We can discuss availability and current
              wholesale pricing according to your requirement.
            </p>

          </div>

        </div>

        {/* Demo Notice */}
        <div className="mt-6 text-center">

          <p className="text-sm text-gray-500">
            Product grades, descriptions and specifications shown
            are for demonstration. Final catalogue details will be
            updated according to the actual products supplied by
            the business.
          </p>

        </div>

      </div>
    </section>
  );
}

export default CashewGrades;