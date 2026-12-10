import Arrow from '../components/Arrow';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  FaAward,
  FaUsers,
  FaTruck,
  FaShieldHalved,
  FaDesktop,
  FaBuilding,
  FaChair,
  FaPeopleGroup,
  FaBoxArchive,
  FaDoorOpen,
  FaCouch,
  FaRulerCombined,
  FaScrewdriverWrench,
  FaClipboardCheck,
} from 'react-icons/fa6';
import Cta from '../components/Cta';
import Reveal from '../components/Reveal';
import { services } from '../data/services';
import { projects } from '../data/projects';

const ICONS = {
  award: FaAward,
  users: FaUsers,
  truck: FaTruck,
  shield: FaShieldHalved,
  desktop: FaDesktop,
  building: FaBuilding,
  chair: FaChair,
  peopleGroup: FaPeopleGroup,
  boxArchive: FaBoxArchive,
  doorOpen: FaDoorOpen,
  couch: FaCouch,
  ruler: FaRulerCombined,
  wrench: FaScrewdriverWrench,
  clipboard: FaClipboardCheck,
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return (
      <div className="min-h-screen bg-white text-black flex flex-col items-center justify-center px-6 py-32 text-center">
        <h1 className="text-3xl font-light mb-4">Service not found</h1>
        <Link to="/services" className="text-brand-500 font-medium hover:text-brand-600">
          Back to Services <Arrow direction="right" />
        </Link>
      </div>
    );
  }

  const relatedProjects = (service.relatedProjectSlugs || [])
    .map((s) => projects.find((p) => p.slug === s))
    .filter(Boolean)
    .map((p) => ({
      ...p,
      heroImage: service.relatedProjectImages?.[p.slug] || p.heroImage,
    }));

  const featuredProject = relatedProjects.find((project) => project.slug === 'ted-moudis');

  return (
    <>
      <Helmet>
        <title>{service.metaTitle}</title>
        <meta name="description" content={service.metaDescription} />
      </Helmet>

      <div className="min-h-screen bg-white text-black overflow-x-hidden">
        {/* --- Hero --- */}
        <section className="relative isolate bg-[#2b2133] px-5 pb-8 pt-24 text-white md:px-12 md:pb-12 md:pt-28">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-7 md:grid-cols-2 md:gap-14">
              <div>
                <Link to="/services" className="no-underline-hover mb-4 inline-flex min-h-11 items-center text-sm font-semibold text-brand-100 hover:underline"><Arrow direction="left" /> All Services</Link>
                <h1 className="mb-5 max-w-[14ch] text-[clamp(2.5rem,5vw,5rem)] font-medium leading-none tracking-tight">{service.name}</h1>
                <p className="mb-5 max-w-lg text-base text-white/85 md:text-lg">{service.tagline}</p>
                <Link to="/contact" className="no-underline-hover inline-flex min-h-11 items-center gap-2 bg-brand-100 px-4 text-sm font-semibold text-brand-950 hover:bg-white">Request a quote <span aria-hidden="true"><Arrow direction="up-right" /></span></Link>
              </div>
              {featuredProject && (
                <figure>
                  <img src={featuredProject.heroImage} alt="Furnished meeting room at Ted Moudis Associates" width="1500" height="1000" className="aspect-[3/2] w-full object-cover" />
                  <figcaption className="pt-2 font-mono text-xs text-brand-100">Ted Moudis Associates · Chrysler Building, NYC</figcaption>
                </figure>
              )}
            </div>

            {/* Highlights strip */}
            {service.highlights && (
              <div className="grid grid-cols-2 md:grid-cols-4 mt-8 gap-x-4 gap-y-5 border-t border-white/25 pt-5 md:mt-10">
                {service.highlights.map((h) => {
                  const Icon = ICONS[h.icon];
                  return (
                    <div
                      key={h.label}
                      className="flex flex-col items-start gap-1.5"
                    >
                      {Icon && <Icon className="mb-1 size-6 text-brand-100" />}
                      <span className="font-semibold text-white text-sm md:text-base">{h.label}</span>
                      <span className="text-white/75 text-xs">{h.sub}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* --- Intro --- */}
        <section className="w-full bg-[#fbfaf7] px-5 py-11 md:px-12 md:py-16">
          <div className="max-w-3xl mx-auto space-y-6">
            {service.intro.map((paragraph) => (
              <Reveal key={paragraph.slice(0, 24)}>
                <p className="text-lg text-gray-600 leading-relaxed">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* --- What We Install --- */}
        <section className="w-full bg-[#f4eff5] px-5 py-11 md:px-12 md:py-16">
          <div className="max-w-5xl mx-auto">
            <Reveal className="mb-7 md:mb-10">
              <h2 className="text-3xl md:text-4xl font-light text-black">What We Install</h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.whatWeInstall.map((item, idx) => {
                const Icon = ICONS[item.icon];
                return (
                  <Reveal
                    key={item.label}
                    delay={idx * 60}
                    className="group flex items-center gap-4 border-t border-[#cdbbd2] py-4 motion-reduce:!translate-y-0 motion-reduce:!opacity-100"
                  >
                    <span className="shrink-0 w-11 h-11 rounded-full bg-brand-50 flex items-center justify-center transition-colors group-hover:bg-brand-500">
                      {Icon && <Icon className="w-5 h-5 text-brand-500 transition-colors group-hover:text-white" />}
                    </span>
                    <span className="text-lg text-gray-800">{item.label}</span>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- Process --- */}
        <section className="w-full bg-[#fbfaf7] px-5 py-11 md:px-12 md:py-16">
          <div className="max-w-5xl mx-auto">
            <Reveal className="mb-7 md:mb-10">
              <h2 className="text-3xl md:text-4xl font-light text-black">Our Process</h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
              {service.process.map((step, idx) => {
                const Icon = ICONS[step.icon];
                return (
                  <Reveal key={step.title} delay={idx * 100} className="flex gap-5">
                    <div className="shrink-0 w-12 h-12 rounded-full border border-[#cdbbd2] bg-[#f4eff5] text-[#543865] flex items-center justify-center">
                      {Icon && <Icon className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-500 uppercase tracking-widest mb-1">Step {idx + 1}</p>
                      <h3 className="text-xl font-semibold text-black mb-2">{step.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{step.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- Manufacturers --- */}
        <section className="w-full px-5 py-11 md:px-12 md:py-16 bg-[#2b2133] text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
          <div className="max-w-5xl mx-auto relative z-10">
            <Reveal className="mb-7 md:mb-10">
              <h2 className="text-3xl md:text-4xl font-light">Manufacturers & Systems</h2>
              <p className="text-white/60 mt-3">
                Our certified installers work with products from leading manufacturers, including:
              </p>
            </Reveal>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {service.manufacturers.map((brand, idx) => (
                <Reveal
                  key={brand.name}
                  delay={idx * 40}
                  className="group flex items-center justify-center h-24 p-3 bg-white/5 border border-white/15
                             transition-all duration-300 hover:bg-white/10 hover:scale-105 hover:shadow-[0_0_24px_rgba(94,58,255,0.35)]"
                >
                  {brand.logo ? (
                    <img
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      className="max-h-full max-w-full object-contain rounded-md"
                    />
                  ) : (
                    <span className="text-white/80 text-center text-sm font-medium transition-colors group-hover:text-white">
                      {brand.name}
                    </span>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* --- Related Projects --- */}
        {relatedProjects.length > 0 && (
          <section className="w-full bg-[#fbfaf7] px-5 py-11 md:px-12 md:py-16">
            <div className="max-w-5xl mx-auto">
              <Reveal className="mb-7 md:mb-10">
                <h2 className="text-3xl md:text-4xl font-light text-black">See It In Action</h2>
              </Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {relatedProjects.map((project, idx) => (
                  <Reveal key={project.slug} delay={idx * 100}>
                    <Link
                      to={`/projects#${project.slug}`}
                      className="no-underline-hover after:hidden group block overflow-hidden border border-[#d2c9d3]"
                    >
                      <div className="h-56 overflow-hidden relative">
                        <img
                          src={project.heroImage}
                          alt={`${project.title} — ${project.location}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      <div className="p-5 bg-white flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-black">{project.title}</h3>
                          <p className="text-sm text-gray-500">{project.location}</p>
                        </div>
                        <span className="text-brand-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"><Arrow direction="right" /></span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* --- Service Area --- */}
        <section className="w-full py-16 px-6 bg-gray-50 text-center">
          <p className="text-gray-500 text-sm uppercase tracking-widest mb-2">Service Area</p>
          <p className="text-lg text-gray-700">{service.serviceAreas.join(' · ')}</p>
        </section>

        <Cta variant="home" />
      </div>
    </>
  );
}
