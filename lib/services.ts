import type { Locale } from './locale';

export const serviceSlugs = [
  'websites',
  'web-apps',
  'mobile-apps',
  'business-systems',
  'integrations',
  'ai-automation',
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export function isServiceSlug(value: string): value is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(value);
}

export const servicePath = (slug: ServiceSlug) => `/services/${slug}`;

export const servicePillarMap: Record<ServiceSlug, string> = {
  websites: 'build',
  'web-apps': 'build',
  'mobile-apps': 'build',
  'business-systems': 'systems',
  integrations: 'systems',
  'ai-automation': 'intelligence',
};

interface ServiceCopy {
  name: string;
  short: string;
}

export const servicesCopy: Record<Locale, Record<ServiceSlug, ServiceCopy>> = {
  en: {
    websites: {
      name: 'Websites & E-commerce',
      short:
        'Marketing sites, content-managed platforms and online stores built for speed, search and conversion.',
    },
    'web-apps': {
      name: 'Web Apps & Platforms',
      short:
        'Portals, dashboards and internal tools that replace manual work with software your team actually uses.',
    },
    'mobile-apps': {
      name: 'Mobile Apps',
      short:
        'Native and cross-platform apps for iOS and Android, connected to your data in real time.',
    },
    'business-systems': {
      name: 'Business Systems & ERP',
      short:
        'Custom CRM, inventory, invoicing and operations software that replaces spreadsheets and disconnected tools.',
    },
    integrations: {
      name: 'Systems Integration & Data',
      short:
        'APIs, migrations and connectors that make the tools you already own share one source of truth.',
    },
    'ai-automation': {
      name: 'AI & Workflow Automation',
      short:
        'AI agents and workflow automation that remove repetitive work from your team, with a human in the loop.',
    },
  },
  fr: {
    websites: {
      name: 'Sites web & e-commerce',
      short:
        'Sites vitrines, plateformes administrables et boutiques en ligne conçus pour la vitesse, le référencement et la conversion.',
    },
    'web-apps': {
      name: 'Applications web & plateformes',
      short:
        'Portails, tableaux de bord et outils internes qui remplacent le travail manuel par un logiciel réellement utilisé.',
    },
    'mobile-apps': {
      name: 'Applications mobiles',
      short:
        'Applications natives et multiplateformes pour iOS et Android, connectées en temps réel à vos données.',
    },
    'business-systems': {
      name: 'Systèmes de gestion & ERP',
      short:
        'CRM, gestion de stock, facturation et logiciels métier sur mesure qui remplacent les tableurs et les outils dispersés.',
    },
    integrations: {
      name: 'Intégration de systèmes & données',
      short:
        'API, migrations et connecteurs pour que vos outils existants partagent une seule source de vérité.',
    },
    'ai-automation': {
      name: 'IA & automatisation',
      short:
        'Agents IA et automatisation des flux qui libèrent votre équipe des tâches répétitives, avec validation humaine.',
    },
  },
};
