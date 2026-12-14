import { SITE } from '../config/site';

/**
 * Emits accurate structured data matching MailTierLab's free affiliate-supported model:
 * - Free WebApplication JSON-LD (never emits a fake paid offer or fabricated rating)
 * - Organization entity with clean brand identity and desk@mailtierlab.com contact
 */
export function buildHomeJsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: SITE.name,
      alternateName: 'MailTierLab 2026 Email Pricing Ladder Engine',
      description: SITE.description,
      url: `${SITE.url}/`,
      image: `${SITE.url}/og-cover.png`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any (Browser-Based)',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0.00',
        priceCurrency: 'USD',
      },
      publisher: {
        '@type': 'Organization',
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/brand-icon-512.png`,
        email: SITE.email,
      },
    },
  ];
}
