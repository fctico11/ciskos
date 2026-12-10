import Arrow from '../components/Arrow';
import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FaTruckMoving } from 'react-icons/fa';
import Cta from '../components/Cta';
import '../components/ProjectsPreview.css';
import Reveal from '../components/Reveal';
import glassOffices from '../assets/projects/clariant/privateofficesview.webp';
import coolshot from '../assets/projects/tma/coolshot.webp';

// --- Data ---

const specializedServices = [
  {
    title: 'Office Relocation',
    description:
      'Seamless transitions for your evolving business. We manage every detail of your move—packing, transport, and setup—so you can focus on what matters most.',
    to: '/services/office-relocation',
  },
  {
    title: 'Space Reconfiguration',
    description:
      'Adapt to the future of work. We modify existing layouts, adding partitions or reorienting spaces to meet changing safety and collaborative needs.',
  },
  {
    title: 'Restoration & Repair',
    description:
      'Extend the life of your investment. Our craftsmen expertly repair and touch up furniture, restoring functionality and aesthetics to near-original condition.',
  },
  {
    title: 'Deep Cleaning',
    description:
      'Revitalize your workspace. Our professional cleaning services ensure a sanitized, welcoming environment that reflects the high standards of your organization.',
  },
];

const logisticsServices = [
  {
    title: 'Product Receiving',
    description: 'Secure logistics. Our Union County facility offers meticulous inspection and climate-controlled storage.',
  },
  {
    title: 'Secure Storage',
    description: 'Flexible solutions. Our 60,000 sq ft facility provides secure storage for short-term projects and long-term assets.',
  },
  {
    title: 'White-Glove Shipping',
    description: 'Transport with care. Our specialized fleet ensures your furniture arrives safely and on time.',
  },
  {
    title: 'Disposal & Liquidation',
    description: 'Responsible lifecycle management. Environmentally conscious disposal and value recovery services.',
  },
];

