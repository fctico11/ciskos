import { FaCity, FaMountain, FaWater, FaFlagUsa } from 'react-icons/fa';
import Reveal from './Reveal';

const legend = [
    { icon: FaCity, title: "Tri-State Area", desc: "New Jersey, New York, Connecticut" },
    { icon: FaMountain, title: "Pennsylvania", desc: "All major cities and surrounding areas" },
    { icon: FaWater, title: "Maryland", desc: "Full coverage of Maryland regions" },
    { icon: FaFlagUsa, title: "USA Wide", desc: "Available nationwide upon request" },
];

// Positions are stylized (not to cartographic scale), placed on a 0-100
// grid by approximate compass bearing + relative distance from HQ.
const pins = [
    { label: "Tri-State Area", sub: "NJ · NY · CT", x: 60, y: 36 },
    { label: "Pennsylvania", sub: "Philadelphia & beyond", x: 27, y: 62 },
    { label: "Maryland", sub: "Baltimore & beyond", x: 15, y: 80 },
];

const rings = [16, 30, 45];

export default function LocationSection() {
    return (
        <section className="w-full bg-brand-50 py-16 md:py-24 px-6 md:px-16 text-black">
            <div className="max-w-5xl mx-auto">

                {/* Title & Subtitle */}
                <Reveal className="text-center mb-12">
                    <h2 className="relative text-black text-4xl md:text-5xl font-light tracking-tight">
                        Areas We Serve
                    </h2>
                    <p className="text-gray-600 mt-2">Broadcasting from our Elizabeth, NJ headquarters</p>
                </Reveal>

                {/* Radar Map */}
                <Reveal delay={150} className="relative w-full max-w-md mx-auto aspect-square rounded-full overflow-visible
                    bg-[radial-gradient(circle_at_center,theme(colors.brand.900)_0%,theme(colors.brand.950)_72%)]
                    shadow-[0_25px_60px_-15px_rgba(30,0,51,0.5)]">

                    {/* Rings + crosshair + connector lines */}
                    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
                        {rings.map((r) => (
                            <circle
                                key={r}
                                cx="50" cy="50" r={r}
                                fill="none"
                                stroke="white"
                                strokeOpacity="0.15"
                                strokeWidth="0.4"
                                strokeDasharray="1.5 1.8"
                            />
                        ))}
                        <line x1="50" y1="4" x2="50" y2="96" stroke="white" strokeOpacity="0.08" strokeWidth="0.3" />
                        <line x1="4" y1="50" x2="96" y2="50" stroke="white" strokeOpacity="0.08" strokeWidth="0.3" />
                        {pins.map((pin) => (
                            <line
                                key={pin.label}
                                x1="50" y1="50" x2={pin.x} y2={pin.y}
                                stroke="#a38aff"
                                strokeOpacity="0.4"
                                strokeWidth="0.4"
                                strokeDasharray="1 1.5"
                            />
                        ))}
                    </svg>

                    {/* HQ beacon */}
                    <div className="absolute" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
                        <div className="relative w-3 h-3">
                            <span className="absolute inset-0 rounded-full bg-brand-400 animate-radar-ping" />
                            <span className="absolute inset-0 rounded-full bg-brand-400 animate-radar-ping" style={{ animationDelay: '1s' }} />
                            <span className="absolute inset-0 rounded-full bg-brand-400 animate-radar-ping" style={{ animationDelay: '2s' }} />
                            <span className="relative block w-3 h-3 rounded-full bg-white shadow-[0_0_10px_2px_rgba(163,138,255,0.9)]" />
                        </div>
                        <div className="absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
                            <p className="text-white text-[11px] md:text-xs font-semibold tracking-wide">Elizabeth, NJ</p>
                            <p className="text-white/65 text-[10px] md:text-[11px] uppercase tracking-widest">Headquarters</p>
                        </div>
                    </div>

                    {/* Region pins */}
                    {pins.map((pin, i) => (
                        <div
                            key={pin.label}
                            className="absolute"
                            style={{ left: `${pin.x}%`, top: `${pin.y}%`, transform: 'translate(-50%, -50%)' }}
                        >
                            <Reveal delay={400 + i * 150}>
                                <span className="relative flex items-center justify-center w-2.5 h-2.5">
                                    <span className="absolute inset-0 rounded-full bg-white/40 animate-ping" />
                                    <span className="relative block w-2 h-2 rounded-full bg-white" />
                                </span>
                                <div className="absolute top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
                                    <p className="text-white text-[11px] md:text-xs font-medium">{pin.label}</p>
                                    <p className="text-white/65 text-[10px] md:text-[11px]">{pin.sub}</p>
                                </div>
                            </Reveal>
                        </div>
                    ))}
                </Reveal>

                {/* Nationwide caption */}
                <Reveal delay={800} className="flex items-center justify-center gap-2 mt-8 text-gray-600 text-sm">
                    <FaFlagUsa className="text-brand-500/70" />
                    <span>...and nationwide, available on request.</span>
                </Reveal>

                {/* Legend */}
                <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-10">
                    {legend.map((region, i) => {
                        const RegionIcon = region.icon;
                        return (
                            <Reveal
                                key={region.title}
                                delay={900 + i * 100}
                                className="group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-gray-200
                                    transition-all duration-300 hover:border-brand-500/40 hover:shadow-md"
                            >
                                <RegionIcon className="w-3.5 h-3.5 text-brand-500/80 shrink-0" />
                                <span className="text-sm text-gray-800 font-medium whitespace-nowrap">{region.title}</span>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
