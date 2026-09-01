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
          Back to Services →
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

  return (
    <>
      <Helmet>
        <title>{service.metaTitle}</title>
        <meta name="description" content={service.metaDescription} />
      </Helmet>

      <div className="min-h-screen bg-white text-black overflow-x-hidden">
        {/* --- Hero --- */}
        <section className="w-full bg-brand-900 text-white pt-[100px] pb-16 px-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
          <div className="absolute top-[-30%] right-[-10%] w-[500px] h-[500px] bg-brand-500 rounded-full mix-blend-screen filter blur-[120px] opacity-25 animate-float pointer-events-none" />

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <Link
              to="/services"
              className="no-underline-hover after:hidden inline-block text-white/60 hover:text-white text-sm mb-6 transition-colors animate-fade-in"
            >
              ← All Services
            </Link>
            <h1 className="text-4xl md:text-6xl font-light mb-6 tracking-tight animate-fade-in">{service.name}</h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light animate-slide-up delay-200">
              {service.tagline}
            </p>

            {/* Highlights strip */}
            {service.highlights && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 animate-slide-up delay-400">
                {service.highlights.map((h) => {
                  const Icon = ICONS[h.icon];
                  return (
                    <div
                      key={h.label}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
                    >
                      {Icon && <Icon className="w-6 h-6 text-brand-400" />}
                      <span className="font-semibold text-white text-sm md:text-base">{h.label}</span>
                      <span className="text-white/50 text-xs">{h.sub}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* --- Intro --- */}
        <section className="w-full py-20 px-6">
          <div className="max-w-3xl mx-auto space-y-6">
            {service.intro.map((paragraph) => (
              <Reveal key={paragraph.slice(0, 24)}>
                <p className="text-lg text-gray-600 leading-relaxed">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* --- What We Install --- */}
        <section className="w-full py-20 px-6 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <Reveal className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-light text-black">What We Install</h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.whatWeInstall.map((item, idx) => {
                const Icon = ICONS[item.icon];
                return (
                  <Reveal
                    key={item.label}
                    delay={idx * 60}
                    className="group flex items-center gap-4 p-5 rounded-xl bg-white border border-gray-100 shadow-sm
                               transition-all duration-300 hover:shadow-lg hover:border-brand-500/30 hover:-translate-y-0.5"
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
        <section className="w-full py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <Reveal className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-light text-black">Our Process</h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
              {service.process.map((step, idx) => {
                const Icon = ICONS[step.icon];
                return (
                  <Reveal key={step.title} delay={idx * 100} className="flex gap-5">
                    <div className="shrink-0 w-12 h-12 rounded-full bg-brand-500 text-white flex items-center justify-center shadow-[0_0_0_6px_theme(colors.brand.50)]">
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
        <section className="w-full py-20 px-6 bg-brand-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
          <div className="max-w-5xl mx-auto relative z-10">
            <Reveal className="text-center mb-12">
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
                  className="group flex items-center justify-center h-24 p-3 rounded-xl bg-white/5 border border-white/10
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
          <section className="w-full py-20 px-6">
            <div className="max-w-5xl mx-auto">
              <Reveal className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-light text-black">See It In Action</h2>
              </Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {relatedProjects.map((project, idx) => (
                  <Reveal key={project.slug} delay={idx * 100}>
                    <Link
                      to={`/projects#${project.slug}`}
                      className="no-underline-hover after:hidden group block rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-300"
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
                        <span className="text-brand-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">→</span>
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

        <Cta />
      </div>
    </>
  );
}
