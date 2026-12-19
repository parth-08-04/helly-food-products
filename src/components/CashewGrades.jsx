
const PHONE_NUMBER = "919737167254";

const grades = [
  {
    name: "W180",
    title: "King of Cashews",
    size: "Extra Large",
    description:
      "Premium large-sized whole cashew kernels with an attractive appearance and rich taste.",
    suitableFor:
      "Premium packaging, gifting and high-end markets.",
    image:
      "https://safadryfruitsandspices.com/wp-content/uploads/2026/02/w-180-cashew-nut.jpg",
  },
  {
    name: "W240",
    title: "Premium Cashew Kernels",
    size: "Large",
    description:
      "Large, whole cashew kernels suitable for premium retail and commercial applications.",
    suitableFor:
      "Retail packaging, sweets and premium food products.",
    image:
      "https://cpimg.tistatic.com/10998257/b/4/Cashew-W240..jpg",
  },
  {
    name: "W320",
    title: "Popular Cashew Kernels",
    size: "Medium",
    description:
      "A popular whole cashew grade offering versatility for food businesses and bulk buyers.",
    suitableFor:
      "Snacks, sweets, restaurants and food processing.",
    image:
      "https://images.unsplash.com/photo-1573555657105-47a0bb37c3ea?auto=format&fit=crop&w=1000&q=85",
  },
];

function getWhatsAppLink(grade) {
  const message = `Hello, I am interested in ${grade} cashew kernels. Please share the current price, availability and bulk supply details.`;

  return `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function CashewGrades() {
  return (
    <section
      id="grades"
      className="relative bg-cream border-t border-almond/70 py-20 md:py-24 px-5 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-gold"></span>
            <p className="text-bronze font-semibold tracking-[0.22em] uppercase text-xs">
              Our Products
            </p>
            <span className="h-px w-8 bg-gold"></span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-espresso tracking-tight">
            Our Cashew Grades
          </h2>

          <p className="text-stone-warm mt-5 text-base sm:text-lg leading-relaxed">
            Explore our range of premium cashew kernels.
            We provide bulk supply options for dealers,
            wholesalers and food businesses.
          </p>
        </div>

        {/* Grade Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {grades.map((grade) => (
            <div
              key={grade.name}
              className="group flex flex-col bg-ivory rounded-[1.75rem] border border-almond/90 overflow-hidden shadow-warm transition duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-warm-lg"
            >

              {/* Product Image */}
              <div className="relative h-64 overflow-hidden bg-linen">
                <img
                  src={grade.image}
                  alt={`${grade.name} cashew kernels`}
                  className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-108"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/45 via-transparent to-transparent"
                />

                {/* Top Grade & Size Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-espresso/90 px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-gold-light shadow-md backdrop-blur-sm ring-1 ring-gold/30">
                    {grade.name}
                  </span>

                  <span className="rounded-full bg-cream/92 px-3.5 py-1.5 text-xs font-semibold text-walnut shadow-sm backdrop-blur-sm">
                    {grade.size}
                  </span>
                </div>
              </div>

              {/* Product Details */}
              <div className="flex flex-1 flex-col p-7">

                <h3 className="font-display text-2xl font-bold text-espresso mb-3">
                  {grade.title}
                </h3>

                <p className="text-stone-warm leading-relaxed text-[15px] mb-6">
                  {grade.description}
                </p>

                <div className="mt-auto">
                  <div className="rounded-xl border border-almond/80 bg-cream p-4 mb-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-bronze mb-1.5">
                      Suitable For
                    </p>

                    <p className="text-sm text-cocoa/85 leading-relaxed">
                      {grade.suitableFor}
                    </p>
                  </div>

                  <a
                    href={getWhatsAppLink(grade.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn flex items-center justify-center gap-2 rounded-full bg-espresso text-ivory text-sm font-semibold py-3.5 px-5 shadow-sm ring-1 ring-gold/20 transition duration-300 hover:bg-walnut hover:shadow-md"
                  >
                    <span>Enquire for {grade.name}</span>
                    <svg
                      className="h-4 w-4 text-gold-light transition-transform duration-300 group-hover/btn:translate-x-1"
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

              </div>
            </div>
          ))}

        </div>

        {/* Bulk Supply Information */}
        <div className="relative mt-16 overflow-hidden rounded-[2rem] bg-gradient-to-br from-espresso via-cocoa to-walnut px-7 py-10 md:px-14 md:py-12 text-center shadow-warm-lg ring-1 ring-gold/25">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 h-60 w-60 rounded-full bg-gold/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-60 w-60 rounded-full bg-bronze/25 blur-3xl"
          />

          <div className="relative z-10">
            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-ivory mb-4">
              Looking for Bulk Cashew Supply?
            </h3>

            <p className="text-gold-light/90 max-w-2xl mx-auto leading-relaxed mb-8">
              Contact Helly Food Products for current prices,
              grade availability and wholesale supply requirements.
            </p>

            <a
              href={`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
                "Hello, I am interested in bulk cashew supply from Helly Food Products. Please share your available grades and wholesale details."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-light text-espresso px-8 py-3.5 text-sm font-bold tracking-wide shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-ivory"
            >
              <span>Enquire for Bulk Orders</span>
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

        </div>

      </div>
    </section>
  );
}
