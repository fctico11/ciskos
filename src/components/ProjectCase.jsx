import Arrow from './Arrow';
import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';

function Carousel({ images, title }) {
    const [index, setIndex] = useState(0);
    const [autoPlay, setAutoPlay] = useState(true);
    const touchStartX = useRef(null);

    useEffect(() => {
        if (!autoPlay || images.length === 0) return;
        const id = setInterval(() => setIndex((prev) => (prev + 1) % images.length), 3000);
        return () => clearInterval(id);
    }, [autoPlay, images.length]);

    const goPrev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);
    const goNext = () => setIndex((prev) => (prev + 1) % images.length);

    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
    };
    const handleTouchEnd = (e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (delta > 40) goPrev();
        if (delta < -40) goNext();
        touchStartX.current = null;
    };

    return (
        <>
            <div
                className="relative w-full max-w-[1100px] h-[220px] sm:h-[280px] md:h-[330px] lg:h-[380px] xl:h-[420px] rounded-xl overflow-hidden shadow-lg"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                {images.map((img, i) => (
                    <img
                        key={img.name}
                        src={img.src}
                        alt={`${title} — installation photo ${i + 1}`}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
                        draggable="false"
                    />
                ))}
            </div>

            <div className="text-center mt-3 text-gray-700">
                {index + 1} of {images.length}
            </div>

            <div className="flex justify-center items-center gap-6 mt-3 md:mt-4 mb-3 md:mb-8">
                <button
                    onClick={goPrev}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white shadow hover:bg-brand-600 hover:text-white transition-all duration-300"
                    aria-label="Previous photo"
                >
                    <Arrow direction="left" />
                </button>
                <button
                    onClick={() => setAutoPlay((v) => !v)}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white shadow hover:bg-brand-600 hover:text-white transition-all duration-300"
                    aria-label={autoPlay ? 'Pause slideshow' : 'Play slideshow'}
                >
                    {autoPlay ? '❚❚' : '▶'}
                </button>
                <button
                    onClick={goNext}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white shadow hover:bg-brand-600 hover:text-white transition-all duration-300"
                    aria-label="Next photo"
                >
                    <Arrow direction="right" />
                </button>
            </div>
        </>
    );
}

export default function ProjectCase({ project, images, imageSide }) {
    const { slug, title, location, summary, virtualTourUrl, detailSections } = project;
    const carouselOnLeft = imageSide === 'left';

    const media = (
        <div className={`flex flex-col w-full ${carouselOnLeft ? 'md:pr-10' : 'md:pl-10'}`}>
            <div className="mb-5 inline-block">
                <h2 className="flex items-center gap-3">
                    <span className="text-black text-3xl md:text-4xl lg:text-5xl font-light">{title}</span>
                    <span className="text-gray-400 text-base md:text-lg leading-none">•</span>
                    <span className="text-gray-500 text-sm md:text-base font-light">{location}</span>
                </h2>
                <div className="mt-2 h-[3px] bg-brand-600 w-full rounded-full" />
            </div>

            <div className="flex flex-col md:flex-row md:items-center gap-3 mb-6 max-w-xl">
                <p className="text-gray-600 text-base md:text-lg m-0">{summary}</p>
                {virtualTourUrl && (
                    <a
                        href={virtualTourUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-4 py-1.5 text-xs font-medium text-white rounded-full bg-brand-500 shadow-md shrink-0 self-start w-auto hover:shadow-[0_0_14px_theme(colors.brand.400)] transition-all duration-300"
                    >
                        Take Virtual Tour
                    </a>
                )}
            </div>

            <Carousel images={images} title={title} />
        </div>
    );

    const specs = (
        <div className={`text-gray-800 ${carouselOnLeft ? 'md:pl-8' : 'md:pr-8'}`}>
            {detailSections.map((section) => (
                <div key={section.heading}>
                    <h3 className="text-2xl font-semibold mb-4 text-black">{section.heading}</h3>
                    <ul className="list-disc ml-6 mb-8 leading-relaxed">
                        {section.items.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );

    return (
        <Reveal
            as="div"
            id={slug}
            className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-start scroll-mt-24"
        >
            {carouselOnLeft ? (
                <>
                    {media}
                    {specs}
                </>
            ) : (
                <>
                    <div className="order-2 md:order-1">{specs}</div>
                    <div className="order-1 md:order-2">{media}</div>
                </>
            )}
        </Reveal>
    );
}
