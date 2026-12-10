import Arrow from './Arrow';
import { useState } from 'react';

const testimonials = [
    {
        quote:
            "Ciskos handled our full floor installation with zero disruption to our team. Their crew was punctual, organized, and extremely detail-oriented from offload to final walk-through.",
        name: "Alex R.",
        role: "Project Manager",
        company: "NYC Tech Client",
    },
    {
        quote:
            "From field dimensions to punch list, Ciskos stayed locked in with our timelines and standards. They’re the kind of partner you can trust with dealer-level clients.",
        name: "Jordan M.",
        role: "Account Executive",
        company: "Office Furniture Dealer",
    },
    {
        quote:
            "The crew was professional, efficient, and respectful of our space. Our private offices, workstations, and conference rooms all came together exactly as planned.",
        name: "Taylor S.",
        role: "Operations Director",
        company: "Corporate Office",
    },
];

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);

    const handlePrev = () => {
        setActiveIndex((prev) =>
            prev === 0 ? testimonials.length - 1 : prev - 1
        );
    };

    const handleNext = () => {
        setActiveIndex((prev) =>
            prev === testimonials.length - 1 ? 0 : prev + 1
        );
    };

    return (
        <section id="client-testimonials" aria-labelledby="client-perspectives" className="scroll-mt-16 bg-[#2b2133] px-5 py-10 text-brand-50 sm:px-6 md:px-12 md:py-20">
            <div className="mx-auto max-w-5xl">
                <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#bea4cc]/30 pb-2 md:mb-9">
                    <h2 id="client-perspectives" className="mb-0 text-xs font-semibold uppercase tracking-[0.16em] text-brand-100">
                        In our clients’ words
                    </h2>
                    <div className="flex shrink-0 items-center">
                        {testimonials.map((entry, index) => (
                            <button
                                key={entry.name}
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                className="group grid h-11 w-9 place-items-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-100 sm:w-11"
                                aria-label={`Go to testimonial ${index + 1}`}
                                aria-current={index === activeIndex ? 'true' : undefined}
                            >
                                <span aria-hidden="true" className={`h-0.5 w-6 origin-left motion-safe:transition-transform ${index === activeIndex ? 'bg-[#e1c6f3] scale-x-100' : 'bg-white/35 scale-x-75 group-hover:scale-x-100'}`} />
                            </button>
                        ))}
                    </div>
                </div>

                <div className="home-quote-scroll grid" aria-live="polite">
                    {testimonials.map((entry, index) => (
                        <figure key={entry.name} aria-hidden={index !== activeIndex} className={`col-start-1 row-start-1 flex flex-col justify-between ${index !== activeIndex ? 'invisible' : 'motion-safe:animate-[testimonial-settle_420ms_ease-out]'}`}>
                            <blockquote>
                                <p className="mb-0 max-w-[43ch] font-serif text-[clamp(1.5rem,3.2vw,3rem)] font-normal leading-[1.2] tracking-[-0.025em] text-white">
                                    <span className="text-[#e1c6f3]">“</span>{entry.quote}<span className="text-[#e1c6f3]">”</span>
                                </p>
                            </blockquote>
                            <figcaption className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm md:mt-10">
                                <span className="font-semibold text-white">{entry.name}</span>
                                <span className="text-brand-100/80">{entry.role} · {entry.company}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>

                <div className="mt-5 flex items-center justify-end gap-2 border-t border-white/15 pt-3">
                    <button type="button" onClick={handlePrev} aria-label="Previous testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-xl text-brand-100 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-100">
                        <Arrow direction="left" />
                    </button>
                    <button type="button" onClick={handleNext} aria-label="Next testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-xl text-brand-100 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-100">
                        <Arrow direction="right" />
                    </button>
                </div>
            </div>
        </section>
    );
}
