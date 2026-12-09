import { useEffect, useRef, useState } from 'react';
import './CredibilityStrip.css';

const credentials = [
    { label: 'Years of experience', value: '34', suffix: '+' },
    { label: 'Warehouse space', value: '60,000', suffix: ' sq ft' },
    { label: 'Based in New Jersey', value: 'Tri-State' },
    { label: 'Available upon request', value: 'Nationwide' },
];

export default function CredibilityStrip() {
    const strip = useRef(null);
    const [entered, setEntered] = useState(false);

    useEffect(() => {
        if (!('IntersectionObserver' in window)) {
            setEntered(true);
            return;
        }
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setEntered(true);
                observer.disconnect();
            }
        }, { threshold: 0.12 });
        observer.observe(strip.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="at-a-glance" ref={strip} data-entered={entered} aria-label="Ciskos at a glance" className="home-stats relative scroll-mt-16 border-b border-[#b89dc6] bg-[#e7d8ef] md:border-0 md:bg-[#34263e] md:px-8 lg:px-12">
            <div className="overflow-clip">
                <dl className="home-stats-track relative mx-auto flex w-max motion-safe:max-md:animate-[home-stats-marquee_24s_linear_infinite] max-md:motion-reduce:grid max-md:motion-reduce:w-full max-md:motion-reduce:grid-cols-2 md:grid md:w-full md:max-w-7xl md:grid-cols-4">
                    {[false, true].flatMap((duplicate) => credentials.map(({ label, value, suffix }, index) => (
                        <div key={label + duplicate} aria-hidden={duplicate || undefined} style={{ '--stat-delay': `${index * 180}ms` }} className={`home-stat relative flex w-[clamp(11.75rem,48vw,14rem)] shrink-0 flex-col px-4 pb-6 pt-4 motion-reduce:w-auto md:w-auto md:px-0 md:pb-7 md:pr-2 md:pt-9 lg:pb-9 lg:pt-11 ${duplicate ? 'motion-reduce:hidden md:hidden' : ''}`}>
                            <dt className="order-last mt-1.5 font-mono text-[10px] font-medium uppercase leading-snug tracking-[0.05em] text-[#5a3d69] md:mt-2 md:text-[11px] md:font-normal md:tracking-[0.08em] md:text-[#e0cced]">{label}</dt>
                            <dd className="whitespace-nowrap text-[clamp(1.65rem,7vw,2.15rem)] font-medium leading-none tracking-[-0.055em] text-[#322038] tabular-nums md:text-[clamp(1.8rem,3.5vw,3.4rem)] md:text-[#fffaf1]">
                                {value}{suffix && <span className="text-[0.57em] tracking-tight text-[#6b467d] md:text-[#ddc6ef]">{suffix}</span>}
                            </dd>
                        </div>
                    )))}
                </dl>
            </div>
        </section>
    );
}
