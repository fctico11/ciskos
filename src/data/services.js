import clariantWorkers from '../assets/projects/clariant/workers.webp';
import tmaHuddle from '../assets/projects/tma/tmahuddle.webp';

// Each entry here becomes a full page at /services/<slug>. Add a new
// service by appending an object — ServiceDetail.jsx renders any of them
// through the same layout. `icon` keys reference the ICONS map in
// ServiceDetail.jsx.
export const services = [
  {
    slug: 'furniture-installation',
    name: 'Office Furniture Installation',
    tagline:
      'Precision installation for every workspace element — from a single private office to a full-floor buildout — across New Jersey, New York, and the Tri-State Area.',
    metaTitle: 'Office Furniture Installation NJ & NYC | Ciskos',
    metaDescription:
      'Certified office furniture installation across New Jersey, New York, and the Tri-State Area — workstations, panel systems, conference rooms, and more, installed to manufacturer spec.',
    intro: [
      "We're involved in the whole process, from field dimensions to punch lists. Our project managers work closely with your team to ensure every detail is accounted for — we verify site conditions, coordinate delivery schedules, and manage the installation with precision to minimize downtime and keep your project on schedule.",
      'Whether it\'s a single private office or a full-floor buildout, our crews are trained to handle products from all major manufacturers with the same level of care and efficiency, aligned with manufacturer standards from the first piece to the final walkthrough.',
    ],
    highlights: [
      { icon: 'award', label: '34+ Years', sub: 'In business' },
      { icon: 'users', label: 'Certified Crews', sub: 'Trained installers' },
      { icon: 'truck', label: 'In-House Logistics', sub: '60,000 sq ft warehouse' },
      { icon: 'shield', label: 'Manufacturer Spec', sub: 'Every install' },
    ],
    whatWeInstall: [
      { icon: 'desktop', label: 'Workstations & benching systems' },
      { icon: 'building', label: 'Systems furniture, panel systems & cubicles' },
      { icon: 'chair', label: 'Task, guest & lounge seating' },
      { icon: 'peopleGroup', label: 'Conference room & meeting furniture' },
      { icon: 'boxArchive', label: 'Lockers & filing/storage' },
      { icon: 'doorOpen', label: 'Reception & lobby furniture' },
      { icon: 'couch', label: 'Ancillary furniture & casegoods' },
    ],
    process: [
      {
        icon: 'ruler',
        title: 'Field Dimensions & Site Verification',
        description:
          'We measure and verify site conditions against manufacturer drawings before a single piece arrives, catching conflicts before they become delays.',
      },
      {
        icon: 'truck',
        title: 'Delivery Coordination',
        description:
          'We coordinate delivery with your building management and our own warehouse to keep the job moving without disrupting your team.',
      },
      {
        icon: 'wrench',
        title: 'Installation & Quality Control',
        description:
          'Certified installers assemble and place every piece to manufacturer spec, with quality checks throughout — not just at the end.',
      },
      {
        icon: 'clipboard',
        title: 'Punch List & Walkthrough',
        description:
          'We walk the finished space with you, resolve any punch list items, and leave the site clean and ready for move-in.',
      },
    ],
    manufacturers: [
      { name: 'Herman Miller', logo: '/output_webp_logos/hermanmiller.webp' },
      { name: 'Steelcase', logo: '/output_webp_logos/steelcase.webp' },
      { name: 'Knoll', logo: '/output_webp_logos/knoll.webp' },
      { name: 'Haworth', logo: '/output_webp_logos/haworth.webp' },
      { name: 'Teknion', logo: '/output_webp_logos/teknion.webp' },
      { name: 'Kimball', logo: '/output_webp_logos/kimball.webp' },
      { name: 'Allsteel', logo: null },
      { name: 'National', logo: null },
      { name: 'Bernhardt', logo: null },
      { name: 'Davis', logo: null },
    ],
    relatedProjectSlugs: ['clariant', 'ted-moudis'],
    relatedProjectImages: {
      clariant: clariantWorkers,
      'ted-moudis': tmaHuddle,
    },
    serviceAreas: ['New Jersey', 'New York', 'Pennsylvania', 'Maryland'],
  },
];
