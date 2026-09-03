import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/shop", label: "Shop" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-brand-900/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="relative flex justify-center items-center px-4 md:px-12 py-3 md:py-4 w-full">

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

        {/* Mobile Nav — same horizontal word treatment as desktop, just smaller */}
        <nav className="flex md:hidden flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 text-[13px] font-medium uppercase tracking-wide text-white w-full drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className="desktop-link whitespace-nowrap">
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="no-underline-hover whitespace-nowrap border border-white/80 backdrop-blur-md bg-white/10 px-3 py-1 rounded-full text-white shadow-sm transition-colors hover:bg-white hover:text-brand-900"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
