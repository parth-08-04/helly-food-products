function Footer() {
  return (
    <footer className="relative bg-espresso-deep text-ivory border-t border-gold/30">

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 pb-10">

        <div className="grid md:grid-cols-12 gap-10 md:gap-12">

          {/* Business Info */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-walnut to-espresso text-gold-light ring-1 ring-gold/40">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3c-4.4 0-7.5 3.6-7.5 8.1 0 3.5 2.1 6.7 5.2 8.1 1.4.6 3.1.2 4-1 .8-1 .5-2.6-.5-3.4-1-.8-1.4-2.1-.9-3.3.5-1.1 1.6-1.7 2.8-1.6 1.7.2 3.1-1.1 3.4-2.8.2-1.6-.6-3.1-2-3.7A10.7 10.7 0 0 0 12 3Z" />
                </svg>
              </span>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ivory">
               Helly Food Products
              </h2>
            </div>

            <p className="text-gold-light/80 leading-relaxed max-w-sm text-[15px]">
              Quality cashew processing and bulk supply for
              wholesalers, dealers and bulk buyers.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-gold mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm">

              <a
                href="#home"
                className="text-gold-light/80 hover:text-ivory hover:translate-x-1 transition duration-200 w-fit"
              >
                Home
              </a>

              <a
                href="#grades"
                className="text-gold-light/80 hover:text-ivory hover:translate-x-1 transition duration-200 w-fit"
              >
                Cashew Grades
              </a>

              <a
                href="#processing"
                className="text-gold-light/80 hover:text-ivory hover:translate-x-1 transition duration-200 w-fit"
              >
                Processing
              </a>

              <a
                href="#about"
                className="text-gold-light/80 hover:text-ivory hover:translate-x-1 transition duration-200 w-fit"
              >
                About Us
              </a>

              <a
                href="#contact"
                className="text-gold-light/80 hover:text-ivory hover:translate-x-1 transition duration-200 w-fit"
              >
                Contact
              </a>

            </div>
          </div>

          {/* Business Enquiry */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-gold mb-5">
              Bulk Enquiries
            </h3>

            <p className="text-gold-light/80 leading-relaxed text-[15px] mb-6">
              For bulk quantities, specific grades and current
              wholesale pricing, contact our team directly.
            </p>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-gold/50 text-gold-light px-6 py-2.5 text-sm font-semibold transition duration-300 hover:bg-gold-light hover:text-espresso"
            >
              <span>Contact Us</span>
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

        {/* Bottom Line */}
        <div className="border-t border-white/10 mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">

          <p className="text-gold-light/80 text-sm">
            © 2026 Helly Food Products . All rights reserved.
          </p>

          <p className="text-gold-light/55 text-xs">
            Demo website — business details will be updated later.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;