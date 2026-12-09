
import { Link } from "react-router-dom";

export default function Cta({ variant = 'default' }) {
    const isHome = variant === 'home';

    return (
        <section className={`w-full overflow-hidden text-black ${isHome
            ? 'border-t border-brand-900/15 bg-gradient-to-br from-[#fbfaf8] via-[#f6f3f0] to-brand-100/55 px-5 pb-14 pt-11 sm:px-6 md:px-12 md:py-20'
            : 'bg-white px-6 py-12 md:px-16 md:py-24'
        }`}>
            <div className={`mx-auto flex max-w-5xl flex-col items-center justify-center md:flex-row md:gap-16 ${isHome ? 'gap-7' : 'gap-12'}`}>

                {/* Left Side: Text */}
                <div className={`w-full text-center md:flex-1 md:text-left ${isHome ? 'home-contact-copy space-y-4 md:space-y-7' : 'space-y-8'}`}>
                    <h2 className={`font-light leading-[1.1] tracking-tighter text-black md:text-7xl ${isHome ? 'text-[clamp(2.25rem,10vw,3.25rem)]' : 'text-5xl'}`}>
                        <span className="inline-block animate-slide-up" style={{ animationDelay: '0ms' }}>Ready to</span> <br className="hidden md:block" />
                        <span className="inline-block text-brand-500 font-normal animate-slide-up" style={{ animationDelay: '100ms' }}>transform</span>{' '}
                        <span className="inline-block animate-slide-up" style={{ animationDelay: '200ms' }}>
                            your space?
                        </span>
                    </h2>
                    <p className={`mx-auto max-w-xl animate-fade-in font-light leading-relaxed delay-400 md:mx-0 md:text-xl ${isHome ? 'mb-0 text-base text-gray-600' : 'text-lg text-gray-500'}`}>
                        From complex installations to seamless relocations, we bring precision and care to every square foot of your office.
                    </p>
                </div>

                {/* Right Side: Big Circular Button */}
                <div className={`flex w-full justify-center md:w-auto ${isHome ? 'home-contact-button' : ''}`}>
                    <Link
                        to="/contact"
                        className={`no-underline-hover group relative z-10 flex flex-col items-center justify-center rounded-full bg-brand-500 text-white shadow-2xl transition-all duration-500 hover:rotate-3 hover:scale-105 hover:shadow-[0_20px_50px_rgba(54,31,148,0.3)] md:h-64 md:w-64 ${isHome ? 'h-36 w-36 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600 sm:h-44 sm:w-44' : 'h-48 w-48'}`}
                    >
                        <span className={`mb-2 font-medium tracking-wide md:text-2xl ${isHome ? 'text-base sm:text-xl' : 'text-xl'}`}>Get in Touch</span>

                        {/* Arrow Icon */}
                        <svg
                            className="w-8 h-8 md:w-10 md:h-10 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" transform="rotate(-45 12 12)" />
                        </svg>

                        {/* Continuous Pulse Glow */}
                        <div className="absolute inset-0 rounded-full bg-brand-500 opacity-40 blur-2xl animate-pulse -z-20" />

                        {/* Ripple/Pulse Effect behind */}
                        <div className="absolute inset-0 rounded-full border border-brand-500/30 scale-110 group-hover:scale-125 transition-transform duration-700 ease-out -z-10" />
                        <div className="absolute inset-0 rounded-full border border-brand-500/10 scale-125 group-hover:scale-150 transition-transform duration-1000 ease-out -z-10" />
                    </Link>
                </div>

            </div>
        </section>
    );
}
