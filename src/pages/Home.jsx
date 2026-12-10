import Arrow from '../components/Arrow';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import heroBg from '../assets/CiskoHeader.webp';
import logo from '../assets/whiteLogoCropped.webp';
import ServicesSection from '../components/ServicesSection';
import LocationSection from '../components/LocationSection';
import LogoCarousel from '../components/LogoCarousel';
import ProjectsPreview from '../components/ProjectsPreview';
import CredibilityStrip from '../components/CredibilityStrip';
import ProjectManagement from '../components/ProjectManagement';
import Testimonials from '../components/Testimonials';
import Cta from '../components/Cta';

const lightButton = 'no-underline-hover inline-flex min-h-12 items-center justify-center gap-2 bg-white px-3 py-3 text-sm font-semibold text-brand-950 hover:bg-brand-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:gap-4 sm:px-5';

export default function Home() {
    const { hash } = useLocation();
    useEffect(() => {
        if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
    }, [hash]);

    return (
        <>
            <Helmet>
                <title>Ciskos | Office Furniture Experts</title>
                <meta name="description" content="Ciskos specializes in professional office furniture installation, relocation, and glass systems across the Tri-State and beyond." />
                <meta property="og:title" content="Ciskos | Office Furniture Experts" />
                <meta property="og:description" content="We provide end-to-end installation and logistics for modern office systems in NJ, NY, PA and more." />
                <meta property="og:type" content="website" />
            </Helmet>

            <section className="relative isolate grid min-h-[min(37rem,70svh)] bg-brand-950 px-5 sm:px-6 md:flex md:min-h-[min(48rem,90svh)] md:items-end md:px-12 md:pb-20 md:pt-28">
                <img src={heroBg} alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(165deg,rgba(15,9,20,0.18),rgba(15,9,20,0.43)_38%,rgba(15,9,20,0.53)_68%,rgba(15,9,20,0.14))] md:bg-[linear-gradient(180deg,rgba(15,9,20,0.82),transparent_32%,rgba(15,9,20,0.85)),linear-gradient(90deg,rgba(15,9,20,0.72),transparent)]" />
                <div className="home-hero-content mx-auto w-full max-w-7xl">
                    <img src={logo} alt="Ciskos" className="mb-5 hidden w-24 md:block" />
                    <div className="home-hero-copy">
                        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-white md:text-xs md:tracking-[0.18em] md:text-white/90">Commercial furniture installation</p>
                        <h1 className="mb-5 text-[clamp(2.625rem,12vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.055em] text-white md:mb-6 md:text-[clamp(4rem,7.5vw,7.5rem)]">
                            Full-floor office<br />installations.
                        </h1>
                        <p className="mb-0 max-w-[38ch] text-pretty text-base text-white md:mb-7 md:max-w-lg md:text-wrap md:text-xl md:text-white/90">
                            We coordinate furniture, architectural walls and site logistics for dealers and workplace project teams.
                        </p>
                    </div>
                    <div className="row-start-3 mx-auto mt-[clamp(1rem,4svh,2.5rem)] grid w-full max-w-[22rem] grid-cols-2 self-start justify-center gap-2.5 sm:flex sm:max-w-none sm:flex-wrap sm:gap-3 md:mx-0 md:mt-0 md:justify-start">
                        <a href="#featured-projects" className={lightButton}>View our work <span aria-hidden="true"><Arrow direction="down" /></span></a>
                        <Link to="/contact" className="no-underline-hover inline-flex min-h-12 items-center justify-center border border-white/70 bg-black/20 px-3 py-3 text-sm font-semibold text-white hover:bg-white hover:text-brand-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-5">
                            Request a quote
                        </Link>
                    </div>
                </div>
            </section>

            <CredibilityStrip />

            <ProjectsPreview />
            <ServicesSection />
            <LogoCarousel />

            <ProjectManagement />

            <LocationSection />
            <Testimonials />

            <Cta variant="home" />
        </>
    );
}
