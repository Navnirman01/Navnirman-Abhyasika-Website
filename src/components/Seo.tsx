import { Helmet } from 'react-helmet-async';
import { SITE } from '../config/siteConfig';

export default function Seo({ title, description, path = '/' }: { title: string; description: string; path?: string }) {
  const url = SITE.siteUrl + path;
  const org = SITE.branches.map((b) => ({
    '@type': ['LocalBusiness', 'EducationalOrganization'],
    name: `${SITE.nameEn} – ${b.name}`,
    alternateName: SITE.nameMr,
    telephone: SITE.phoneTel,
    email: SITE.email,
    url: SITE.siteUrl,
    image: `${SITE.siteUrl}/og-image.svg`,
    address: { '@type': 'PostalAddress', streetAddress: b.address, addressLocality: 'Malegaon', addressRegion: 'Maharashtra', addressCountry: 'IN' },
    openingHours: 'Mo-Su 06:00-23:00',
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
      <meta property="og:image" content={`${SITE.siteUrl}/og-image.svg`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@graph': org })}</script>
    </Helmet>
  );
}
