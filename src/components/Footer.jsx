function Footer() {
  return (
    <footer className="bg-[#3f2a18] text-white">

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-14">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Business Info */}
          <div>
            <h2 className="text-2xl font-bold mb-4">
             Helly Food Products
            </h2>

            <p className="text-[#ead9c4] leading-relaxed max-w-sm">
              Quality cashew processing and bulk supply for
              wholesalers, dealers and bulk buyers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">

              <a
                href="#home"
                className="text-[#ead9c4] hover:text-white transition"
              >
                Home
              </a>

              <a
                href="#grades"
                className="text-[#ead9c4] hover:text-white transition"
              >
                Cashew Grades
              </a>

              <a
                href="#processing"
                className="text-[#ead9c4] hover:text-white transition"
              >
                Processing
              </a>

              <a
                href="#about"
                className="text-[#ead9c4] hover:text-white transition"
              >
                About Us
              </a>

              <a
                href="#contact"
                className="text-[#ead9c4] hover:text-white transition"
              >
                Contact
              </a>

            </div>
          </div>

          {/* Business Enquiry */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              Bulk Enquiries
            </h3>

            <p className="text-[#ead9c4] leading-relaxed mb-4">
              For bulk quantities, specific grades and current
              wholesale pricing, contact our team directly.
            </p>

            <a
              href="#contact"
              className="inline-block border border-[#ead9c4] text-[#ead9c4] px-5 py-2.5 rounded-lg font-semibold hover:bg-white hover:text-[#5c3b20] transition"
            >
              Contact Us
            </a>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="border-t border-white/20 mt-12 pt-6 text-center">

          <p className="text-[#ead9c4] text-sm">
            © 2026 Helly Food Products . All rights reserved.
          </p>

          <p className="text-[#bfa98e] text-xs mt-2">
            Demo website — business details will be updated later.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;