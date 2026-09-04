import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Cta from '../components/Cta';
import ProjectCase from '../components/ProjectCase';
import ProjectGallery from '../components/ProjectGallery';
import { projects, orderImages } from '../data/projects';

// Auto-import all images per project folder (glob paths must stay literal for Vite)
const clariantImagesGlob = import.meta.glob('../assets/projects/clariant/*.webp', { eager: true });
const tmaImagesGlob = import.meta.glob('../assets/projects/tma/*.webp', { eager: true });

const imagesByFolder = {
  clariant: clariantImagesGlob,
  tma: tmaImagesGlob,
};

function resolveImages(imageFolder, priority) {
  const glob = imagesByFolder[imageFolder] ?? {};
  const images = Object.keys(glob)
    .map((key) => ({ name: key.split('/').pop(), src: glob[key].default }))
    .sort((a, b) => a.name.localeCompare(b.name));
  return orderImages(images, priority);
}

export default function Projects() {
  const { hash } = useLocation();

  // Client-side navigation doesn't trigger the browser's native #anchor
  // scroll, so do it manually once the target section has mounted. Uses
  // an instant jump — smooth scrollIntoView proved unreliable right after
  // a route change (it can silently no-op instead of animating).
  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ block: 'start' });
  }, [hash]);

  return (
    <div className="min-h-screen w-full bg-white text-black">
      <Helmet>
        <title>Projects | Ciskos</title>
        <meta
          name="description"
          content="See completed office furniture installation and DIRTT buildout projects by Ciskos, including Clariant and Ted Moudis Associates at the Chrysler Building."
        />
      </Helmet>

      {/* INTRO SECTION */}
      <section className="w-full bg-brand-900 text-white px-6 pt-[100px] pb-[40px] relative overflow-hidden min-h-[280px]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-light mb-6 tracking-tight animate-fade-in">
            Our Project Work
          </h1>
          <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light animate-slide-up delay-200">
            Take a look at some of the projects we’ve completed for clients
            across the tri-state area — including full DIRTT buildouts, office
            transformations, AV integrations, and modern workspace solutions.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto pt-16 md:pt-24 pb-16 md:pb-24 px-6">
        {projects.map((project, i) => (
          <div key={project.slug}>
            <ProjectCase
              project={project}
              images={resolveImages(project.imageFolder, project.imagePriority)}
              imageSide={i % 2 === 0 ? 'left' : 'right'}
            />

            {i < projects.length - 1 && (
              <div className="flex w-full justify-center my-12 md:my-20">
                <div className="w-[80%] md:w-[90%] h-[2px] bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
              </div>
            )}
          </div>
        ))}
      </div>

      <ProjectGallery />

      <Cta />
    </div>
  );
}
