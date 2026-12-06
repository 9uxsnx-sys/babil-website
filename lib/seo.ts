import type { Metadata } from 'next';
import { SITE } from './site';
import { type Locale, localizedHref } from './locale';
import type { ServiceSlug } from './services';

export type SeoKey =
  | 'home'
  | 'services'
  | ServiceSlug
  | 'contact'
  | 'privacy'
  | 'terms';

interface SeoEntry {
  title: string;
  description: string;
}

const seo: Record<Locale, Record<SeoKey, SeoEntry>> = {
  en: {
    home: {
      title: 'Babil | Web Development, Business Systems & Digital Platforms',
      description:
        'Babil designs and builds high-performance websites, custom business systems, mobile apps and secure digital infrastructure for companies ready to scale.',
    },
    services: {
      title: 'Services: Websites, Systems & AI | Babil',
      description:
        'Six services across three disciplines: websites, web apps and mobile; business systems and data integration; AI and workflow automation.',
    },
    websites: {
      title: 'Website Design & Development | Babil',
      description:
        'Marketing sites, content-managed platforms and online stores built for speed, search and conversion, with a CMS your team can run itself.',
    },
    'web-apps': {
      title: 'Web App Development & Platforms | Babil',
      description:
        'Portals, dashboards and internal tools built around your process: roles, permissions, integrations and full source code ownership.',
    },
    'mobile-apps': {
      title: 'Mobile App Development for iOS & Android | Babil',
      description:
        'Native and cross-platform mobile apps for iOS and Android, with offline handling, push notifications and real-time sync to your business system.',
    },
    'business-systems': {
      title: 'Business Systems, CRM & ERP | Babil',
      description:
        'Replace spreadsheets with one unified business system: CRM, inventory, orders, invoicing, dashboards and permissions. Custom-built around how your company works.',
    },
    integrations: {
      title: 'Systems Integration & Data Migration | Babil',
      description:
        'APIs, connectors and data migrations that keep your existing tools in sync, with field mapping, monitoring and a tested cutover.',
    },
    'ai-automation': {
      title: 'AI & Workflow Automation | Babil',
      description:
        'Document processing, support automation and internal search built with guardrails, so a human approves anything that carries risk.',
    },
    contact: {
      title: 'Contact Babil | Book a Consultation',
      description:
        'Book a free 30-minute consultation with Babil’s engineering team. Tell us about your project and get a clear scope, timeline and quote.',
    },
    privacy: {
      title: 'Privacy Policy | Babil',
      description:
        'How Babil collects, uses and protects the personal data you share through this website and during a project.',
    },
    terms: {
      title: 'Terms of Service | Babil',
      description:
        'The terms that apply to the services, proposals and deliverables provided by Babil.',
    },
  },
  fr: {
    home: {
      title: 'Babil | Développement web, systèmes de gestion et plateformes digitales',
      description:
        'Babil conçoit et développe des sites web performants, des systèmes de gestion sur mesure, des applications mobiles et des infrastructures digitales sécurisées.',
    },
    services: {
      title: 'Services : sites, systèmes et IA | Babil',
      description:
        'Six services en trois disciplines : sites web, applications web et mobiles ; systèmes de gestion et intégrations ; IA et automatisation des flux.',
    },
    websites: {
      title: 'Création de sites web & e-commerce | Babil',
      description:
        'Sites vitrines, plateformes administrables et boutiques en ligne pensés pour la vitesse, le référencement et la conversion, avec un CMS que votre équipe gère.',
    },
    'web-apps': {
      title: 'Développement d’applications web & plateformes | Babil',
      description:
        'Portails, tableaux de bord et outils internes construits autour de votre processus : rôles, permissions, intégrations et code source remis.',
    },
    'mobile-apps': {
      title: 'Développement d’applications mobiles iOS & Android | Babil',
      description:
        'Applications natives et multiplateformes pour iOS et Android, avec fonctionnement hors ligne, notifications push et synchronisation en temps réel.',
    },
    'business-systems': {
      title: 'Systèmes de gestion, CRM & ERP | Babil',
      description:
        'Remplacez vos tableurs par un système unique : CRM, stock, commandes, facturation, tableaux de bord et permissions. Construit autour de votre organisation.',
    },
    integrations: {
      title: 'Intégration de systèmes & migration de données | Babil',
      description:
        'API, connecteurs et migrations qui gardent vos outils synchronisés, avec correspondance des champs, supervision et bascule vérifiée.',
    },
    'ai-automation': {
      title: 'IA & automatisation des flux | Babil',
      description:
        'Traitement de documents, automatisation du support et recherche interne avec garde-fous, et une validation humaine dès qu’il y a un risque.',
    },
    contact: {
      title: 'Contacter Babil | Réserver une consultation',
      description:
        'Réservez une consultation gratuite de 30 minutes avec l’équipe Babil. Décrivez votre projet et recevez un périmètre, un délai et un devis clairs.',
    },
    privacy: {
      title: 'Politique de confidentialité | Babil',
      description:
        'Comment Babil collecte, utilise et protège les données personnelles transmises via ce site et durant un projet.',
    },
    terms: {
      title: 'Conditions de service | Babil',
      description:
        'Les conditions applicables aux services, propositions et livrables fournis par Babil.',
    },
  },
};

export function absoluteUrl(locale: Locale, path: string): string {
  const href = localizedHref(locale, path);
  return `${SITE.url}${href === '/' ? '' : href}`;
}

export function buildMetadata({
  locale,
  path,
  key,
}: {
  locale: Locale;
  path: string;
  key: SeoKey;
}): Metadata {
  const entry = seo[locale][key];
  const canonical = absoluteUrl(locale, path);
  const enUrl = absoluteUrl('en', path);
  const frUrl = absoluteUrl('fr', path);

  return {
    metadataBase: new URL(SITE.url),
    title: { absolute: entry.title },
    description: entry.description,
    applicationName: SITE.name,
    alternates: {
      canonical,
      languages: {
        en: enUrl,
        fr: frUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      url: canonical,
      title: entry.title,
      description: entry.description,
      locale: locale === 'fr' ? 'fr_FR' : 'en_US',
      alternateLocale: locale === 'fr' ? ['en_US'] : ['fr_FR'],
      images: [
        {
          url: SITE.ogImage,
          width: 1200,
          height: 630,
          alt: entry.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: entry.title,
      description: entry.description,
      images: [SITE.ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
  };
}

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png' }],
    apple: [{ url: '/favicon.png' }],
  },
  formatDetection: { telephone: false, email: false, address: false },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};