export default function ServicesPage() {
  const routeRef = useRef(null);
  const { hash } = useLocation();

  useEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target) {
      const smooth = hash === '#core-services' && window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
      target.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant' });
    }
    else window.scrollTo(0, 0);
  }, [hash]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const route = routeRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.95) return;
      route.dataset.driving = 'true';
      observer.disconnect();
    }, { threshold: 0.95, rootMargin: '0px 0px -12% 0px' });
    observer.observe(route);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Helmet>
        <title>Services | Ciskos</title>
        <meta
          name="description"
          content="Experience the Ciskos standard. Comprehensive office solutions including installation, logistics, and architectural glass, delivered with precision."
        />
      </Helmet>

      <div className="min-h-screen bg-white text-black overflow-x-hidden">
        <section className="relative isolate flex min-h-[25rem] items-end bg-[#2b2133] px-5 pb-10 pt-28 md:min-h-[max(35rem,min(84svh,52rem))] md:items-center md:px-12 md:pb-28">
          <img src={coolshot} alt="Conference room at Ted Moudis Associates" fetchPriority="high" width="1536" height="1024" className="absolute inset-0 -z-20 h-full w-full object-cover md:object-[center_62%]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(24,15,31,0.76),transparent_82%),linear-gradient(180deg,rgba(24,15,31,0.56),transparent_24%,transparent_45%,rgba(24,15,31,0.74))]" />
          <div className="mx-auto w-full max-w-5xl text-left">
            <h1 className="mb-4 text-5xl font-medium leading-none tracking-tight md:text-[clamp(4rem,6vw,6.5rem)]">Installation <span className="font-serif font-normal italic text-brand-100">Services</span></h1>
            <p className="mb-0 max-w-lg text-base text-white md:text-xl">
              Commercial furniture and architectural wall installation, office relocation, and logistics.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link to="#core-services" className="no-underline-hover inline-flex min-h-11 items-center gap-3 border-b border-white/60 text-sm font-semibold text-white hover:border-white">Explore services <span aria-hidden="true"><Arrow direction="down" /></span></Link>
              <Link to="/contact" className="no-underline-hover inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white hover:underline">Request a quote <span aria-hidden="true"><Arrow direction="up-right" /></span></Link>
            </div>
          </div>
        </section>

        {/* --- Section 1: Core Services (Custom Layout) --- */}
        <section id="core-services" className="w-full scroll-mt-16 bg-[#fbfaf7] px-5 py-11 md:px-12 md:py-20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row gap-8 md:gap-16">

              {/* Left Column: Image (Desktop) / Bottom (Mobile) */}
              {/* On mobile, this comes LAST (order-3). On desktop, it's FIRST (default/order-1) */}
              <div className="w-full md:w-1/2 order-3 md:order-1">
                {/* Removed FadeInSection to ensure visibility */}
                <div className="installation-print relative p-2 md:sticky md:top-24">
                  <div className="relative aspect-[4/3] overflow-hidden bg-brand-50 md:aspect-[4/5]">
                    <img
                      src={glassOffices}
                      alt="Glass-front private offices at Clariant"
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                </div>
              </div>

              {/* Right Column: Text Blocks */}
              <div className="w-full md:w-1/2 flex flex-col gap-8 md:gap-12 order-1 md:order-2">

                {/* Block 1: Furniture Installation */}
                <Reveal className="motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!transition-none">
                  <div className="space-y-4 border-t border-[#cfc0d3] pt-5">
                    <h2 className="text-3xl md:text-5xl font-medium text-brand-950 tracking-tight">
                      Furniture Installation
                    </h2>
                    <p className="text-base text-gray-700 leading-relaxed">
                      Precision installation for all workspace elements. From ancillary furniture and workstations to complex panel systems and lockers, we ensure every piece is placed to perfection. Our team is trained to handle products from all major manufacturers with care and efficiency.
                    </p>
                    <Link
                      to="/services/furniture-installation"
                      className="no-underline-hover after:hidden text-brand-500 font-medium hover:text-brand-600 transition-colors flex items-center gap-2 group"
                    >
                      Learn More <span className="group-hover:translate-x-1 transition-transform"><Arrow direction="right" /></span>
                    </Link>
                  </div>
                </Reveal>

                {/* Block 2: Architectural Glass &amp; Walls */}
                <Reveal delay={200} className="motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!transition-none">
                  <div className="space-y-4 border-t border-[#cfc0d3] pt-5">
                    <h2 className="text-3xl md:text-5xl font-medium text-brand-950 tracking-tight">
                      Architectural Glass &amp; Walls
                    </h2>
                    <p className="text-base text-gray-700 leading-relaxed">
                      Transform your workspace with premium glass fronts and wall systems. We specialize in installing sophisticated architectural glass solutions including DIRTT, Falk, and Tecno systems—creating modern, transparent environments that enhance collaboration while maintaining acoustic privacy.
                    </p>
                    <Link
                      to="/services/architectural-glass"
                      className="no-underline-hover after:hidden text-brand-500 font-medium hover:text-brand-600 transition-colors flex items-center gap-2 group"
                    >
                      Learn More <span className="group-hover:translate-x-1 transition-transform"><Arrow direction="right" /></span>
                    </Link>
                  </div>
                </Reveal>

              </div>
            </div>
          </div>
        </section>

        {/* --- Section 2: Specialized Solutions (Grid) --- */}
        <section className="w-full bg-[#f4eff5] px-5 py-11 md:px-12 md:py-20">
          <div className="max-w-7xl mx-auto">
            <Reveal className="motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!transition-none">
              <div className="mb-7 md:mb-10">
                <h2 className="text-3xl md:text-4xl text-black font-light mb-4">Specialized Solutions</h2>
                <p className="text-gray-500 max-w-2xl mx-auto">Tailored services to meet the unique demands of your facility.</p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px border border-[#d8cbdc] bg-[#d8cbdc]">
              {specializedServices.map((service, idx) => {
                const cardClassName = `group flex h-full flex-col bg-[#fbfaf7] p-5 md:p-8 ${service.to ? 'no-underline-hover hover:bg-white focus-visible:outline focus-visible:outline-brand-800' : ''}`;
                const cardContent = (
                  <>
                    <h3 className="text-2xl font-semibold mb-4 text-black group-hover:text-brand-500 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed flex-grow">
                      {service.description}
                    </p>
                    {service.to && (
                      <span className="text-brand-500 font-medium mt-4 flex items-center gap-2 group">
                        Learn More <span className="group-hover:translate-x-1 transition-transform"><Arrow direction="right" /></span>
                      </span>
                    )}
                  </>
                );

                return (
                  <Reveal key={service.title} delay={idx * 100} className="motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!transition-none">
                    {service.to ? (
                      <Link to={service.to} className={cardClassName}>
                        {cardContent}
                      </Link>
                    ) : (
                      <div className={cardClassName}>{cardContent}</div>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- Section 3: Logistics & Support (Dark) --- */}
        <section id="logistics" className="relative w-full scroll-mt-16 overflow-hidden bg-[#2b2133] px-5 py-11 text-white md:px-12 md:py-20">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

          <div className="max-w-7xl mx-auto relative z-10">
            <Reveal className="motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!transition-none">
              <div className="flex flex-col md:flex-row justify-between items-end mb-7 gap-6 md:mb-10 text-center md:text-left">
                <div className="w-full md:w-auto">
                  <h2 className="text-3xl md:text-5xl font-light mb-2">Logistics & Support</h2>
                  <p className="text-white/60 text-lg">The backbone of a successful project.</p>
                </div>
                <div className="h-[1px] flex-grow bg-white/10 ml-8 hidden md:block mb-4" />
              </div>
            </Reveal>

            <div ref={routeRef} aria-hidden="true" className="logistics-route relative mb-7 h-14 text-brand-100 md:mb-9">
              <div className="absolute inset-x-0 bottom-2 border-b border-dashed border-brand-100/40" />
              <div className="absolute inset-x-1 bottom-1 flex justify-between">
                <span className="size-2 rounded-full bg-[#c8a5dc]" />
                <span className="size-2 rounded-full bg-[#c8a5dc]" />
              </div>
              <FaTruckMoving className="logistics-truck absolute bottom-2 size-9 md:size-11" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {logisticsServices.map((service, idx) => (
                <Reveal key={idx} delay={idx * 100} className="motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!transition-none">
                  <div className="h-full border-t border-brand-100/30 py-4">
                    <h3 className="text-xl font-semibold mb-3 text-white">
                      {service.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Cta variant="home" />
      </div>
    </>
  );
}
