import clariantHero from '../assets/projects/clariant/entrance.webp';
import tedMoudisHero from '../assets/projects/tma/entry3.webp';

// Add a new case study by appending an object here and dropping its images
// in src/assets/projects/<imageFolder>/ — Projects.jsx and ProjectsPreview.jsx
// both render from this list automatically.
export const projects = [
  {
    slug: 'clariant',
    title: 'Clariant',
    location: 'New Providence, NJ',
    summary:
      'A full DIRTT buildout including environmental impact savings, workplace technology, and 14,600 sq ft of premium lab & office space.',
    heroImage: clariantHero,
    imageFolder: 'clariant',
    imagePriority: ['entrance.webp'],
    virtualTourUrl: 'https://www.clariant.com/dassets/ics/ccic-virtual-tour/index.htm',
    detailSections: [
      {
        heading: 'Project Details',
        items: [
          '5 weeks to build 14,600 sq ft of lab + office space',
          '955+ ft of DIRTT walls',
          '305 ft of millwork',
          '40 ft of switch glass',
          'Full AV + workplace tech integration',
          'Film + imaging: graphics, switch film, wallcovering',
        ],
      },
      {
        heading: 'Environmental Statistics',
        items: [
          '9,360 lbs of construction waste diverted from landfill',
          '38 lbs VOCs prevented from off-gassing',
          '68% recycled content in wall solution',
          '4% bio-based content in wall solution',
        ],
      },
      {
        heading: 'Technology Solutions',
        items: [
          'Lobby: 75” display + speakers',
          'Lobby Conference: 75” presenter display',
          'Demo A: 75” + 55” displays',
          'Demo B: projector lift, 130” screen, full AV suite',
          'Small Conference: dual displays + wireless presenter',
          'Open Collaboration: 55” wireless display',
        ],
      },
    ],
  },
  {
    slug: 'ted-moudis',
    title: 'Ted Moudis Associates',
    location: 'Chrysler Building, NYC',
    summary:
      'An amenity-rich workplace for a leading architecture and design firm, featuring Innovant workstations, custom booths, pantry seating, collaboration areas, and conference environments — designed to support an experiential, hospitality-inspired full-floor office within the iconic Chrysler Building.',
    heroImage: tedMoudisHero,
    imageFolder: 'tma',
    imagePriority: [
      'entry3.webp',
      'tmaentry.webp',
      'tmahuddle.webp',
      'tmahuddle2.webp',
      'tmalibrary.webp',
      'tmapantry.webp',
      'tmapantry2.webp',
      'granite.webp',
      'other.webp',
      'coolshot.webp',
    ],
    detailSections: [
      {
        heading: 'Project Overview',
        items: [
          'Location: Chrysler Building, New York, NY',
          'Size: 23,000 RSF full floor',
          'Average population: ~85 employees',
          'Completion: September 2024',
          'Design firm: Ted Moudis Associates',
        ],
      },
      {
        heading: 'Scope of Work',
        items: [
          'Innovant benching and workstation systems',
          'Pantry & café furniture installations',
          'Booth seating & collaboration zones',
          'Conference room tables & meeting furniture',
          'Support for private phone & focus rooms',
        ],
      },
      {
        heading: 'Amenity-Rich Workplace',
        items: [
          'Café, lounge, pantry social hub',
          'Multiple conference rooms & open collaboration areas',
          'Library spaces & custom booth seating',
          'Hospitality-inspired office environment',
        ],
      },
    ],
  },
];

// Priority names first (in the given order), then whatever's left in its
// existing (alphabetical) order.
export function orderImages(images, priority = []) {
  const prioritized = priority
    .map((name) => images.find((img) => img.name === name))
    .filter(Boolean);
  const remaining = images.filter((img) => !priority.includes(img.name));
  return [...prioritized, ...remaining];
}
