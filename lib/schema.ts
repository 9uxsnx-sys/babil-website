import { SITE } from './site';
import { absoluteUrl } from './seo';
import { resources } from './translations';
import type { Locale } from './locale';

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}${SITE.logo}`,
    image: `${SITE.url}${SITE.ogImage}`,
    email: SITE.email,
    telephone: SITE.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressCountry: SITE.address.country,
    },
    sameAs: [SITE.instagram, SITE.linkedin],
    knowsAbout: [
      'Web development',
      'Web applications',
      'Mobile applications',
      'Business systems',
      'ERP',
      'Systems integration',
      'Data migration',
      'AI automation',
      'Workflow automation',
    ],
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    inLanguage: ['en', 'fr'],
    publisher: { '@id': `${SITE.url}/#organization` },
  };
}

export function serviceSchema({
  locale,
  name,
  description,
  path,
}: {
  locale: Locale;
  name: string;
  description: string;
  path: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType: name,
    url: absoluteUrl(locale, path),
    provider: { '@id': `${SITE.url}/#organization` },
    areaServed: 'Worldwide',
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[], locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(locale, item.path),
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

/** Home page FAQ, sourced from the same strings the section renders. */
export function homeFaqSchema(locale: Locale) {
  const faqs = resources[locale].translation.faqs;
  return faqSchema([faqs.q1, faqs.q2, faqs.q3, faqs.q4, faqs.q5]);
}
