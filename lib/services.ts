import type { Locale } from './locale';

export const serviceSlugs = [
  'web-design',
  'business-systems',
  'mobile-apps',
  'ai-automation',
  'smart-security',
  'b2b',
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export function isServiceSlug(value: string): value is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(value);
}

export const servicePath = (slug: ServiceSlug) => `/services/${slug}`;

interface ServiceCopy {
  name: string;
  short: string;
}

export const servicesCopy: Record<Locale, Record<ServiceSlug, ServiceCopy>> = {
  en: {
    'web-design': {
      name: 'Websites & E-commerce',
      short:
        'High-performance websites, content-managed platforms and online stores engineered for speed, search and conversion.',
    },
    'business-systems': {
      name: 'Business Systems & ERP',
      short:
        'Custom CRM, inventory, invoicing and operations software that replaces spreadsheets and disconnected tools.',
    },
    'mobile-apps': {
      name: 'Mobile Apps',
      short:
        'Native and cross-platform apps for iOS and Android, connected to your business data in real time.',
    },
    'ai-automation': {
      name: 'AI & Automation',
      short:
        'AI agents, workflow automation and internal search that remove repetitive work from your team.',
    },
    'smart-security': {
      name: 'Smart Security',
      short:
        'Access control, biometrics, smart locks and asset tracking for sites that need real protection.',
    },
    b2b: {
      name: 'B2B & IT Consultancy',
      short:
        'IT governance, CIO services, project oversight and cybersecurity for enterprise growth.',
    },
  },
  fr: {
    'web-design': {
      name: 'Sites web & e-commerce',
      short:
        'Sites vitrines performants, plateformes administrables et boutiques en ligne conçues pour la vitesse, le référencement et la conversion.',
    },
    'business-systems': {
      name: 'Systèmes de gestion & ERP',
      short:
        'CRM, gestion de stock, facturation et logiciels métier sur mesure qui remplacent les tableurs et les outils dispersés.',
    },
    'mobile-apps': {
      name: 'Applications mobiles',
      short:
        'Applications natives et multiplateformes pour iOS et Android, connectées en temps réel à vos données.',
    },
    'ai-automation': {
      name: 'IA & automatisation',
      short:
        'Agents IA, automatisation des flux et recherche interne qui libèrent votre équipe des tâches répétitives.',
    },
    'smart-security': {
      name: 'Sécurité intelligente',
      short:
        "Contrôle d'accès, biométrie, serrures connectées et suivi des actifs pour les sites qui exigent une vraie protection.",
    },
    b2b: {
      name: 'Conseil B2B & IT',
      short:
        'Gouvernance IT, direction informatique externalisée, pilotage de projets et cybersécurité pour la croissance.',
    },
  },
};
