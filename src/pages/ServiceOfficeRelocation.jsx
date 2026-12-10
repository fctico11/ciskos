import Arrow from '../components/Arrow';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  FaBolt,
  FaWarehouse,
  FaServer,
  FaTruckMoving,
  FaClipboardList,
  FaBoxOpen,
  FaScrewdriverWrench,
  FaBoxesStacked,
  FaHandshake,
  FaMagnifyingGlass,
  FaDolly,
  FaTruck,
  FaCircleCheck,
} from 'react-icons/fa6';
import Cta from '../components/Cta';
import Reveal from '../components/Reveal';

const highlights = [
  { icon: FaBolt, label: 'Zero Downtime', sub: 'Planned around your business' },
  { icon: FaWarehouse, label: '60,000 Sq Ft', sub: 'Union County warehouse' },
  { icon: FaServer, label: 'IT & Server Ready', sub: 'Handled with care' },
  { icon: FaTruckMoving, label: 'Full-Service Move', sub: 'Start to finish' },
];

const included = [
  { icon: FaClipboardList, label: 'Project Management' },
  { icon: FaBoxOpen, label: 'Packing & Unpacking' },
  { icon: FaServer, label: 'IT & Server Relocation' },
  { icon: FaScrewdriverWrench, label: 'Furniture Disassembly/Reassembly' },
  { icon: FaBoxesStacked, label: 'Secure Crate Rental' },
  { icon: FaHandshake, label: 'Post-Move Support' },
];

const timeline = [
  {
    icon: FaMagnifyingGlass,
    title: 'Pre-Move Planning & Site Survey',
    description: 'We walk both the current and new space, build a floor plan, and put together a move schedule that fits around your business hours.',
  },
  {
    icon: FaBoxOpen,
    title: 'Packing & Disassembly',
    description: 'Furniture, files, and equipment are labeled, packed, and disassembled by our crews — nothing gets left for your team to figure out.',
  },
  {
    icon: FaWarehouse,
    title: 'Transport & Warehousing',
    description: 'Our own fleet and 60,000 sq ft Union County facility mean short-term storage between moves is in-house, not a third party.',
  },
  {
    icon: FaDolly,
    title: 'Setup & Reassembly',
    description: 'Everything is reassembled and placed to plan at the new space, from workstations to server racks.',
  },
  {
    icon: FaCircleCheck,
    title: 'Post-Move Support & Punch List',
    description: 'We walk the finished space with you and resolve any punch list items before we call it done.',
  },
];

export default function ServiceOfficeRelocation() {
  return (
    <>
      <Helmet>
        <title>Office Relocation Services NJ & NYC | Ciskos</title>
        <meta
          name="description"
          content="Full-service office relocation across New Jersey, New York, and the Tri-State Area — planning, packing, IT & server moves, and in-house warehousing with zero downtime to your business."
        />
      </Helmet>

      <div className="min-h-screen bg-white text-black overflow-x-hidden">
        {/* --- Hero --- */}
        <section className="w-full bg-brand-900 text-white pt-[100px] pb-16 px-6 relative overflow-hidden">
          <div className="absolute top-[-25%] left-[-10%] w-[450px] h-[450px] bg-brand-500 rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-float pointer-events-none" />
          <div
            className="absolute bottom-[-25%] right-[-10%] w-[400px] h-[400px] bg-brand-400 rounded-full mix-blend-screen filter blur-[110px] opacity-15 animate-float pointer-events-none"
            style={{ animationDelay: '-3s' }}
          />

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <Link
              to="/services"
              className="no-underline-hover after:hidden inline-block text-white/60 hover:text-white text-sm mb-6 transition-colors animate-fade-in"
            >
              <Arrow direction="left" /> All Services
            </Link>
            <h1 className="text-4xl md:text-6xl font-light mb-6 tracking-tight animate-fade-in">Office Relocation</h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light animate-slide-up delay-200">
              Moving your office shouldn't mean pausing your business. We handle every detail — planning, packing,
              transport, and setup — across New Jersey, New York, and the Tri-State Area.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 animate-slide-up delay-400">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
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
                Our relocation experts handle every aspect of the move, from detailed planning and packing to secure
                transport and efficient setup at your new location. We ensure your technology, furniture, and files
                are moved safely and organized exactly how you need them.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-lg text-gray-600 leading-relaxed">
                Because we run our own fleet and warehouse rather than subcontracting, one team is accountable for
                your move from the first walkthrough to the final punch list.
              </p>
            </Reveal>
          </div>
        </section>

        {/* --- What's Included --- */}
        <section className="w-full py-20 px-6 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <Reveal className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-light text-black">What's Included</h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {included.map((item, idx) => (
                <Reveal
                  key={item.label}
                  delay={idx * 60}
                  className="group flex items-center gap-4 p-5 rounded-xl bg-white border border-gray-100 shadow-sm
                             transition-all duration-300 hover:shadow-lg hover:border-brand-500/30 hover:-translate-y-0.5"
                >
                  <span className="shrink-0 w-11 h-11 rounded-full bg-brand-50 flex items-center justify-center transition-colors group-hover:bg-brand-500">
                    <item.icon className="w-5 h-5 text-brand-500 transition-colors group-hover:text-white" />
                  </span>
                  <span className="text-lg text-gray-800">{item.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* --- How It Works (vertical timeline) --- */}
        <section className="w-full py-20 px-6 bg-brand-900 text-white">
          <div className="max-w-3xl mx-auto">
            <Reveal className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-light">How It Works</h2>
            </Reveal>
            <div className="relative">
              <div className="absolute left-6 top-2 bottom-2 w-px bg-white/15" aria-hidden="true" />
              <div className="space-y-12">
                {timeline.map((step, idx) => (
                  <Reveal key={step.title} delay={idx * 100} className="relative flex gap-6">
                    <div className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-brand-500 flex items-center justify-center">
                      <step.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="pt-1.5">
                      <p className="text-xs font-bold text-brand-400 uppercase tracking-widest mb-1">Phase {idx + 1}</p>
                      <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                      <p className="text-white/70 leading-relaxed">{step.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- Logistics callout --- */}
        <section className="w-full py-16 px-6 bg-gray-50">
          <Reveal className="max-w-3xl mx-auto text-center">
            <FaTruck className="w-8 h-8 text-brand-500 mx-auto mb-4" />
            <p className="text-lg text-gray-700 leading-relaxed">
              Need short- or long-term storage between locations? Our 60,000 sq ft Union County facility offers
              secure, climate-controlled storage for furniture and assets — part of the same in-house team
              handling your move.
            </p>
          </Reveal>
        </section>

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
