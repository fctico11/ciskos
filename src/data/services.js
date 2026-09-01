// Each entry here becomes a full page at /services/<slug>. Add a new
// service by appending an object — ServiceDetail.jsx renders any of them
// through the same layout.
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
    whatWeInstall: [
      'Workstations & benching systems',
      'Systems furniture, panel systems & cubicles',
      'Task, guest & lounge seating',
      'Conference room & meeting furniture',
      'Lockers & filing/storage',
      'Reception & lobby furniture',
      'Ancillary furniture & casegoods',
    ],
    process: [
      {
        title: 'Field Dimensions & Site Verification',
        description:
          'We measure and verify site conditions against manufacturer drawings before a single piece arrives, catching conflicts before they become delays.',
      },
      {
        title: 'Delivery Coordination',
        description:
          'We coordinate delivery with your building management and our own warehouse to keep the job moving without disrupting your team.',
      },
      {
        title: 'Installation & Quality Control',
        description:
          'Certified installers assemble and place every piece to manufacturer spec, with quality checks throughout — not just at the end.',
      },
      {
        title: 'Punch List & Walkthrough',
        description:
          'We walk the finished space with you, resolve any punch list items, and leave the site clean and ready for move-in.',
      },
    ],
    manufacturers: [
      'Herman Miller',
      'Steelcase',
      'Knoll',
      'Haworth',
      'Teknion',
      'Allsteel',
      'Kimball',
      'National',
      'Bernhardt',
      'Davis',
    ],
    relatedProjectSlugs: ['clariant', 'ted-moudis'],
    serviceAreas: ['New Jersey', 'New York', 'Pennsylvania', 'Maryland'],
  },
];
