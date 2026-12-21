import { Helmet } from 'react-helmet-async';
import { SITE } from '../config/siteConfig';

export default function Seo({ title, description, path = '/' }: { title: string; description: string; path?: string }) {
  const url = SITE.siteUrl + path;
  const org = SITE.branches.map((b) => ({
    '@type': ['Library', 'LocalBusiness', 'EducationalOrganization'],
    name: `${SITE.nameEn} – ${b.name}`,
    alternateName: `${SITE.nameMr} ${b.name}`,
    description:
      'Top silent 24/7 study library and abhyasika in Malegaon, Nashik with fixed desks, Dr. Ortho chairs, separate girls hall, MPSC/UPSC section, RO water, Wi-Fi, CCTV, and electricity power backup.',
    telephone: SITE.phoneTel,
    email: SITE.email,
    url: SITE.siteUrl,
    hasMap: b.mapLinkUrl,
    image: `${SITE.siteUrl}/gallery/main-hall.jpg`,
    priceRange: '₹600–₹750/month',
    address: {
      '@type': 'PostalAddress',
      streetAddress: b.address,
      addressLocality: 'Malegaon',
      addressRegion: 'Maharashtra',
      postalCode: '423203',
      addressCountry: 'IN',
    },
    ...(b.id === 'shakha-2'
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 20.558226,
            longitude: 74.5192723,
          },
        }
      : {}),
    areaServed: { '@type': 'City', name: 'Malegaon' },
    openingHours: 'Mo-Su 00:00-23:59',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  }));
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE.siteUrl}/gallery/main-hall.jpg`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${SITE.siteUrl}/gallery/main-hall.jpg`} />
      <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@graph': org })}</script>
    </Helmet>
  );
}
