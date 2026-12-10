import Arrow from './Arrow';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import './ProjectsPreview.css';

const projectHighlights = {
    clariant: {
        scope: 'Lab and office buildout with 955+ linear feet of DIRTT walls, 305 feet of millwork, switch glass and integrated AV.',
        facts: [['Lab & office area', '14,600 sq ft'], ['Build duration', '5 weeks']],
    },
    'ted-moudis': {
        scope: 'A full-floor workplace in the Chrysler Building. Our crews installed Innovant benching, custom booth seating and conference furniture for the architecture firm.',
        facts: [['Full-floor area', '23,000 RSF'], ['Completed', 'Sept 2024']],
    },
};

export default function ProjectsPreview() {
    const caseList = useRef(null);

    useEffect(() => {
        if (!('IntersectionObserver' in window)) return;
        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    entry.target.dataset.seen = 'true';
                    observer.unobserve(entry.target);
                }
            }
        }, { threshold: 0.12 });
        for (const article of caseList.current.children) observer.observe(article);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="featured-projects" aria-labelledby="selected-installations" className="scroll-mt-16 bg-[#fbfaf7] px-5 py-11 sm:px-6 md:px-12 md:py-20">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 md:mb-12">
                    <h2 id="selected-installations" className="mb-0 text-4xl font-medium tracking-tight text-brand-950 md:text-6xl">Selected <span className="font-serif font-normal italic text-[#543865]">Installations</span></h2>
                    <Link to="/projects" className="installation-link no-underline-hover border-b border-brand-900/35 pb-1 text-sm font-semibold text-brand-900 hover:border-brand-900">
                        All projects <span aria-hidden="true"><Arrow direction="up-right" /></span>
                    </Link>
                </div>
                <div ref={caseList} className="space-y-10 md:space-y-14">
                    {projects.map((project) => {
                        const preview = projectHighlights[project.slug];
                        const destination = `/projects#${project.slug}`;
                        return (
                            <article key={project.slug} className="selected-installation group relative grid items-center gap-5 pt-5 md:grid-cols-12 md:gap-8 md:pt-8 lg:gap-12">
                                <Link to={destination} aria-label={`View the ${project.title} installation`} className="installation-print no-underline-hover relative block p-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800 md:col-span-7 md:p-2 md:group-even:order-2">
                                    <span className="installation-image block aspect-[3/2] overflow-hidden bg-brand-50">
                                        <img src={project.heroImage} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                                    </span>
                                </Link>
                                <div className="md:col-span-5">
                                    <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#65536b]">{project.location}</p>
                                    <h3 className="mb-3 text-[clamp(2rem,4vw,3.75rem)] font-medium leading-[1.03] tracking-[-0.045em] text-brand-950">{project.title}</h3>
                                    <p className="mb-5 max-w-lg text-base leading-relaxed text-neutral-700">{preview?.scope ?? project.summary}</p>
                                    {preview && (
                                        <dl className="installation-facts mb-5 grid grid-cols-2 gap-x-3 border-y border-[#d2c9d3] py-4">
                                            {preview.facts.map(([label, value]) => (
                                                <div key={label} className="flex flex-col">
                                                    <dt className="order-last mt-1 text-xs text-neutral-600">{label}</dt>
                                                    <dd className="text-[clamp(1.25rem,2.3vw,2rem)] font-medium leading-tight tracking-tight text-[#49344f] tabular-nums">{value}</dd>
                                                </div>
                                            ))}
                                        </dl>
                                    )}
                                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                                        <Link to={destination} aria-label={`Read the ${project.title} case study`} className="installation-link no-underline-hover inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-900 hover:underline">
                                            View case study <span aria-hidden="true"><Arrow direction="right" /></span>
                                        </Link>
                                        {project.virtualTourUrl && (
                                            <a href={project.virtualTourUrl} target="_blank" rel="noopener noreferrer" className="installation-link no-underline-hover inline-flex min-h-11 items-center gap-2 text-sm text-neutral-700 hover:underline">
                                                Virtual tour <span aria-hidden="true"><Arrow direction="up-right" /></span>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
