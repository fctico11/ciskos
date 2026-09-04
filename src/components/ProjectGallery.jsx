import Reveal from './Reveal';
import conference1 from '../assets/projects/misc/conference1.webp';
import conference2 from '../assets/projects/misc/conference2.webp';
import glassfront1 from '../assets/projects/misc/glassfront1.webp';
import po1 from '../assets/projects/misc/po1.webp';
import po2 from '../assets/projects/misc/po2.webp';
import po4 from '../assets/projects/misc/po4.webp';
import po5 from '../assets/projects/misc/po5.webp';
import po7 from '../assets/projects/misc/po7.webp';
import ws1 from '../assets/projects/misc/ws1.webp';
import ws2 from '../assets/projects/misc/ws2.webp';
import ws3 from '../assets/projects/misc/ws3.webp';

const photos = [
  { src: conference1, caption: 'Conference room' },
  { src: conference2, caption: 'Boardroom seating for twelve', span: 'col-span-2' },
  { src: glassfront1, caption: 'Glass-front conference room' },
  { src: po1, caption: 'Private office' },
  { src: po2, caption: 'Private office with wall-mounted storage' },
  { src: ws1, caption: 'Open workstation neighborhood' },
  { src: po4, caption: 'Private office' },
  { src: po5, caption: 'Private office — height-adjustable desk' },
  { src: po7, caption: 'Executive private office' },
  { src: ws3, caption: 'Open workstations, glass-topped panels', span: 'col-span-2' },
  { src: ws2, caption: 'Open workstation neighborhood' },
];

export default function ProjectGallery() {
  return (
    <section className="w-full py-16 md:py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-light text-black">More From Our Work</h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            A closer look at other spaces we've helped bring to life.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-flow-dense gap-4 auto-rows-[160px] md:auto-rows-[220px]">
          {photos.map((photo, idx) => (
            <Reveal
              key={photo.caption + idx}
              delay={idx * 60}
              className={`group relative rounded-xl overflow-hidden ${photo.span || ''}`}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-white text-sm font-medium">{photo.caption}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
