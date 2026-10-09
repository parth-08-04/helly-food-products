function Contact() {
  return (
    <section
      id="contact"
      className="bg-white px-6 md:px-8 py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">

          <p className="text-[#8b5e34] font-semibold uppercase tracking-[0.2em] mb-3">
            Contact Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#3f2a18] mb-4">
            Let's Discuss Your Requirement
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Looking for cashews in bulk? Contact us to discuss
            available grades, quantity and current wholesale pricing.
          </p>

        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* WhatsApp */}
          <div className="bg-[#f8f5ef] p-8 rounded-2xl text-center hover:shadow-lg transition">

            <div className="w-16 h-16 mx-auto flex items-center justify-center bg-[#ead9c4] rounded-full text-3xl mb-5">
              💬
            </div>

            <h3 className="text-xl font-bold text-[#5c3b20] mb-2">
              WhatsApp
            </h3>

            <p className="text-gray-600 mb-6">
              Send us your bulk requirement directly.
            </p>

            <a
              href="https://wa.me/919737167254"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#6b4423] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#4f321a] transition"
            >
              WhatsApp Us
            </a>

          </div>

          {/* Phone */}
          <div className="bg-[#f8f5ef] p-8 rounded-2xl text-center hover:shadow-lg transition">

            <div className="w-16 h-16 mx-auto flex items-center justify-center bg-[#ead9c4] rounded-full text-3xl mb-5">
              📞
            </div>

            <h3 className="text-xl font-bold text-[#5c3b20] mb-2">
              Call Us
            </h3>

            <p className="text-gray-600 mb-6">
              Speak with us about your bulk order requirements.
            </p>

            <a
              href="tel:+919737167254"
              className="inline-block bg-[#6b4423] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#4f321a] transition"
            >
              Call Now
            </a>

          </div>

          {/* Location */}
          <div className="bg-[#f8f5ef] p-8 rounded-2xl text-center hover:shadow-lg transition">

            <div className="w-16 h-16 mx-auto flex items-center justify-center bg-[#ead9c4] rounded-full text-3xl mb-5">
              📍
            </div>

            <h3 className="text-xl font-bold text-[#5c3b20] mb-2">
              Our Location
            </h3>

            <p className="text-gray-600 mb-6">
              Visit our processing facility and discuss your requirements.
            </p>

            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#6b4423] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#4f321a] transition"
            >
              View Location
            </a>

          </div>

        </div>

        {/* Enquiry Note */}
        <div className="mt-10 bg-[#f8f5ef] border border-[#ead9c4] rounded-2xl p-6 text-center">

          <p className="text-gray-600 leading-relaxed">
            <span className="font-semibold text-[#5c3b20]">
              Bulk buyer?
            </span>{" "}
            Please mention your required grade, approximate quantity
            and preferred packaging when contacting us.
          </p>

        </div>

        {/* Demo Notice */}
        <div className="mt-6 text-center">

          <p className="text-sm text-gray-500">
            Contact details and location shown here are temporary
            and will be replaced with the actual business information.
          </p>

        </div>

      </div>
    </section>
  );
}

export default Contact;