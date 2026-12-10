import Arrow from './Arrow';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import corridorPhoto from '../assets/projects/clariant/hallway.webp';
import './ProjectManagement.css';

const phases = [
    ['Site verification', 'We check field dimensions against manufacturer drawings before furniture arrives.'],
    ['Receiving & delivery', 'Our warehouse team inspects and stores incoming product. Our fleet coordinates deliveries with building management.'],
    ['Installation & closeout', 'Our crews install to manufacturer specifications, walk the finished space with your team and resolve punch-list items.'],
];

// Perspective lines traced from the Clariant corridor photograph, in a 480 × 266 frame.
const corridorOutline = [
    'M59 0 L127 113 L127 137 L64 266 M63 0 L130 113 L130 136 L69 266',
    'M95 61 V198 M98 65 V191 M110 87 V165 M114 93 V157 M121 105 V145',
    'M56 0 V266 M62 0 V266 M69 18 V247 M0 50 L57 54 L95 74',
    'M0 234 L55 210 M9 229 V21 M129 112 L167 108 M129 137 L167 136',
    'M167 108 L310 0 M168 112 L319 0 M168 137 L316 266',
    'M169 106 V139 M177 101 V146 M188 94 V157 M195 90 V164 M208 79 V178',
    'M224 68 V193 L230 195 L245 192 V48 M229 63 V194 M245 49 V204 L285 244',
    'M249 48 V198 L282 229 M286 19 V245 M289 17 V247',
    'M342 0 V266 M352 0 V266 M360 0 V266 M392 0 L453 38 L480 29 M453 38 V176',
    'M362 82 L453 100 M362 212 L426 188 M361 266 L422 225',
    'M418 207 Q425 199 440 201 L480 209 M419 208 L480 230 M425 216 L428 260 M461 225 L464 266',
];
const corridorDetails = [
    'M116 0 L135 110 M182 0 L147 110 M248 0 L158 109 M304 0 L166 110',
    'M71 16 L279 21 M84 41 L251 45 M99 67 L216 70 M111 87 L193 88 M120 101 L177 102',
    'M143 30 l8 1 -2 2 -7 -1 z M253 13 l7 -6 5 1 -8 8 z M205 56 l5 -3 2 1 -4 3 z',
    'M234 144 l3 -1 v6 l-3 1 z M366 170 l4 -2 v13 l-4 1 z M148 137 v-15 h9 v15',
    'M5 207 L12 181 L43 175 L42 194 L14 201 M14 201 L8 223 M40 195 L49 213',
    'M429 203 V185 Q430 180 449 176 L458 195 L480 200',
];

function CorridorComparison() {
    const canvasRef = useRef(null);
    const frameRef = useRef(null);
    const [photoReady, setPhotoReady] = useState(false);
    const [view, setView] = useState(() => (
        'IntersectionObserver' in window && window.matchMedia('(prefers-reduced-motion: no-preference)').matches
            ? 'preview'
            : 'installed'
    ));

    useEffect(() => {
        const context = canvasRef.current.getContext('2d');
        if (!context) return;
        context.setTransform(2, 0, 0, 2, 0, 0);
        context.clearRect(0, 0, 480, 266);
        context.lineJoin = 'round';
        context.strokeStyle = '#e0d9ff';
        context.lineWidth = 0.9;
        context.stroke(new Path2D(corridorOutline.join(' ')));
        context.strokeStyle = '#a69fc9';
        context.lineWidth = 0.55;
        context.stroke(new Path2D(corridorDetails.join(' ')));
    }, []);

    useEffect(() => {
        if (!photoReady || view !== 'preview') return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setView('reveal');
                observer.disconnect();
            }
        }, { threshold: 0.25 });
        observer.observe(frameRef.current);
        return () => observer.disconnect();
    }, [photoReady, view]);

    const showingStudy = view === 'study' || view === 'preview';
    return (
        <figure className="min-w-0 self-center lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div ref={frameRef} className="management-frame" data-view={view}>
                <img src={corridorPhoto} alt="A corridor at Clariant with glass offices on one side and modular wall panels on the other." fetchPriority="low" width="1500" height="830" onLoad={() => setPhotoReady(true)} className="absolute inset-0 h-full w-full object-cover" />
                <div className="management-study" aria-hidden="true">
                    <canvas ref={canvasRef} width="960" height="532" />
                </div>
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[#cbc6cf] py-3">
                <div>
                    <span className="block text-base font-semibold leading-tight text-brand-950">Clariant</span>
                    <span className="text-xs text-neutral-600">New Providence, NJ</span>
                </div>
                <div role="group" aria-label="Corridor view" className="flex">
                    {[['study', 'Line study'], ['installed', 'Installed']].map(([value, label]) => (
                        <button key={value} type="button" aria-pressed={value === (showingStudy ? 'study' : 'installed')} onClick={() => setView(value)} className="management-view min-h-11 px-3 text-xs font-semibold">
                            {label}
                        </button>
                    ))}
                </div>
            </figcaption>
        </figure>
    );
}

export default function ProjectManagement() {
    return (
        <section id="project-management" aria-labelledby="management-title" className="scroll-mt-16 bg-[#f4f2ee] px-5 py-11 text-brand-950 sm:px-6 md:px-12 md:py-20">
            <div className="mx-auto grid max-w-7xl gap-y-7 lg:grid-cols-[minmax(0,0.83fr)_minmax(0,1.17fr)] lg:gap-x-16 xl:gap-x-24">
                <header>
                    <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.15em] text-[#624581]">Project management</p>
                    <h2 id="management-title" className="mb-0 text-[clamp(2.25rem,3.65vw,3.55rem)] font-medium leading-[1.02] tracking-[-0.05em] text-brand-950">
                        From field measure<br />
                        <span className="font-serif font-normal italic text-[#543865]">to final walkthrough.</span>
                    </h2>
                </header>
                <CorridorComparison />
                <div className="lg:col-start-1 lg:row-start-2">
                    <ol className="relative border-l border-[#c4b4ce] pl-5">
                        {phases.map(([title, detail]) => (
                            <li key={title} className="relative mb-5 max-w-lg last:mb-0 before:absolute before:-left-[1.5rem] before:top-2 before:h-[7px] before:w-[7px] before:bg-[#75538d]">
                                <h3 className="mb-1 text-base font-semibold leading-tight text-brand-950">{title}</h3>
                                <p className="mb-0 text-sm leading-relaxed text-neutral-700">{detail}</p>
                            </li>
                        ))}
                    </ol>
                    <Link to="/about" className="no-underline-hover mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#543865] hover:underline">
                        About Ciskos <span aria-hidden="true"><Arrow direction="up-right" /></span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
