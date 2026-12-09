import logo from "../assets/whiteLogoCropped.webp";
import { Link } from "react-router-dom";
import { FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="w-full bg-brand-950 px-5 pb-5 pt-9 text-white sm:px-8 md:px-12 md:pt-14">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-[1.5fr_0.75fr_1fr_1.25fr] md:gap-x-5 lg:gap-x-10">

                {/* Logo + Description */}
                <div className="col-span-2 border-b border-white/15 pb-5 md:col-span-1 md:border-0 md:pb-0">
                    <Link to="/" className="no-underline-hover mb-3 block w-20 md:w-24">
                        <img
                            src={logo}
                            alt="Ciskos home"
                            className="w-full h-auto object-contain"
                        />
                    </Link>

                    {/* Description – neat narrow column */}
                    <p className="text-sm text-white/70 leading-relaxed max-w-xs">
                        Professional office furniture installation, relocation,
                        architectural glass systems, and project support
                        throughout the Tri-State Area and beyond.
                    </p>

                    {/* Social Icons */}
                    <div className="flex items-center gap-2">
                        <a
                            aria-label="Ciskos on Instagram"
                            href="https://www.instagram.com/ciskostotalinstall/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="no-underline-hover size-11 rounded-full border border-white/20 flex items-center justify-center
                                       transition-all hover:bg-white hover:text-brand-500"
                        >
                            <FaInstagram className="text-lg" />
                        </a>

                        <a
                            aria-label="Ciskos on LinkedIn"
                            href="https://www.linkedin.com/company/ciskos-total-install"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="no-underline-hover size-11 rounded-full border border-white/20 flex items-center justify-center
                                       transition-all hover:bg-white hover:text-brand-500"
                        >
                            <FaLinkedin className="text-lg" />
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="min-w-0">
                    <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-100">Quick Links</h3>
                    <ul className="space-y-2 text-sm text-white/75">
                        <li><Link to="/" className="hover:text-white">Home</Link></li>
                        <li><Link to="/services" className="hover:text-white">Services</Link></li>
                        <li><Link to="/projects" className="hover:text-white">Projects</Link></li>
                        <li><Link to="/about" className="hover:text-white">About</Link></li>
                        <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
                    </ul>
                </div>

                {/* Areas We Serve */}
                <div className="min-w-0">
                    <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-100">Areas We Serve</h3>
                    <ul className="space-y-2 text-sm text-white/75">
                        <li>New Jersey</li>
                        <li>New York</li>
                        <li>Pennsylvania</li>
                        <li>Maryland</li>
                        <li>Nationwide (On Request)</li>
                    </ul>
                </div>

                {/* Contact */}
                <div className="col-span-2 min-w-0 border-t border-white/15 pt-5 md:col-span-1 md:border-0 md:pt-0">
                    <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-100">Get In Touch</h3>
                    <ul className="space-y-2 text-sm text-white/75">
                        <li>
                            <a href="mailto:admin@ciskos.com" className="break-words hover:text-white">
                                admin@ciskos.com
                            </a>
                        </li>
                        <li>
                            <a href="tel:9088347418" className="hover:text-white">
                                (908) 834-7418
                            </a>
                        </li>
                        <li>Warehouse: Elizabeth, NJ</li>
                    </ul>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="mx-auto mt-7 max-w-7xl border-t border-white/15 pt-4 text-xs text-white/65 md:mt-10">
                © {new Date().getFullYear()} Ciskos Office Furniture Installation. All rights reserved.
            </div>
        </footer>
    );
}