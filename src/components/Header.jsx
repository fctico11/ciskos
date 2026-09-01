import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { HiBars3, HiXMark } from "react-icons/hi2";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/shop", label: "Shop" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth >= 768) {
        setScrolled(window.scrollY > 10);
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu automatically on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        scrolled && window.innerWidth >= 768
          ? "bg-brand-900/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="relative flex justify-center items-center px-6 md:px-12 py-4 w-full">

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-10 text-sm font-medium text-white">
          <Link to="/" className="desktop-link">Home</Link>
          <Link to="/services" className="desktop-link">Services</Link>
          <Link to="/projects" className="desktop-link">Projects</Link>
          <Link to="/about" className="desktop-link">About</Link>
          <Link to="/shop" className="desktop-link">Shop</Link>
        </nav>

        {/* Desktop Contact Button (NO underline) */}
        <Link
          to="/contact"
          className="no-underline-hover hidden md:inline-block absolute right-12 border border-white px-4 py-1 rounded-md text-white hover:bg-white hover:text-black transition"
        >
          Contact
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="md:hidden absolute right-4 top-1/2 -translate-y-1/2
                     text-white w-10 h-10 rounded-full
                     flex items-center justify-center
                     bg-black/30 backdrop-blur-md
                     border border-white/40
                     shadow-[0_2px_8px_rgba(0,0,0,0.35)]
                     transition-colors hover:bg-black/45"
        >
          {isOpen ? <HiXMark className="w-5 h-5" /> : <HiBars3 className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        className={`md:hidden fixed inset-0 -z-10 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile dropdown panel */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-brand-900/95 backdrop-blur-md rounded-b-2xl shadow-xl overflow-hidden transition-all duration-300 ease-out ${
          isOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-2">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;

            return (
              <Link
                key={link.to}
                to={link.to}
                className={`no-underline-hover after:hidden text-lg py-3 border-b border-white/10 last:border-b-0 text-left ${
                  isActive ? "text-white font-semibold" : "text-white/80"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <Link
            to="/contact"
            className="no-underline-hover self-start mt-4 mb-4 border border-white px-4 py-1.5 rounded-md text-white hover:bg-white hover:text-black transition"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
