import { useEffect } from 'react';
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
import workspace from '../assets/projects/misc/ws3.webp';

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
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
        <section className="bg-[#2b2133] px-5 pb-8 pt-24 text-white md:px-12 md:pb-12 md:pt-28">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-7 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12">
              <div>
                <Link to="/services" className="no-underline-hover mb-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-100 hover:underline">
                  <Arrow direction="left" /> All Services
                </Link>
                <h1 className="mb-5 text-[clamp(2.75rem,6.5vw,6rem)] font-medium leading-none tracking-tight">
                  Office <span className="font-serif font-normal italic text-brand-100">Relocation</span>
                </h1>
                <p className="mb-5 max-w-md text-base text-white/85 md:text-lg">
                  One team coordinates your move, from packing and transport to furniture reassembly and the final walkthrough.
                </p>
                <Link to="/contact" className="no-underline-hover inline-flex min-h-11 items-center gap-2 border border-brand-100/55 px-4 text-sm font-semibold hover:bg-brand-100 hover:text-brand-950">
                  Request a quote <Arrow direction="up-right" />
                </Link>
              </div>
              <div className="installation-print relative p-2">
                <img src={workspace} alt="Office workstations arranged in rows" fetchPriority="high" className="aspect-[3/2] w-full object-cover" />
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-white/25 pt-5 md:mt-10 md:grid-cols-4">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="flex flex-col items-start gap-1.5"
                >
                  <h.icon className="mb-1 size-6 text-brand-100" />
                  <span className="font-semibold text-white text-sm md:text-base">{h.label}</span>
                  <span className="text-white/75 text-xs">{h.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Intro --- */}
        <section className="w-full bg-[#fbfaf7] px-5 py-11 md:px-12 md:py-16">
          <div className="max-w-3xl mx-auto space-y-6">
            <Reveal className="motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!transition-none">
              <p className="text-lg text-gray-600 leading-relaxed">
                Our relocation experts handle every aspect of the move, from detailed planning and packing to secure
                transport and efficient setup at your new location. We ensure your technology, furniture, and files
                are moved safely and organized exactly how you need them.
              </p>
            </Reveal>
            <Reveal delay={100} className="motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!transition-none">
              <p className="text-lg text-gray-600 leading-relaxed">
                Because we run our own fleet and warehouse rather than subcontracting, one team is accountable for
                your move from the first walkthrough to the final punch list.
              </p>
            </Reveal>
          </div>
        </section>

        {/* --- What's Included --- */}
        <section className="w-full bg-[#f4eff5] px-5 py-11 md:px-12 md:py-16">
          <div className="max-w-5xl mx-auto">
            <Reveal className="motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!transition-none mb-7 md:mb-10">
              <h2 className="text-3xl md:text-4xl font-light text-black">What's Included</h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {included.map((item, idx) => (
                <Reveal
                  key={item.label}
                  delay={idx * 60}
                  className="motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!transition-none group flex items-center gap-4 border-t border-[#cdbbd2] py-4"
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
        <section className="w-full bg-[#2b2133] px-5 py-11 text-white md:px-12 md:py-16">
          <div className="max-w-3xl mx-auto">
            <Reveal className="motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!transition-none mb-7 md:mb-10">
              <h2 className="text-3xl md:text-4xl font-light">How It Works</h2>
            </Reveal>
            <div className="relative">
              <div className="relocation-route absolute bottom-6 left-6 top-6 w-px bg-[#bd9acf]" aria-hidden="true" />
              <div className="space-y-12">
                {timeline.map((step, idx) => (
                  <Reveal key={step.title} delay={idx * 100} className="motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!transition-none relative flex gap-6">
                    <div className="relative z-10 shrink-0 w-12 h-12 rounded-full border border-[#bd9acf] bg-[#3e304a] flex items-center justify-center">
                      <step.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="pt-1.5">
                      <p className="font-mono text-xs font-medium text-brand-100 uppercase tracking-widest mb-1">Phase {idx + 1}</p>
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
        <section className="w-full bg-[#f4eff5] px-5 py-10 md:py-14">
          <Reveal className="motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!transition-none max-w-3xl mx-auto text-center">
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

        <Cta variant="home" />
      </div>
    </>
  );
}
