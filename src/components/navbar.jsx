import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-4">

        {/* Top Navbar */}
        <div className="flex items-center justify-between">

          {/* Business Name */}
          <a
            href="#home"
            onClick={closeMenu}
            className="text-xl md:text-2xl font-bold text-[#5c3b20]"
          >
            Helly Food Products
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">

            <a
              href="#home"
              className="text-gray-700 font-medium hover:text-[#6b4423] transition"
            >
              Home
            </a>

            <a
              href="#grades"
              className="text-gray-700 font-medium hover:text-[#6b4423] transition"
            >
              Cashew Grades
            </a>

            <a
              href="#processing"
              className="text-gray-700 font-medium hover:text-[#6b4423] transition"
            >
              Processing
            </a>

            <a
              href="#about"
              className="text-gray-700 font-medium hover:text-[#6b4423] transition"
            >
              About Us
            </a>

            <a
              href="#contact"
              className="text-gray-700 font-medium hover:text-[#6b4423] transition"
            >
              Contact
            </a>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl text-[#5c3b20] focus:outline-none"
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-gray-200">

            <div className="flex flex-col gap-1">

              <a
                href="#home"
                onClick={closeMenu}
                className="px-4 py-3 rounded-lg text-gray-700 font-medium hover:bg-[#f8f5ef] hover:text-[#6b4423] transition"
              >
                Home
              </a>

              <a
                href="#grades"
                onClick={closeMenu}
                className="px-4 py-3 rounded-lg text-gray-700 font-medium hover:bg-[#f8f5ef] hover:text-[#6b4423] transition"
              >
                Cashew Grades
              </a>

              <a
                href="#processing"
                onClick={closeMenu}
                className="px-4 py-3 rounded-lg text-gray-700 font-medium hover:bg-[#f8f5ef] hover:text-[#6b4423] transition"
              >
                Processing
              </a>

              <a
                href="#about"
                onClick={closeMenu}
                className="px-4 py-3 rounded-lg text-gray-700 font-medium hover:bg-[#f8f5ef] hover:text-[#6b4423] transition"
              >
                About Us
              </a>

              <a
                href="#contact"
                onClick={closeMenu}
                className="px-4 py-3 rounded-lg text-gray-700 font-medium hover:bg-[#f8f5ef] hover:text-[#6b4423] transition"
              >
                Contact
              </a>

            </div>

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;