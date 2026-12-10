import Arrow from './Arrow';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import furniture from '../assets/projects/misc/po4.webp';
import glassWalls from '../assets/projects/clariant/privateofficesview.webp';
import reconfiguration from '../assets/projects/misc/ws3.webp';
import conferenceFurniture from '../assets/projects/misc/conference2.webp';

const services = [
    { image: furniture, title: 'Furniture installation', detail: 'Workstations, conference rooms and private offices', to: '/services/furniture-installation' },
    { image: glassWalls, title: 'Architectural glass & walls', detail: 'Modular walls and glass fronts', to: '/services/architectural-glass' },
    { image: reconfiguration, title: 'Office relocation & reconfiguration', detail: 'Moving, layout changes and reinstallation', to: '/services/office-relocation' },
    { image: conferenceFurniture, title: 'Product receiving & shipping', detail: 'Receiving, inspection, storage and delivery', to: '/services' },
];

export default function ServicesSection() {
    return (
        <section id="installation-services" aria-labelledby="installation-services-title" className="scroll-mt-16 border-y border-brand-950/10 bg-[#f4eff5] px-5 py-10 sm:px-6 md:px-12 md:py-20">
            <div className="mx-auto max-w-7xl">
                <div className="mb-7 flex flex-wrap items-end justify-between gap-4 md:mb-9">
                    <h2 id="installation-services-title" className="mb-0 text-4xl font-medium tracking-tight text-brand-950 md:text-5xl">Installation <span className="font-serif font-normal italic text-[#543865]">Services</span></h2>
                    <Link to="/services" className="installation-link no-underline-hover border-b border-[#94769e] pb-1 text-sm font-semibold text-brand-900 hover:border-brand-900">
                        All services <span aria-hidden="true"><Arrow direction="up-right" /></span>
                    </Link>
                </div>
                <div className="grid gap-x-10 lg:grid-cols-2">
                    {services.map(({ image, title, detail, to }, index) => (
                        <Link key={title} to={to} className="no-underline-hover group grid grid-cols-[4.75rem_minmax(0,1fr)_auto] items-center gap-3 border-t border-[#cfc0d3] py-4 hover:border-[#8b7292] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-800 motion-reduce:transition-none sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:gap-5 sm:py-5">
                            <Reveal delay={index % 2 * 90} className="installation-print relative block p-1 motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!transition-none group-focus-visible:!translate-y-0 group-focus-visible:!opacity-100">
                                <div className="aspect-square overflow-hidden bg-brand-50 sm:aspect-[4/3]">
                                    <img src={image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105" />
                                </div>
                            </Reveal>
                            <div>
                                <h3 className="mb-1 text-lg font-medium leading-tight tracking-tight text-brand-950 sm:text-2xl">{title}</h3>
                                <p className="mb-0 text-sm font-normal leading-snug text-neutral-600">{detail}</p>
                            </div>
                            <span aria-hidden="true" className="grid size-8 place-items-center rounded-full border border-[#c2abc9] text-base text-brand-900 group-hover:bg-brand-900 group-hover:text-white group-focus-visible:bg-brand-900 group-focus-visible:text-white motion-safe:transition-all motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5 sm:size-10"><Arrow direction="up-right" /></span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
