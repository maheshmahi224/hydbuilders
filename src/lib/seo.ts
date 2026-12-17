export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://hydbuilders.in'
).replace(/\/$/, '');

export function canonicalUrl(pathname: string): string {
  const clean = pathname === '/' ? '' : pathname.replace(/^\/|\/$/g, '');
  return clean ? `${SITE_URL}/${clean}/` : `${SITE_URL}/`;
}

export const ORGANIZATION_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'HydBuilders',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/apple-icon.png`,
  description:
    'Independent technology community in Hyderabad bringing together students, developers, engineers, researchers, founders, and global technology partners.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  sameAs: ['https://github.com/maheshmahi224/hydbuilders'],
};

export const WEBSITE_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'HydBuilders',
  url: `${SITE_URL}/`,
  description:
    'Independent technology community in Hyderabad exploring AI, Web3, IoT, Robotics, Cloud, Cybersecurity, Open Source, and Frontier Technologies.',
  inLanguage: 'en-IN',
};
