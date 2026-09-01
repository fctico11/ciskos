import { Link, useNavigate } from 'react-router-dom';
import Reveal from './Reveal';
import { projects } from '../data/projects';

export default function ProjectsPreview() {
    const navigate = useNavigate();

    return (
        <section className="w-full bg-white py-16 px-6 md:px-16 text-black">
            <div className="max-w-6xl mx-auto">

                {/* Title & Subtitle */}
                <Reveal className="text-center mb-12">
                    <h2 className="text-black text-4xl md:text-5xl font-light tracking-tight">Finished Projects</h2>
                    <p className="text-gray-600 mt-3 text-base md:text-lg">
                        See a few of the projects we've helped bring to life — from complete floors to unique custom installs.
                    </p>
                </Reveal>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                    {projects.map((project, index) => (
                        <Reveal
                            as="div"
                            key={project.slug}
                            delay={index * 150}
                            onClick={() => navigate(`/projects#${project.slug}`)}
                            className="group cursor-pointer relative rounded-xl overflow-hidden shadow-md border border-brand-500/20
                                hover:shadow-brand-400/40 hover:shadow-lg hover:-translate-y-1"
                        >
                            {/* IMAGE WRAPPER (to hold overlay) */}
                            <div className="relative w-full h-64 md:h-80 overflow-hidden">
                                <img
                                    src={project.heroImage}
                                    alt={`${project.title} — ${project.location}`}
                                    className="w-full h-full object-cover object-center transform group-hover:scale-105 group-hover:rotate-1 transition-transform duration-500 ease-out"
                                />

                                <div
                                    className="
                                        absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100
                                        flex items-center justify-center text-white text-sm text-center px-4
                                        transition-opacity duration-300 ease-out
                                    "
                                >
                                    Read more about this project and other projects
                                </div>
                            </div>

                            {/* TEXT BLOCK */}
                            <div className="p-5 bg-brand-50 rounded-b-xl border-t border-gray-200 pb-14">
                                <h3 className="text-lg md:text-xl font-semibold text-brand-900 mb-1">
                                    {project.title} <span className="text-gray-500 font-normal text-base">— {project.location}</span>
                                </h3>
                                <p className="text-sm text-gray-700">{project.summary}</p>

                                {project.virtualTourUrl && (
                                    <a
                                        href={project.virtualTourUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="
                                            no-underline-hover after:hidden
                                            absolute bottom-4 left-1/2 -translate-x-1/2
                                            px-4 py-1.5 text-sm font-medium text-white rounded-full
                                            bg-brand-500 shadow-md
                                            hover:shadow-[0_0_16px_theme(colors.brand.400)]
                                            hover:bg-brand-500
                                            transition-all duration-300
                                        "
                                        style={{ textDecoration: 'none' }}
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        Take Virtual Tour
                                    </a>
                                )}
                            </div>
                        </Reveal>
                    ))}
                </div>

                {/* Footer Button */}
                <Reveal className="flex justify-center">
                    <Link
                        to="/projects"
                        className="relative overflow-hidden px-8 py-3 rounded-full border border-black text-black font-light tracking-wide no-underline
                            transition-all duration-300 backdrop-blur-md bg-black/5 hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.2)]
                            before:absolute before:inset-0 before:bg-gradient-to-r before:from-black/10 before:to-transparent before:opacity-0
                            hover:before:opacity-100 before:transition-opacity before:duration-500"
                        style={{ textDecoration: 'none' }}
                    >
                        See More Projects →
                    </Link>
                </Reveal>

            </div>
        </section>
    );
}
