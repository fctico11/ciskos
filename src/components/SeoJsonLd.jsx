import { Helmet } from 'react-helmet-async';

const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: "Cisko's Total Install",
    alternateName: 'Ciskos',
    url: 'https://ciskos.com',
    telephone: '+1-908-834-7418',
    email: 'admin@ciskos.com',
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'Elizabeth',
        addressRegion: 'NJ',
        addressCountry: 'US',
    },
    areaServed: ['New Jersey', 'New York', 'Pennsylvania', 'Maryland'],
    sameAs: [
        'https://www.instagram.com/ciskostotalinstall/',
        'https://www.linkedin.com/company/ciskos-total-install',
    ],
    description:
        'Professional office furniture installation, relocation, architectural glass systems, and project support throughout the Tri-State Area and beyond.',
};

export default function SeoJsonLd() {
    return (
        <Helmet>
            <script type="application/ld+json">{JSON.stringify(localBusiness)}</script>
        </Helmet>
    );
}
