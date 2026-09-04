import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import livingWallCloseup from '../assets/projects/IMG_1133.webp';
import breakoutLounge from '../assets/projects/IMG_1145.webp';
import glassCorridor from '../assets/projects/breathewall2.webp';
import onSiteInstall from '../assets/projects/Breathewall.webp';
import clariantReception from '../assets/projects/IMG_1141.webp';
import tmaConferenceRoom from '../assets/projects/TMAPrivateOffice.webp';

const photos = [
  {
    src: livingWallCloseup,
    caption: 'Living wall installation — closeup',
    span: 'row-span-2',
  },
  {
    src: breakoutLounge,
    caption: 'Breakout & collaboration lounge',
    span: 'col-span-2',
  },
  {
    src: glassCorridor,
    caption: 'Glass-front office corridor',
  },
  {
    src: onSiteInstall,
    caption: 'On-site during installation',
    span: 'row-span-2',
  },
  {
    src: clariantReception,
    caption: 'Clariant — reception & welcome wall',
    to: '/projects#clariant',
  },
  {
    src: tmaConferenceRoom,
    caption: 'Ted Moudis Associates — private conference room',
    to: '/projects#ted-moudis',
  },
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
          {photos.map((photo, idx) => {
            const Wrapper = photo.to ? Link : 'div';
            return (
              <Reveal
                key={photo.caption}
                as="div"
                delay={idx * 60}
                className={`group relative rounded-xl overflow-hidden ${photo.span || ''}`}
              >
                <Wrapper
                  {...(photo.to ? { to: photo.to, className: 'no-underline-hover after:hidden block w-full h-full' } : { className: 'block w-full h-full' })}
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-white text-sm font-medium">{photo.caption}</p>
                    {photo.to && (
                      <span className="text-white/70 text-xs inline-flex items-center gap-1 mt-0.5">
                        See the project <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                      </span>
                    )}
                  </div>
                </Wrapper>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
