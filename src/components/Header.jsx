import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import logo from "../assets/whiteLogoCropped.webp";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/shop", label: "Shop" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const goHome = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-brand-900/80 backdrop-blur-md"
          : "bg-transparent"
      } ${menuOpen ? "max-md:bg-brand-950" : ""}`}
    >
      <div className="relative flex w-full items-center justify-between px-4 py-2 md:justify-center md:px-12 md:py-4">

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

        <Link
          to="/"
          aria-label="Ciskos home"
          onClick={goHome}
          className="no-underline-hover grid h-11 min-w-11 place-items-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:hidden"
        >
          <img src={logo} alt="" className="h-10 w-10 object-contain drop-shadow-md" />
        </Link>

        <button
          ref={menuButton}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="grid h-11 w-11 place-items-center rounded-md border border-white/50 bg-brand-950/65 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:hidden"
        >
          <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
            <path d={menuOpen ? "M6 6l12 12M18 6L6 18" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`${menuOpen ? "grid" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-3.75rem)] overflow-y-auto border-t border-white/15 bg-brand-950 px-4 pb-3 shadow-xl md:hidden`}
        >
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className="no-underline-hover flex min-h-12 items-center border-b border-white/15 px-2 text-base font-medium text-white last:border-b-0 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white aria-[current=page]:text-brand-100"
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
      {pathname === "/" && (
        <div aria-hidden="true" className="home-scroll-progress pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-[#dcc3ef]">
          <span className="absolute inset-y-[-1px] right-0 w-1 bg-white" />
        </div>
      )}
    </header>
  );
}
