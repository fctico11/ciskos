import Arrow from '../components/Arrow';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  FaSun,
  FaVolumeXmark,
  FaGem,
  FaBolt,
  FaDoorClosed,
  FaPeopleGroup,
  FaHandshake,
  FaBuilding,
  FaCompassDrafting,
  FaLayerGroup,
  FaScrewdriverWrench,
  FaCircleCheck,
} from 'react-icons/fa6';
import Cta from '../components/Cta';
import Reveal from '../components/Reveal';
import { projects } from '../data/projects';
import labview from '../assets/projects/clariant/labview.webp';
import outsidelabview from '../assets/projects/clariant/outsidelabview.webp';

const highlights = [
  { icon: FaSun, label: 'Natural Light', sub: 'Throughout the floor' },
  { icon: FaVolumeXmark, label: 'Acoustic Privacy', sub: 'Sound-rated systems' },
  { icon: FaGem, label: 'Modern Aesthetic', sub: 'Elevated finishes' },
  { icon: FaBolt, label: 'Fast Install', sub: 'Minimal disruption' },
];

const applications = [
  { icon: FaDoorClosed, label: 'Office Fronts & Entries' },
  { icon: FaPeopleGroup, label: 'Conference Rooms' },
  { icon: FaVolumeXmark, label: 'Acoustic Phone Booths' },
  { icon: FaHandshake, label: 'Collaborative Spaces' },
  { icon: FaBuilding, label: 'Private Offices' },
  { icon: FaGem, label: 'Reception & Lobby' },
];

const systems = [
  { name: 'DIRTT', description: 'Fully customizable modular walls — the system behind our Clariant buildout.' },
  { name: 'Falk', description: 'Falkbuilt prefabricated architectural interiors.' },
  { name: 'Tecno', description: 'Sleek glass partition systems for modern offices.' },
  { name: 'Modernfold', description: 'Operable & movable glass wall systems.' },
  { name: 'NanaWall', description: 'Frameless folding glass wall systems.' },
  { name: 'Klein', description: 'Precision glass door & hardware systems.' },
];

const approach = [
  { icon: FaCompassDrafting, title: 'Design Consultation', description: 'We review drawings and site conditions with your architect to plan the system layout before anything is ordered.' },
  { icon: FaLayerGroup, title: 'System Selection', description: 'We help match the right glass system to your acoustic, budget, and aesthetic needs.' },
  { icon: FaScrewdriverWrench, title: 'Precision Installation', description: 'Certified installers set frames, glazing, and hardware to exact tolerances for a clean, seamless finish.' },
  { icon: FaCircleCheck, title: 'Integration & Testing', description: 'We test operable panels, verify acoustic seals, and walk the space with you before sign-off.' },
];

