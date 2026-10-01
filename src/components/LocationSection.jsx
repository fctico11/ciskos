import { useEffect, useRef, useState } from 'react';
import { FaCity, FaMountain, FaWater, FaFlagUsa } from 'react-icons/fa';
import Reveal from './Reveal';
import { usStates } from '../data/usStates';

const SERVED = new Set(['nj', 'ny', 'ct', 'pa', 'md']);

// viewBox crops [x, y, width, height] in the map's own 0 0 950 580 space.
// Each is a square centered on the true centroid of its active state(s)
// (computed from the actual path data, not eyeballed), sized so the whole
// region sits well inside the circular frame instead of drifting off-center.
// Overview's box is sized to the full map's circumscribing radius so no
// coastline gets clipped by the circle.
const focusSteps = [
    { key: 'overview', label: null, rotate: -2, scale: 1, viewBox: [-62, -247, 1074, 1074], active: [] },
    { key: 'tristate', label: 'Tri-State Area', rotate: -9, scale: 1.08, viewBox: [684, 48, 253, 253], active: ['nj', 'ny', 'ct'] },
    { key: 'pa', label: 'Pennsylvania', rotate: -6, scale: 1.08, viewBox: [696, 120, 178, 178], active: ['pa'] },
    { key: 'md', label: 'Maryland', rotate: -7, scale: 1.08, viewBox: [731, 178, 139, 139], active: ['md'] },
];

const legend = [
    { icon: FaCity, title: "Tri-State Area", desc: "New Jersey, New York, Connecticut", step: 1 },
    { icon: FaMountain, title: "Pennsylvania", desc: "All major cities and surrounding areas", step: 2 },
    { icon: FaWater, title: "Maryland", desc: "Full coverage of Maryland regions", step: 3 },
    { icon: FaFlagUsa, title: "USA Wide", desc: "Available nationwide upon request", step: 0 },
];

// Approximate position of Elizabeth, NJ within the map's viewBox.
const HQ = { x: 833, y: 196 };

function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

