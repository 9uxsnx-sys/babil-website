import type { Metadata } from 'next';
import { SITE } from './site';
import { type Locale, localizedHref } from './locale';
import type { ServiceSlug } from './services';

export type SeoKey =
  | 'home'
  | 'services'
  | ServiceSlug
  | 'about'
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
      title: 'Babil — Web Development, Business Systems & Digital Platforms',
      description:
        'Babil designs and builds high-performance websites, custom business systems, mobile apps and secure digital infrastructure for companies ready to scale.',
    },
    services: {
      title: 'Digital Services — Websites, Systems, Apps & Security | Babil',
      description:
        'Explore Babil’s full range of digital services: website design and development, CRM and ERP business systems, mobile apps, AI automation, smart security and B2B IT consultancy.',
    },
    'web-design': {
      title: 'Website Design & Development | Babil',
      description:
        'Custom websites built for speed, SEO and conversion — from static business sites to content-managed platforms and full e-commerce stores with mobile admin apps.',
    },
    'business-systems': {
      title: 'Business Systems, CRM & ERP | Babil',
      description:
        'Replace spreadsheets with one unified business system: CRM, inventory, orders, invoicing, dashboards and permissions — custom-built around how your company works.',
    },
    'mobile-apps': {
      title: 'Mobile App Development for iOS & Android | Babil',
      description:
        'Native and Flutter mobile apps for iOS and Android — booking systems, delivery logic, push notifications and real-time sync with your business system.',
    },
    'ai-automation': {
      title: 'AI Automation & Custom Software | Babil',
      description:
        'Automate operations with AI agents, workflow automation, internal search and live analytics dashboards — built and integrated around your business.',
    },
    'smart-security': {
      title: 'Smart Security & Access Control | Babil',
      description:
        'Access control, biometrics, smart locks, zone tracking and industrial ID card production for companies that need to protect people, sites and assets.',
    },
    b2b: {
      title: 'B2B IT Consultancy & CIO Services | Babil',
      description:
        'IT governance, CIO as a service, digital project management, cybersecurity and infrastructure oversight for enterprise growth.',
    },
    about: {
      title: 'About Babil — Engineering Digital Infrastructure',
      description:
        'Babil is a team of engineers and designers building websites, business systems, mobile apps and digital infrastructure for forward-thinking companies.',
    },
    contact: {
      title: 'Contact Babil — Book a Consultation',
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
      title: 'Babil — Développement web, systèmes de gestion et plateformes digitales',
      description:
        'Babil conçoit et développe des sites web performants, des systèmes de gestion sur mesure, des applications mobiles et des infrastructures digitales sécurisées.',
    },
    services: {
      title: 'Services digitaux — Sites, systèmes, applications et sécurité | Babil',
      description:
        'Découvrez les services de Babil : création de sites web, systèmes de gestion CRM et ERP, applications mobiles, automatisation par IA, sécurité intelligente et conseil IT B2B.',
    },
    'web-design': {
      title: 'Création de sites web & e-commerce | Babil',
      description:
        'Des sites sur mesure pensés pour la vitesse, le référencement et la conversion — du site vitrine à la plateforme administrable et à la boutique en ligne complète.',
    },
    'business-systems': {
      title: 'Systèmes de gestion, CRM & ERP | Babil',
      description:
        'Remplacez vos tableurs par un système unique : CRM, stock, commandes, facturation, tableaux de bord et permissions — construit autour de votre organisation.',
    },
    'mobile-apps': {
      title: 'Développement d’applications mobiles iOS & Android | Babil',
      description:
        'Applications natives et Flutter pour iOS et Android — réservation, logistique, notifications push et synchronisation en temps réel avec votre système.',
    },
    'ai-automation': {
      title: 'IA, automatisation & logiciels sur mesure | Babil',
      description:
        'Automatisez vos opérations avec des agents IA, des workflows, une recherche interne et des tableaux de bord analytiques intégrés à votre activité.',
    },
    'smart-security': {
      title: 'Sécurité intelligente & contrôle d’accès | Babil',
      description:
        'Contrôle d’accès, biométrie, serrures connectées, suivi de zones et badges professionnels pour protéger vos équipes, vos sites et vos actifs.',
    },
    b2b: {
      title: 'Conseil IT B2B & services de DSI | Babil',
      description:
        'Gouvernance IT, direction informatique externalisée, pilotage de projets digitaux, cybersécurité et supervision des infrastructures.',
    },
    about: {
      title: 'À propos de Babil — Ingénierie digitale',
      description:
        'Babil est une équipe d’ingénieurs et de designers qui construit des sites web, des systèmes de gestion et des infrastructures digitales pour les entreprises ambitieuses.',
    },
    contact: {
      title: 'Contacter Babil — Réserver une consultation',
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
          alt: `${SITE.name} — ${entry.title}`,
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
};
