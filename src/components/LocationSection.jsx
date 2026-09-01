import { FaCity, FaMountain, FaWater, FaFlagUsa } from 'react-icons/fa';
import Reveal from './Reveal';

const regions = [
    { icon: FaCity, title: "Tri-State Area", desc: "New Jersey, New York, Connecticut" },
    { icon: FaMountain, title: "Pennsylvania", desc: "All major cities and surrounding areas" },
    { icon: FaWater, title: "Maryland", desc: "Full coverage of Maryland regions" },
    { icon: FaFlagUsa, title: "USA Wide", desc: "Available nationwide upon request" },
];

export default function LocationSection() {
    return (
        <section className="w-full bg-brand-50 py-12 px-6 md:px-16 text-black">
            <div className="max-w-5xl mx-auto">

                {/* Title & Subtitle */}
                <Reveal className="text-center mb-10">
                    <h2 className="relative text-black text-4xl md:text-5xl font-light tracking-tight ">
                        Areas We Serve
                    </h2>
                    <p className="text-gray-600 mt-1">Covering the Northeast and more</p>
                </Reveal>

                {/* Region List */}
                <div className="space-y-6">
                    {regions.map((region, i) => {
                        const RegionIcon = region.icon;
                        return (
                            <Reveal
                                key={region.title}
                                delay={i * 150}
                                className="flex items-center justify-between space-x-4 border-b border-gray-200 pb-4 group"
                            >
                                <div className="flex items-center space-x-3">
                                    <div
                                        className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center
                                            transition-colors duration-300 group-hover:bg-brand-100"
                                    >
                                        <RegionIcon className="w-5 h-5 text-brand-500/80" />
                                    </div>
                                    <h3 className="text-black text-base md:text-lg font-medium relative after:block after:h-0.5 after:bg-brand-500 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                                        {region.title}
                                    </h3>
                                </div>
                                <p className="text-gray-500 text-sm md:text-base text-right max-w-xs">
                                    {region.desc}
                                </p>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