// Smoothly tweens between viewBox arrays so the map pans/zooms instead of jump-cutting.
function useTweenedViewBox(target, duration = 1400) {
    const [vb, setVb] = useState(target);
    const fromRef = useRef(target);

    useEffect(() => {
        const from = fromRef.current;
        const to = target;
        let startTime = null;
        let raf;

        function tick(ts) {
            if (startTime === null) startTime = ts;
            const t = Math.min(1, (ts - startTime) / duration);
            const eased = easeInOutQuad(t);
            setVb(from.map((v, i) => v + (to[i] - v) * eased));
            if (t < 1) {
                raf = requestAnimationFrame(tick);
            } else {
                fromRef.current = to;
            }
        }

        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [target]);

    return vb;
}

export default function LocationSection() {
    const [stepIndex, setStepIndex] = useState(0);

    useEffect(() => {
        const id = setInterval(() => {
            setStepIndex((i) => (i + 1) % focusSteps.length);
        }, 3600);
        return () => clearInterval(id);
    }, []);

    const step = focusSteps[stepIndex];
    const viewBox = useTweenedViewBox(step.viewBox);

    return (
        <section className="w-full bg-brand-50 py-16 md:py-24 px-6 md:px-16 text-black overflow-hidden">
            <div className="max-w-5xl mx-auto">

                {/* Title & Subtitle */}
                <Reveal className="text-center mb-12">
                    <h2 className="relative text-black text-4xl md:text-5xl font-light tracking-tight">
                        Areas We Serve
                    </h2>
                    <p className="text-gray-600 mt-2 h-6 transition-all duration-500">
                        {step.label ? `Now focusing on ${step.label}` : 'Broadcasting from our Elizabeth, NJ headquarters'}
                    </p>
                </Reveal>

                {/* Globe */}
                <Reveal delay={150} className="relative w-full max-w-md mx-auto">
                    <div
                        className="relative aspect-square rounded-full overflow-hidden shadow-[0_35px_70px_-20px_rgba(30,0,51,0.45)] bg-white"
                        style={{ perspective: '1400px' }}
                    >
                        {/* Oversized relative to the circle so the plane still fully covers it after the
                            rotateY foreshortens its edges — otherwise the clip reveals a sliver of background. */}
                        <div
                            className="absolute -inset-[12%] transition-transform duration-[1400ms] ease-in-out"
                            style={{ transform: `rotateY(${step.rotate}deg) scale(${step.scale})` }}
                        >
                            <svg viewBox={viewBox.join(' ')} className="w-full h-full">
                                <rect x="-200" y="-500" width="1400" height="1400" className="fill-brand-50" />
                                {usStates.filter((state) => !step.active.includes(state.code)).map((state) => (
                                    <path
                                        key={state.code}
                                        d={state.d}
                                        className={`${SERVED.has(state.code) ? 'fill-brand-800' : 'fill-brand-100'} transition-colors duration-700`}
                                        stroke="white"
                                        strokeWidth="1"
                                        strokeLinejoin="round"
                                    />
                                ))}

                                {/* Active region rendered last, on top, with a glow so it reads as the clear focal point */}
                                {usStates.filter((state) => step.active.includes(state.code)).map((state) => (
                                    <path
                                        key={state.code}
                                        d={state.d}
                                        className="fill-brand-900 transition-colors duration-700"
                                        stroke="white"
                                        strokeWidth="1.75"
                                        strokeLinejoin="round"
                                        style={{ filter: 'drop-shadow(0 0 10px rgba(124,92,255,0.75))' }}
                                    />
                                ))}

                                {/* Coverage sweep: on the nationwide overview, a slow ring pulses out from HQ
                                    across the whole map to read as "available everywhere," not just a static view */}
                                {step.key === 'overview' && (
                                    <>
                                        <circle
                                            cx={HQ.x}
                                            cy={HQ.y}
                                            r="16"
                                            fill="none"
                                            stroke="rgba(124,92,255,0.5)"
                                            strokeWidth="2.5"
                                            vectorEffect="non-scaling-stroke"
                                            className="animate-coverage-ping"
                                            style={{ transformOrigin: `${HQ.x}px ${HQ.y}px` }}
                                        />
                                        <circle
                                            cx={HQ.x}
                                            cy={HQ.y}
                                            r="16"
                                            fill="none"
                                            stroke="rgba(124,92,255,0.5)"
                                            strokeWidth="2.5"
                                            vectorEffect="non-scaling-stroke"
                                            className="animate-coverage-ping"
                                            style={{ transformOrigin: `${HQ.x}px ${HQ.y}px`, animationDelay: '1.75s' }}
                                        />
                                    </>
                                )}

                                {/* HQ beacon */}
                                <circle cx={HQ.x} cy={HQ.y} r="9" className="fill-brand-400/50 animate-radar-ping" style={{ transformOrigin: `${HQ.x}px ${HQ.y}px` }} />
                                <circle cx={HQ.x} cy={HQ.y} r="4" fill="white" />
                            </svg>
                        </div>

                        {/* Sphere shading: fixed "light source" highlight/shadow plus a light edge
                            vignette, so the surface reads as gently curved without going too dark */}
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background: [
                                    'radial-gradient(circle at 30% 26%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 30%)',
                                    'radial-gradient(circle at 72% 80%, rgba(18,0,26,0.3) 0%, rgba(18,0,26,0) 55%)',
                                    'radial-gradient(circle, transparent 55%, rgba(18,0,26,0.3) 100%)',
                                ].join(', '),
                            }}
                        />
                        <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-brand-900/15 pointer-events-none" />
                    </div>

                    {/* Focused region label */}
                    <div className="h-8 mt-5 flex items-center justify-center">
                        <p
                            key={step.key}
                            className="text-brand-900 font-semibold text-lg tracking-tight animate-fade-in"
                        >
                            {step.label ?? 'United States'}
                        </p>
                    </div>
                </Reveal>

                {/* Nationwide caption */}
                <Reveal delay={800} className="flex items-center justify-center gap-2 -mt-1 text-gray-600 text-sm">
                    <FaFlagUsa className="text-brand-500/70" />
                    <span>...and nationwide, available on request.</span>
                </Reveal>

                {/* Legend */}
                <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-10">
                    {legend.map((region, i) => {
                        const RegionIcon = region.icon;
                        const active = stepIndex === region.step;
                        return (
                            <Reveal
                                key={region.title}
                                as="button"
                                delay={900 + i * 100}
                                onClick={() => setStepIndex(region.step)}
                                className={`group flex items-center gap-2.5 px-4 py-2.5 rounded-full border transition-all duration-300 hover:shadow-md ${
                                    active
                                        ? 'bg-brand-900 border-brand-900 text-white'
                                        : 'bg-white border-gray-200 hover:border-brand-500/40 text-gray-800'
                                }`}
                            >
                                <RegionIcon className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-brand-400' : 'text-brand-500/80'}`} />
                                <span className="text-sm font-medium whitespace-nowrap">{region.title}</span>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
