import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Cta from '../components/Cta';
import Reveal from '../components/Reveal';
import { services } from '../data/services';
import { projects } from '../data/projects';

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
    .filter(Boolean);

  return (
    <>
      <Helmet>
        <title>{service.metaTitle}</title>
        <meta name="description" content={service.metaDescription} />
      </Helmet>

      <div className="min-h-screen bg-white text-black overflow-x-hidden">
        {/* --- Hero --- */}
        <section className="w-full bg-brand-900 text-white pt-[100px] pb-[40px] px-6 relative overflow-hidden min-h-[280px]">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <Link
              to="/services"
              className="no-underline-hover after:hidden inline-block text-white/60 hover:text-white text-sm mb-6 transition-colors"
            >
              ← All Services
            </Link>
            <h1 className="text-4xl md:text-6xl font-light mb-6 tracking-tight">{service.name}</h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light">
              {service.tagline}
            </p>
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
              {service.whatWeInstall.map((item, idx) => (
                <Reveal
                  key={item}
                  delay={idx * 60}
                  className="flex items-center gap-4 p-5 rounded-xl bg-white border border-gray-100 shadow-sm"
                >
                  <span className="w-2 h-2 bg-brand-500 rounded-full shrink-0" />
                  <span className="text-lg text-gray-800">{item}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* --- Process --- */}
        <section className="w-full py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <Reveal className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-light text-black">Our Process</h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {service.process.map((step, idx) => (
                <Reveal key={step.title} delay={idx * 100} className="flex gap-5">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-brand-500 text-white flex items-center justify-center font-medium">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-black mb-2">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* --- Manufacturers --- */}
        <section className="w-full py-20 px-6 bg-brand-900 text-white">
          <div className="max-w-5xl mx-auto">
            <Reveal className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-light">Manufacturers & Systems</h2>
              <p className="text-white/60 mt-3">
                Our certified installers work with products from leading manufacturers, including:
              </p>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {service.manufacturers.map((brand, idx) => (
                <Reveal
                  key={brand}
                  delay={idx * 40}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10"
                >
                  <span className="w-2 h-2 bg-brand-400 rounded-full shrink-0" />
                  <span className="text-white/90">{brand}</span>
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
                      className="no-underline-hover after:hidden group block rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-shadow"
                    >
                      <div className="h-56 overflow-hidden">
                        <img
                          src={project.heroImage}
                          alt={`${project.title} — ${project.location}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5 bg-white">
                        <h3 className="text-lg font-semibold text-black">{project.title}</h3>
                        <p className="text-sm text-gray-500">{project.location}</p>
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
