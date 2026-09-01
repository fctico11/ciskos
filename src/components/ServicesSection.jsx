import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import service1 from '../assets/icons/furn.png';
import service2 from '../assets/icons/glassIcon.webp';
import service3 from '../assets/icons/relocation.webp';
import service4 from '../assets/icons/truck.webp';

export default function ServicesSection() {
    const services = [
        { img: service1, title: "Furniture Installation", desc: "Desks, seating, accessories, cubicles, conference rooms, lockers, file cabinets, and more." },
        { img: service2, title: "Architectural Glass/Walls", desc: "Premium glass fronts and wall systems including DIRTT, Falk, and others—creating modern, transparent workspaces." },
        { img: service3, title: "Office Relocation & Reconfiguration", desc: "Complete remodeling, relocation, storage, and final installation services." },
        { img: service4, title: "Product Receiving & Shipping", desc: "Secure warehouse receiving, inspection, storage, and delivery in Union County, NJ." }
    ];

    return (
        <section className="w-full bg-white py-14 px-6 md:px-16 text-black">
            <div className="max-w-7xl mx-auto">

                {/* Section Heading */}
                <Reveal className="mb-14 text-center">
                    <h2 className="text-black text-4xl md:text-5xl font-light tracking-tight">
                        Our Services
                    </h2>
                    <p className="text-gray-600 max-w-3xl mx-auto mt-4 text-sm md:text-base leading-relaxed">
                        Ciskos provides complete office furniture installation and workspace solutions for commercial
                        offices, corporate environments, and dealer-supported projects across the Tri-State Area. From
                        workstation installs and architectural glass systems to relocation services and product receiving,
                        our team delivers reliable, detail-driven work that keeps your project on schedule and aligned with
                        manufacturer standards.
                    </p>
                </Reveal>

                {/* Services Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    {services.map((service, i) => (
                        <Reveal
                            key={i}
                            delay={i * 100}
                            className="flex flex-col items-center text-center space-y-4
                                bg-gradient-to-b from-brand-900 to-brand-950 text-white
                                rounded-xl py-6 px-4
                                hover:scale-105 hover:shadow-[0_0_30px_rgba(94,58,255,0.4)]"
                        >
                            <img src={service.img} alt={service.title} className="w-16 h-16" />
                            <h3 className="text-base md:text-lg font-semibold">{service.title}</h3>
                            <p className="text-sm text-white/70">{service.desc}</p>
                        </Reveal>
                    ))}
                </div>

                <Reveal className="flex justify-center">
                    <Link
                        to="/services"
                        className="relative overflow-hidden px-8 py-3 rounded-full border border-black text-black font-light tracking-wide no-underline
                                transition-all duration-300 backdrop-blur-md bg-black/5 hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.2)]
                                before:absolute before:inset-0 before:bg-gradient-to-r before:from-black/10 before:to-transparent before:opacity-0
                                hover:before:opacity-100 before:transition-opacity before:duration-500"
                        style={{ textDecoration: 'none' }}>
                        View All Services
                    </Link>
                </Reveal>

            </div>
        </section>
    );
}
