const FACTORY_LAT = 24.057056;
const FACTORY_LNG = 72.433694;

const PHONE_NUMBER = "919737167254";

const MAP_LINK = `https://www.google.com/maps?q=${FACTORY_LAT},${FACTORY_LNG}`;

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-linen border-t border-almond/70 py-20 md:py-24 px-5 sm:px-6 lg:px-8"
    >
      {/* Subtle decorative backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-subtle-dots opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-gold/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-sand/40 blur-3xl"
      />

      <div className="relative z-10 max-w-6xl mx-auto">

        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-gold"></span>
            <p className="text-bronze text-xs font-semibold uppercase tracking-[0.22em]">
              Helly Food Products
            </p>
            <span className="h-px w-8 bg-gold"></span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-espresso tracking-tight">
            Contact Us
          </h2>

          <p className="mt-4 text-base sm:text-lg text-stone-warm leading-relaxed">
            Get in touch with Helly Food Products for bulk cashew enquiries.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">

          {/* Contact Information — Dark Luxury Espresso Panel */}
          <div className="relative lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br from-espresso-deep via-espresso to-walnut shadow-warm-lg ring-1 ring-gold/30 p-7 sm:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gold/18 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-bronze/25 blur-3xl"
            />

            <div className="relative z-10">
              <div className="mb-7 pb-5 border-b border-gold/25">
                <span className="block h-[2px] w-10 bg-gradient-to-r from-gold to-gold-light rounded-full mb-4"></span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ivory">
                  Helly Food Products
                </h3>
              </div>

              <div className="space-y-4">

                {/* Factory Location with Custom Compass-Pin Badge */}
                <div className="group flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4 transition duration-300 hover:border-gold/40 hover:bg-white/[0.08]">
                  <div className="relative mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-2xl bg-gold/25 blur-md opacity-70 transition duration-300 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -inset-1 rounded-2xl border border-gold/30 animate-pulse"
                    />
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-light via-gold to-bronze text-espresso shadow-md ring-1 ring-white/30 transition duration-300 group-hover:scale-105">
                      {/* Custom geometric compass & location mark */}
                      <svg
                        className="h-6 w-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="9"
                          stroke="currentColor"
                          strokeWidth="1.9"
                        />
                        <path
                          d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                        <path
                          d="M15.8 8.2 13.7 13.7 8.2 15.8l2.1-5.5 5.5-2.1Z"
                          fill="currentColor"
                        />
                        <circle cx="12" cy="12" r="1.2" fill="#e7cfa8" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gold-light text-xs uppercase tracking-[0.18em]">
                      Factory Location
                    </h4>
                    <p className="text-ivory mt-1.5 font-semibold text-[15px]">
                      Helly Food Products Factory
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-xs text-gold-light/85 mt-2 rounded-full border border-gold/25 bg-black/25 px-3 py-1 font-mono tracking-tight">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold"></span>
                      24.057056° N, 72.433694° E
                    </p>
                  </div>
                </div>

                {/* Phone Number */}
                <div className="group flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4 transition duration-300 hover:border-gold/40 hover:bg-white/[0.08]">
                  <div className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/[0.08] text-gold-light ring-1 ring-gold/30 transition duration-300 group-hover:scale-105 group-hover:bg-gold/20">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.57 1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gold-light text-xs uppercase tracking-[0.18em]">
                      Phone Number
                    </h4>
                    <a
                      href={`tel:+${PHONE_NUMBER}`}
                      className="inline-block mt-1.5 text-lg font-bold tracking-wide text-ivory hover:text-gold-light transition"
                    >
                      +91 9737167254
                    </a>
                  </div>
                </div>

                {/* Bulk Enquiries */}
                <div className="group flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4 transition duration-300 hover:border-gold/40 hover:bg-white/[0.08]">
                  <div className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/[0.08] text-gold-light ring-1 ring-gold/30 transition duration-300 group-hover:scale-105 group-hover:bg-gold/20">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                      <path d="m3.3 7 8.7 5 8.7-5" />
                      <path d="M12 22V12" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gold-light text-xs uppercase tracking-[0.18em]">
                      Bulk Enquiries
                    </h4>
                    <p className="text-gold-light/85 mt-1.5 text-sm leading-relaxed">
                      Contact us for cashew grades, availability and bulk supply.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row gap-3 mt-8 pt-6 border-t border-gold/25">

              <a
                href={`https://wa.me/${PHONE_NUMBER}?text=Hello%2C%20I%20am%20interested%20in%20your%20cashew%20products.%20Please%20share%20bulk%20supply%20details.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gold-light text-espresso text-sm font-bold px-5 py-3.5 shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-ivory"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12.04 2a9.9 9.9 0 0 0-8.49 15l-1.3 4.74 4.86-1.27A9.9 9.9 0 1 0 12.04 2Zm5.78 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11a16.7 16.7 0 0 1-1.64-.61c-2.89-1.25-4.78-4.18-4.92-4.37-.14-.2-1.17-1.56-1.17-2.98s.74-2.11 1-2.4c.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48l-.43.51c-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.02 1.28 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37Z" />
                </svg>
                WhatsApp Us
              </a>

              <a
                href={MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-gold/45 bg-white/[0.06] text-gold-light text-sm font-semibold px-5 py-3.5 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-gold-light hover:bg-white/[0.12] hover:text-ivory"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="3 11 22 2 13 21 11 13 3 11" />
                </svg>
                Get Directions
              </a>

            </div>
          </div>

          {/* Google Map Showcase */}
          <div className="group/map lg:col-span-7 flex flex-col bg-cream rounded-[2rem] border border-almond shadow-warm-lg p-3 overflow-hidden min-h-[430px] transition duration-300 hover:border-gold/60">

            {/* Styled Map Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 mb-2 rounded-2xl bg-ivory border border-almond/80">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75"></span>
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold"></span>
                </span>
                <span className="font-display text-sm sm:text-base font-bold text-espresso">
                  Helly Food Products Factory
                </span>
              </div>

              <span className="rounded-full bg-linen px-3 py-1 text-[11px] font-mono font-medium text-walnut ring-1 ring-gold/25">
                24.057056° N, 72.433694° E
              </span>
            </div>

            {/* Map Frame */}
            <div className="relative flex-1 w-full overflow-hidden rounded-[1.35rem] ring-1 ring-espresso/12 bg-linen min-h-[340px]">
              <iframe
                title="Helly Food Products Factory Location"
                src={`https://maps.google.com/maps?q=${24.057056},${72.433694}&z=16&output=embed`}
                width="100%"
                height="100%"
                className="w-full h-full min-h-[340px] border-0 filter contrast-[1.03] saturate-[0.86] transition duration-500 group-hover/map:saturate-100"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Custom Floating Branded Compass-Pin Button */}
              <a
                href={MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get Directions"
                className="group/pin absolute bottom-4 right-4 z-10 inline-flex items-center gap-2.5 rounded-full bg-espresso/95 px-4 py-2.5 text-xs font-bold tracking-wide text-gold-light shadow-warm-lg ring-1 ring-gold/45 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:bg-walnut hover:text-ivory"
              >
                <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-gold-light to-gold text-espresso">
                  <svg
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover/pin:rotate-45"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M16.5 7.5 14 14 7.5 16.5 10 10l6.5-2.5Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span>Get Directions</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
