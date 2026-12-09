import logoData from '../helpers/getLogoData';
import Reveal from './Reveal';

export default function LogoCarousel() {
    return (
        <section id="manufacturer-systems" aria-labelledby="manufacturer-title" className="scroll-mt-16 bg-[#fbfaf7] px-6 py-9 md:px-12 md:py-14">
            <div className="mx-auto max-w-7xl">
                <h2 id="manufacturer-title" className="mb-5 text-2xl font-medium tracking-tight text-brand-950 md:text-4xl">Manufacturer <span className="font-serif font-normal italic text-[#543865]">systems we install</span></h2>
                <ul className="grid grid-cols-4 gap-px border border-[#ddd2df] bg-[#ddd2df] md:grid-cols-8" role="list">
                    {logoData.map(({ src, alt }, index) => (
                        <Reveal as="li" key={src} delay={(index % 8) * 55} className="bg-[#fbfaf7] motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!transition-none">
                            <div className="group flex h-16 items-center justify-center px-2 transition-colors hover:bg-[#eee4f0] md:h-20 motion-reduce:transition-none">
                                <img src={src} alt={alt} loading="lazy" decoding="async" className="h-12 w-full max-w-24 object-contain grayscale group-hover:grayscale-0 motion-safe:transition-[filter,transform] motion-safe:duration-300 motion-safe:group-hover:scale-105 md:h-14" />
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    );
}
