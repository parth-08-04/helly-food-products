
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Base path matches the Vite GitHub Pages configuration
  const dashboardUrl = `${import.meta.env.BASE_URL}#/owner`;
  return (
    <nav className="sticky top-0 z-50 border-b border-almond/80 bg-ivory/85 backdrop-blur-xl supports-[backdrop-filter]:bg-ivory/75 transition-all">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex h-[74px] items-center justify-between gap-4">
          {/* Business Name */}
          <a
            href={`${import.meta.env.BASE_URL}#home`}
            onClick={closeMenu}
            className="group flex items-center gap-3 text-xl md:text-[1.45rem] font-bold tracking-tight text-espresso"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-walnut to-espresso text-gold-light shadow-sm ring-1 ring-gold/30 transition duration-300 group-hover:scale-105">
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
            <span className="font-display">Helly Food Products</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <a
              href={`${import.meta.env.BASE_URL}#home`}
              className="relative py-1 text-sm font-medium text-cocoa/80 transition hover:text-walnut after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              Home
            </a>

            <a
              href={`${import.meta.env.BASE_URL}#grades`}
              className="relative py-1 text-sm font-medium text-cocoa/80 transition hover:text-walnut after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              Cashew Grades
            </a>

            <a
              href={`${import.meta.env.BASE_URL}#processing`}
              className="relative py-1 text-sm font-medium text-cocoa/80 transition hover:text-walnut after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              Processing
            </a>

            <a
              href={`${import.meta.env.BASE_URL}#about`}
              className="relative py-1 text-sm font-medium text-cocoa/80 transition hover:text-walnut after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              About Us
            </a>

            <a
              href={`${import.meta.env.BASE_URL}#contact`}
              className="relative py-1 text-sm font-medium text-cocoa/80 transition hover:text-walnut after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              Contact
            </a>

            {/* Staff Login */}
            <a
              href={dashboardUrl}
              className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-ivory shadow-sm ring-1 ring-gold/25 transition duration-300 hover:-translate-y-0.5 hover:bg-walnut hover:shadow-md"
            >
              <svg
                className="h-4 w-4 text-gold-light"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              Staff Login
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-almond bg-cream text-xl text-espresso shadow-xs transition hover:bg-linen focus:outline-none focus:ring-2 focus:ring-gold/50"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden pb-5 pt-3 border-t border-almond/80 animate-soft-rise">
            <div className="flex flex-col gap-1 rounded-2xl border border-almond bg-cream p-2 shadow-warm">
              <a
                href={`${import.meta.env.BASE_URL}#home`}
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl text-sm font-medium text-cocoa hover:bg-linen hover:text-walnut transition"
              >
                Home
              </a>

              <a
                href={`${import.meta.env.BASE_URL}#grades`}
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl text-sm font-medium text-cocoa hover:bg-linen hover:text-walnut transition"
              >
                Cashew Grades
              </a>

              <a
                href={`${import.meta.env.BASE_URL}#processing`}
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl text-sm font-medium text-cocoa hover:bg-linen hover:text-walnut transition"
              >
                Processing
              </a>

              <a
                href={`${import.meta.env.BASE_URL}#about`}
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl text-sm font-medium text-cocoa hover:bg-linen hover:text-walnut transition"
              >
                About Us
              </a>

              <a
                href={`${import.meta.env.BASE_URL}#contact`}
                onClick={closeMenu}
                className="px-4 py-3 rounded-xl text-sm font-medium text-cocoa hover:bg-linen hover:text-walnut transition"
              >
                Contact
              </a>

              <a
                href={dashboardUrl}
                onClick={closeMenu}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-espresso px-4 py-3 text-center text-sm font-semibold text-ivory shadow-sm hover:bg-walnut transition"
              >
                Staff Login
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