export default function ServiceArchitecturalGlass() {
  const clariant = projects.find((p) => p.slug === 'clariant');
  const clariantStats = clariant?.detailSections.find((s) => s.heading === 'Project Details')?.items ?? [];

  return (
    <>
      <Helmet>
        <title>Architectural Glass & Wall Systems NJ & NYC | Ciskos</title>
        <meta
          name="description"
          content="Architectural glass and demountable wall installation across New Jersey, New York, and the Tri-State Area — DIRTT, Falk, Tecno, Modernfold, NanaWall, and Klein systems."
        />
      </Helmet>

      <div className="min-h-screen bg-white text-black overflow-x-hidden">
        {/* --- Hero --- */}
        <section className="w-full bg-brand-900 text-white pt-[100px] pb-16 px-6 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.08] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <Link
              to="/services"
              className="no-underline-hover after:hidden inline-block text-white/60 hover:text-white text-sm mb-6 transition-colors animate-fade-in"
            >
              <Arrow direction="left" /> All Services
            </Link>
            <h1 className="text-4xl md:text-6xl font-light mb-6 tracking-tight animate-fade-in">
              Architectural Glass &amp; Walls
            </h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light animate-slide-up delay-200">
              Transparent, modern workspaces that open up a floor without giving up privacy — installed across New
              Jersey, New York, and the Tri-State Area.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 animate-slide-up delay-400">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md"
                >
                  <h.icon className="w-6 h-6 text-brand-400" />
                  <span className="font-semibold text-white text-sm md:text-base">{h.label}</span>
                  <span className="text-white/50 text-xs">{h.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Intro --- */}
        <section className="w-full py-20 px-6">
          <div className="max-w-3xl mx-auto space-y-6">
            <Reveal>
              <p className="text-lg text-gray-600 leading-relaxed">
                Create inspiring workspaces with state-of-the-art glass wall systems. Our expert installers bring
                precision and care to every project, from office fronts and conference rooms to acoustic phone
                booths and collaborative spaces.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-lg text-gray-600 leading-relaxed">
                We transform environments with transparent, modern aesthetics that promote openness while providing
                the acoustic privacy and sound control a real workplace needs — not just a showroom.
              </p>
            </Reveal>
          </div>
        </section>

        {/* --- Where It Works --- */}
        <section className="w-full py-20 px-6 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <Reveal className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-light text-black">Where It Works</h2>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {applications.map((item, idx) => (
                <Reveal
                  key={item.label}
                  delay={idx * 60}
                  className="group flex flex-col items-center text-center gap-3 p-6 rounded-xl bg-white border border-gray-100 shadow-sm
                             transition-all duration-300 hover:shadow-lg hover:border-brand-500/30 hover:-translate-y-0.5"
                >
                  <span className="w-11 h-11 rounded-full bg-brand-50 flex items-center justify-center transition-colors group-hover:bg-brand-500">
                    <item.icon className="w-5 h-5 text-brand-500 transition-colors group-hover:text-white" />
                  </span>
                  <span className="text-gray-800 font-medium">{item.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* --- Systems --- */}
        <section className="w-full py-20 px-6 bg-brand-900 text-white relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div className="max-w-5xl mx-auto relative z-10">
            <Reveal className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-light">Systems We Work With</h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {systems.map((system, idx) => (
                <Reveal
                  key={system.name}
                  delay={idx * 60}
                  className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md transition-all duration-300 hover:bg-white/10"
                >
                  <h3 className="text-2xl font-light mb-2">{system.name}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{system.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* --- Our Approach (timeline) --- */}
        <section className="w-full py-20 px-6">
          <div className="max-w-3xl mx-auto">
            <Reveal className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-light text-black">Our Approach</h2>
            </Reveal>
            <div className="relative">
              <div className="absolute left-6 top-2 bottom-2 w-px bg-gray-200" aria-hidden="true" />
              <div className="space-y-12">
                {approach.map((step, idx) => (
                  <Reveal key={step.title} delay={idx * 100} className="relative flex gap-6">
                    <div className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-white border-2 border-brand-500 text-brand-500 flex items-center justify-center">
                      <step.icon className="w-5 h-5" />
                    </div>
                    <div className="pt-1.5">
                      <h3 className="text-xl font-semibold text-black mb-2">{step.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{step.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- Featured Project --- */}
        {clariant && (
          <section className="w-full py-20 px-6 bg-gray-50">
            <div className="max-w-5xl mx-auto">
              <Reveal className="text-center mb-12">
                <p className="text-xs font-bold text-brand-500 uppercase tracking-widest mb-2">Featured Project</p>
                <h2 className="text-3xl md:text-4xl font-light text-black">A Full DIRTT Buildout</h2>
              </Reveal>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <Reveal className="rounded-xl overflow-hidden shadow-lg">
                  <img src={labview} alt="Clariant DIRTT glass wall lab view" className="w-full h-72 object-cover" />
                </Reveal>
                <Reveal delay={150}>
                  <h3 className="text-2xl font-semibold text-black mb-1">Clariant</h3>
                  <p className="text-gray-500 mb-5">New Providence, NJ</p>
                  <ul className="space-y-3 mb-6">
                    {clariantStats.map((stat) => (
                      <li key={stat} className="flex items-start gap-3 text-gray-700">
                        <FaCircleCheck className="w-4 h-4 text-brand-500 mt-1 shrink-0" />
                        {stat}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/projects#clariant"
                    className="no-underline-hover after:hidden text-brand-500 font-medium hover:text-brand-600 transition-colors inline-flex items-center gap-2 group"
                  >
                    See the full case study <span className="group-hover:translate-x-1 transition-transform"><Arrow direction="right" /></span>
                  </Link>
                </Reveal>
              </div>
              <Reveal delay={250} className="mt-6 rounded-xl overflow-hidden shadow-lg">
                <img src={outsidelabview} alt="Clariant glass wall exterior view" className="w-full h-56 object-cover" />
              </Reveal>
            </div>
          </section>
        )}

        {/* --- Service Area --- */}
        <section className="w-full py-16 px-6 text-center">
          <p className="text-gray-500 text-sm uppercase tracking-widest mb-2">Service Area</p>
          <p className="text-lg text-gray-700">New Jersey · New York · Pennsylvania · Maryland</p>
        </section>

        <Cta />
      </div>
    </>
  );
}
