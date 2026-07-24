import { SITE } from '@/data/site';

// Restaurant structured data for SEO / rich results.
export default function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: '豚足のかどや (Tonsoku no Kadoya)',
    servesCuisine: ['Japanese', 'Izakaya', 'Pork'],
    priceRange: '¥¥',
    telephone: SITE.tel,
    url: SITE.mapsUrl,
    image: '/img/hero.jpg',
    foundingDate: '1950',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1-4-45 Nanba-naka',
      addressLocality: 'Naniwa-ku, Osaka',
      postalCode: '556-0011',
      addressCountry: 'JP',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '11:00',
        closes: '22:00',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.5',
      reviewCount: '1200',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
