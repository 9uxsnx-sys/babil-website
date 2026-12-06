import type { Locale } from './locale';
import type { ServiceSlug } from './services';

export type ServicePillar = 'build' | 'systems' | 'intelligence' | 'operate';

export interface ServicePageData {
  slug: string;
  pillar: ServicePillar;
  pillarLabel: string;
  eyebrow: string;
  h1: string;
  subhead: string;
  heroCard: { title: string; items: string[] };
  trust?: string[];
  problem: {
    heading: string;
    beforeLabel: string;
    afterLabel: string;
    pairs: { before: string; after: string }[];
  };
  deliverables: { heading: string; intro: string; items?: string[] };
  subservices: { title: string; desc: string }[];
  processHeading: string;
  processIntro: string;
  process: { title: string; desc: string; duration: string }[];
  engagementsHeading: string;
  engagements: { name: string; audience: string; features: string[]; featured?: boolean }[];
  proof?: {
    heading: string;
    body: string;
    points: { label: string; value: string }[];
    cta: string;
  };
  guarantee?: { title: string; desc: string }[];
  nextSteps?: { title: string; desc: string }[];
  tech?: string[];
  faqs: { q: string; a: string }[];
  faqIntro: string;
  related: { slug: string; label: string; desc: string }[];
}

type LocaleContent = Record<Locale, ServicePageData>;

/** Closing CTA headline — written per service so the promise matches the page. */
export const finalCtaCopy: Record<ServiceSlug, Record<Locale, string>> = {
  websites: {
    en: 'Ready to replace a site that does nothing?',
    fr: 'Prêt à remplacer un site qui ne sert à rien ?',
  },
  'web-apps': {
    en: 'Ready to replace the manual process?',
    fr: 'Prêt à remplacer le processus manuel ?',
  },
  'mobile-apps': {
    en: 'Ready to put your system in their pocket?',
    fr: 'Prêt à mettre votre système dans leur poche ?',
  },
  'business-systems': {
    en: 'Ready to replace the spreadsheets?',
    fr: 'Prêt à remplacer les tableurs ?',
  },
  integrations: {
    en: 'Ready to make your tools agree?',
    fr: 'Prêt à faire dialoguer vos outils ?',
  },
  'ai-automation': {
    en: 'Ready to stop moving information by hand?',
    fr: 'Prêt à arrêter de déplacer l’information à la main ?',
  },
};

export const servicePages: Partial<Record<ServiceSlug, LocaleContent>> = {
  'business-systems': {
    en: {
      slug: 'business-systems',
      pillar: 'systems',
      pillarLabel: 'Systems',
      eyebrow: 'Systems',
      h1: 'Business Systems & ERP',
      subhead:
        'One system for sales, stock, purchasing, accounting and staff, built around how your company actually works, not the other way round.',
      heroCard: {
        title: 'What a typical system covers',
        items: [
          'Sales & quotations',
          'Customers & CRM',
          'Stock & warehouses',
          'Purchasing & suppliers',
          'Invoicing & payments',
          'Manufacturing',
          'Projects & timesheets',
          'HR & payroll',
        ],
      },
      trust: ['Live ERP environment', 'Data migration included', 'Full source code ownership'],
      problem: {
        heading: 'Five spreadsheets, four systems, and no single answer.',
        beforeLabel: 'Today',
        afterLabel: 'With one system',
        pairs: [
          {
            before: 'Customers live in one spreadsheet, suppliers in another.',
            after: 'One customer and supplier record, shared by sales and finance.',
          },
          {
            before: 'Stock is counted by walking the shelves.',
            after: 'Live stock per warehouse, updated with every movement.',
          },
          {
            before: 'The month is rebuilt by hand, and closes late.',
            after: 'Invoices, payments and reports that close on time.',
          },
          {
            before: 'Four subscriptions, four half-answers, nothing connected.',
            after: 'One database, one answer, every module talking to the rest.',
          },
        ],
      },
      deliverables: {
        heading: 'What you get',
        intro: 'A working system, not a licence.',
        items: [
          'Process audit and data mapping, signed off before configuration',
          'Sales, purchasing and inventory configured around your workflow',
          'Customer, supplier and product records migrated from Excel or your current tool',
          'Custom modules where the standard flow genuinely does not fit',
          'Role-based access: sales sees customers, not payroll',
          'Morning dashboards for the numbers you check every day',
          'Invoicing, payments and tax configured for your jurisdiction',
          'Team training and written documentation, not a handover call',
        ],
      },
      subservices: [
        {
          title: 'ERP implementation',
          desc: 'Odoo or custom. Sales, purchasing, inventory, manufacturing, accounting and HR in one database instead of six.',
        },
        {
          title: 'CRM & quotations',
          desc: 'Pipeline, customer history and quotations that become orders without anyone retyping them.',
        },
        {
          title: 'Inventory & purchasing',
          desc: 'Multi-warehouse stock, reorder rules, supplier lead times and landed cost you can trust.',
        },
        {
          title: 'Accounting & invoicing',
          desc: 'Invoices, payments, taxes and reconciliation aligned with what your accountant actually needs.',
        },
        {
          title: 'HR & payroll',
          desc: 'Employee records, leave, attendance and the inputs payroll depends on.',
        },
        {
          title: 'Multi-branch operations',
          desc: 'Separate locations, one catalogue, and consolidated reporting across the group.',
        },
      ],
      processHeading: 'How we run the rollout',
      processIntro:
        'Each stage is scoped, priced and approved before it starts. No hourly billing, and nothing begins without your sign-off.',
      process: [
        {
          title: 'Audit',
          desc: 'We map your current process, data sources and the gaps that cost you the most time.',
          duration: '1–2 weeks',
        },
        {
          title: 'Blueprint',
          desc: 'Module selection, data model and migration plan, approved by you before any configuration starts.',
          duration: '1 week',
        },
        {
          title: 'Build',
          desc: 'Configuration, custom modules, and integrations with your website, bank or payment providers.',
          duration: '3–8 weeks',
        },
        {
          title: 'Migrate & test',
          desc: 'Data cleaned and imported, old and new running in parallel, every critical flow tested with your team.',
          duration: '1–2 weeks',
        },
        {
          title: 'Launch & train',
          desc: 'Go-live, team training, documentation, and a support window while the new habits settle.',
          duration: '1 week',
        },
      ],
      engagementsHeading: 'Three ways to move',
      engagements: [
        {
          name: 'Essential',
          audience: 'Single-site companies replacing Excel.',
          features: [
            'Sales, purchasing and inventory',
            'Invoicing and basic accounting',
            'Migration from spreadsheets',
            'Team training',
          ],
        },
        {
          name: 'Advanced',
          audience: 'Multi-department operations.',
          features: [
            'Everything in Essential',
            'Manufacturing or projects',
            'Multi-warehouse inventory',
            'Website and payment integration',
            'Custom reports',
          ],
          featured: true,
        },
        {
          name: 'Enterprise',
          audience: 'Multi-company groups.',
          features: [
            'Everything in Advanced',
            'Multi-company consolidation',
            'HR and payroll',
            'Approval workflows',
            'Priority support',
          ],
        },
      ],
      proof: {
        heading: 'A working system, not a slide deck.',
        body: 'We run a live Odoo environment with sales, purchasing, inventory, manufacturing, projects and HR. Real records, real workflows. Before you commit to anything, we open it and walk your team through the exact screens they will use.',
        points: [
          { label: 'Deployment', value: 'Cloud or on-premise' },
          { label: 'Migration', value: 'From Excel or your current tool' },
          { label: 'Ownership', value: 'Full source code' },
        ],
        cta: 'Book a live walkthrough',
      },
      guarantee: [
        {
          title: 'You own everything',
          desc: 'Code, configuration and data are handed over at the end. No licence is held by us.',
        },
        {
          title: 'Milestone payments',
          desc: 'You pay as each stage is accepted, not the full amount up front.',
        },
        {
          title: 'Fixed scope',
          desc: 'Approved in the blueprint. Any change is quoted and agreed before it is built.',
        },
        {
          title: '30 days after go-live',
          desc: 'Support is included while your team settles into the new system.',
        },
      ],
      nextSteps: [
        {
          title: '30-minute call',
          desc: 'We look at how you work today, the tools you use, and where the time is lost.',
        },
        {
          title: 'Scoping document',
          desc: 'Modules, timeline and a fixed price per stage, in writing.',
        },
        {
          title: 'Proposal and start',
          desc: 'You approve, we schedule the audit and begin.',
        },
      ],
      tech: ['Odoo', 'PostgreSQL', 'Python', 'Docker', 'REST API', 'Next.js', 'WhatsApp API', 'Payments'],
      faqs: [
        {
          q: 'How long does an ERP rollout take?',
          a: 'A single-site company replacing spreadsheets usually goes live in 6–10 weeks. Multi-department or multi-company projects run 10–16 weeks. The audit is what keeps those estimates honest.',
        },
        {
          q: 'Can you migrate our existing data?',
          a: 'Yes. We extract, clean and import customers, suppliers, products, stock and opening balances. You provide the files or read access; we handle the technical work.',
        },
        {
          q: 'Do we have to change how we work?',
          a: 'Sometimes, and we will tell you where. Most of the value comes from consistent processes, but we configure around genuine differences instead of forcing a textbook workflow.',
        },
        {
          q: 'What happens after launch?',
          a: 'Thirty days of support are included. After that you can take a maintenance agreement for updates, backups and changes, or run it yourself using the documentation we hand over.',
        },
        {
          q: 'Can it connect to our website or online store?',
          a: 'Yes. Products, stock levels and orders can sync both ways, so nobody updates the same thing in two places.',
        },
        {
          q: 'Do we own the system?',
          a: 'Yes. You own the configuration, the custom code and the data. There is no per-user licence held by us.',
        },
        {
          q: 'How is the price set?',
          a: 'There is no public price list, because two systems with the same modules can differ by data quality and team size. After the call we write a scoping document and quote a fixed price per stage. No hourly billing.',
        },
        {
          q: 'Can we start with one module?',
          a: 'Yes. Most clients start with sales and inventory, then add purchasing, manufacturing or HR once the base is stable. We still plan the full target architecture first, so the later phases do not force a rebuild.',
        },
      ],
      faqIntro:
        'The questions that come up before every project. If yours is not here, ask it directly.',
      related: [
        {
          slug: 'ai-automation',
          label: 'AI & Workflow Automation',
          desc: 'Automate the approvals, reminders and document handling around your system.',
        },
        {
          slug: 'websites',
          label: 'Websites & E-commerce',
          desc: 'A storefront connected to the same product and stock data.',
        },
        {
          slug: 'mobile-apps',
          label: 'Mobile App Development',
          desc: 'Give sales and field teams access from their phones.',
        },
      ],
    },
    fr: {
      slug: 'business-systems',
      pillar: 'systems',
      pillarLabel: 'Systèmes',
      eyebrow: 'Systèmes',
      h1: 'Systèmes de gestion & ERP',
      subhead:
        'Un seul système pour les ventes, le stock, les achats, la comptabilité et les équipes, construit autour de votre fonctionnement réel, pas l’inverse.',
      heroCard: {
        title: 'Ce qu’un système couvre en général',
        items: [
          'Ventes & devis',
          'Clients & CRM',
          'Stock & entrepôts',
          'Achats & fournisseurs',
          'Facturation & paiements',
          'Production',
          'Projets & feuilles de temps',
          'RH & paie',
        ],
      },
      trust: ['Environnement ERP opérationnel', 'Migration des données incluse', 'Code source livré'],
      problem: {
        heading: 'Cinq tableurs, quatre logiciels, et aucune réponse unique.',
        beforeLabel: 'Aujourd’hui',
        afterLabel: 'Avec un seul système',
        pairs: [
          {
            before: 'Les clients vivent dans un tableur, les fournisseurs dans un autre.',
            after: 'Une fiche client et fournisseur unique, partagée par les ventes et la finance.',
          },
          {
            before: 'Le stock se compte en faisant le tour des rayonnages.',
            after: 'Le stock réel par entrepôt, mis à jour à chaque mouvement.',
          },
          {
            before: 'Le mois est reconstruit à la main, et se clôture en retard.',
            after: 'Factures, paiements et rapports qui se clôturent à temps.',
          },
          {
            before: 'Quatre abonnements, quatre demi-réponses, rien de connecté.',
            after: 'Une seule base, une seule réponse, tous les modules connectés.',
          },
        ],
      },
      deliverables: {
        heading: 'Ce que vous obtenez',
        intro: 'Un système qui fonctionne, pas une licence.',
        items: [
          'Audit des processus et cartographie des données, validés avant toute configuration',
          'Ventes, achats et stock configurés autour de votre fonctionnement',
          'Clients, fournisseurs et produits migrés depuis Excel ou votre outil actuel',
          'Modules sur mesure lorsque le flux standard ne convient vraiment pas',
          'Accès par rôle : le commercial voit les clients, pas la paie',
          'Tableaux de bord du matin pour les chiffres que vous consultez chaque jour',
          'Facturation, paiements et fiscalité configurés pour votre juridiction',
          'Formation des équipes et documentation écrite, pas un simple appel de passation',
        ],
      },
      subservices: [
        {
          title: 'Mise en place ERP',
          desc: 'Odoo ou sur mesure. Ventes, achats, stock, production, comptabilité et RH dans une seule base au lieu de six.',
        },
        {
          title: 'CRM & devis',
          desc: 'Pipeline, historique client et devis qui deviennent des commandes sans aucune ressaisie.',
        },
        {
          title: 'Stock & achats',
          desc: 'Stock multi-entrepôts, règles de réapprovisionnement, délais fournisseurs et coût de revient fiables.',
        },
        {
          title: 'Comptabilité & facturation',
          desc: 'Factures, paiements, taxes et rapprochement alignés sur les besoins réels de votre comptable.',
        },
        {
          title: 'RH & paie',
          desc: 'Dossiers salariés, congés, présence et les éléments dont dépend la paie.',
        },
        {
          title: 'Opérations multi-sites',
          desc: 'Établissements séparés, catalogue commun et reporting consolidé pour le groupe.',
        },
      ],
      processHeading: 'Comment se déroule le projet',
      processIntro:
        'Chaque étape est cadrée, chiffrée et validée avant de commencer. Aucune facturation horaire, et rien ne démarre sans votre accord.',
      process: [
        {
          title: 'Audit',
          desc: 'Nous cartographions vos processus, vos sources de données et les écarts qui vous coûtent le plus de temps.',
          duration: '1 à 2 semaines',
        },
        {
          title: 'Conception',
          desc: 'Choix des modules, modèle de données et plan de migration, validés avant toute configuration.',
          duration: '1 semaine',
        },
        {
          title: 'Construction',
          desc: 'Configuration, modules sur mesure et intégrations avec votre site, votre banque ou vos prestataires de paiement.',
          duration: '3 à 8 semaines',
        },
        {
          title: 'Migration & tests',
          desc: 'Données nettoyées et importées, ancien et nouveau système en parallèle, chaque flux critique testé avec votre équipe.',
          duration: '1 à 2 semaines',
        },
        {
          title: 'Lancement & formation',
          desc: 'Mise en service, formation des équipes, documentation et accompagnement pendant la prise en main.',
          duration: '1 semaine',
        },
      ],
      engagementsHeading: 'Trois façons d’avancer',
      engagements: [
        {
          name: 'Essentiel',
          audience: 'Entreprise mono-site qui remplace Excel.',
          features: [
            'Ventes, achats et stock',
            'Facturation et comptabilité de base',
            'Migration depuis des tableurs',
            'Formation des équipes',
          ],
        },
        {
          name: 'Avancé',
          audience: 'Opérations multi-départements.',
          features: [
            'Tout l’Essentiel',
            'Production ou projets',
            'Stock multi-entrepôts',
            'Intégration site web et paiements',
            'Rapports sur mesure',
          ],
          featured: true,
        },
        {
          name: 'Entreprise',
          audience: 'Groupes multi-sociétés.',
          features: [
            'Tout l’Avancé',
            'Consolidation multi-sociétés',
            'RH et paie',
            'Circuits de validation',
            'Support prioritaire',
          ],
        },
      ],
      proof: {
        heading: 'Un système qui tourne, pas une présentation.',
        body: 'Nous exploitons un environnement Odoo opérationnel avec ventes, achats, stock, production, projets et RH. De vrais enregistrements, de vrais flux. Avant tout engagement, nous l’ouvrons et faisons parcourir à votre équipe les écrans exacts qu’elle utilisera.',
        points: [
          { label: 'Déploiement', value: 'Cloud ou sur site' },
          { label: 'Migration', value: 'Depuis Excel ou votre outil actuel' },
          { label: 'Propriété', value: 'Code source complet' },
        ],
        cta: 'Réserver une démonstration',
      },
      guarantee: [
        {
          title: 'Tout vous appartient',
          desc: 'Code, configuration et données sont remis à la fin. Aucune licence n’est détenue par nous.',
        },
        {
          title: 'Paiement par étapes',
          desc: 'Vous payez à mesure que chaque étape est validée, pas la totalité au départ.',
        },
        {
          title: 'Périmètre fixe',
          desc: 'Validé dans la conception. Toute évolution est chiffrée et acceptée avant d’être réalisée.',
        },
        {
          title: '30 jours après la mise en service',
          desc: 'L’accompagnement est inclus le temps que votre équipe prenne ses marques.',
        },
      ],
      nextSteps: [
        {
          title: 'Appel de 30 minutes',
          desc: 'Nous regardons votre fonctionnement actuel, vos outils et où le temps se perd.',
        },
        {
          title: 'Document de cadrage',
          desc: 'Modules, calendrier et prix fixe par étape, par écrit.',
        },
        {
          title: 'Proposition et démarrage',
          desc: 'Vous validez, nous planifions l’audit et commençons.',
        },
      ],
      tech: ['Odoo', 'PostgreSQL', 'Python', 'Docker', 'REST API', 'Next.js', 'WhatsApp API', 'Paiements'],
      faqs: [
        {
          q: 'Combien de temps prend une mise en place ERP ?',
          a: 'Une entreprise mono-site qui remplace des tableurs passe généralement en production en 6 à 10 semaines. Les projets multi-départements ou multi-sociétés prennent 10 à 16 semaines. L’audit est ce qui rend ces estimations crédibles.',
        },
        {
          q: 'Pouvez-vous migrer nos données existantes ?',
          a: 'Oui. Nous extrayons, nettoyons et importons clients, fournisseurs, produits, stock et soldes d’ouverture. Vous fournissez les fichiers ou un accès en lecture ; nous faisons le travail technique.',
        },
        {
          q: 'Devons-nous changer notre façon de travailler ?',
          a: 'Parfois, et nous vous dirons où. L’essentiel de la valeur vient de processus cohérents, mais nous configurons autour de vraies différences plutôt que d’imposer un fonctionnement théorique.',
        },
        {
          q: 'Que se passe-t-il après le lancement ?',
          a: 'Trente jours de support sont inclus. Ensuite, vous pouvez prendre un contrat de maintenance pour les mises à jour, sauvegardes et évolutions, ou gérer vous-même avec la documentation remise.',
        },
        {
          q: 'Peut-il se connecter à notre site ou boutique en ligne ?',
          a: 'Oui. Produits, niveaux de stock et commandes peuvent se synchroniser dans les deux sens, pour que personne ne mette à jour la même information deux fois.',
        },
        {
          q: 'Sommes-nous propriétaires du système ?',
          a: 'Oui. Vous êtes propriétaire de la configuration, du code sur mesure et des données. Aucune licence par utilisateur n’est détenue par nous.',
        },
        {
          q: 'Comment le prix est-il fixé ?',
          a: 'Il n’y a pas de tarif public, car deux systèmes avec les mêmes modules diffèrent par la qualité des données et la taille de l’équipe. Après l’appel, nous rédigeons un document de cadrage et chiffrons un prix fixe par étape. Pas de facturation à l’heure.',
        },
        {
          q: 'Peut-on commencer par un seul module ?',
          a: 'Oui. La plupart des clients démarrent par les ventes et le stock, puis ajoutent les achats, la production ou les RH une fois la base stable. Nous planifions malgré tout l’architecture cible complète, pour que les étapes suivantes n’imposent pas de reconstruire.',
        },
      ],
      faqIntro:
        'Les questions qui reviennent avant chaque projet. Si la vôtre n’y est pas, posez-la directement.',
      related: [
        {
          slug: 'ai-automation',
          label: 'IA & automatisation',
          desc: 'Automatisez les validations, relances et traitements de documents autour de votre système.',
        },
        {
          slug: 'websites',
          label: 'Sites web & e-commerce',
          desc: 'Une vitrine connectée aux mêmes données produits et stock.',
        },
        {
          slug: 'mobile-apps',
          label: 'Applications mobiles',
          desc: 'Donnez accès aux équipes commerciales et terrain depuis leur téléphone.',
        },
      ],
    },
  },
  websites: {
    en: {
      slug: 'websites',
      pillar: 'build',
      pillarLabel: 'Build',
      eyebrow: 'Websites & E-commerce',
      h1: 'Websites that earn their keep.',
      subhead:
        'Marketing sites, content-managed platforms and online stores, built for speed, search and the numbers you actually track.',
      heroCard: {
        title: 'What ships',
        items: [
          'Design system and page templates',
          'CMS your team can edit',
          'Core Web Vitals in the green',
          'Structured data and sitemaps',
          'Analytics and conversion events',
          'Hosting, SSL and deployment',
        ],
      },
      problem: {
        heading: 'A site that looks fine and does nothing.',
        beforeLabel: 'Today',
        afterLabel: 'After launch',
        pairs: [
          {
            before: 'It looks right on a laptop and breaks on a phone.',
            after: 'Every layout designed mobile-first and checked at four widths.',
          },
          {
            before: 'Nobody can change a line without a developer.',
            after: 'A CMS your team updates on its own.',
          },
          {
            before: 'Slow on 4G, invisible on Google.',
            after: 'Compressed images, cached pages and clean structured data.',
          },
          {
            before: 'No idea which pages bring enquiries.',
            after: 'Events and goals wired from the first click.',
          },
        ],
      },
      deliverables: {
        heading: 'What you get',
        intro: 'A site you can run yourself, not a file you have to ask us to touch.',
      },
      subservices: [
        {
          title: 'Website design',
          desc: 'Layouts, type and components defined as one system, so new pages stay on brand without a redesign.',
        },
        {
          title: 'CMS build',
          desc: 'Sanity, WordPress or a custom admin. Whoever publishes content gets one simple screen.',
        },
        {
          title: 'E-commerce',
          desc: 'Catalogue, variants, checkout and payment providers configured for your market.',
        },
        {
          title: 'Performance & SEO',
          desc: 'Core Web Vitals, metadata, sitemap, redirects and internal linking handled at build time.',
        },
        {
          title: 'Analytics & tracking',
          desc: 'GA4 events, goals and a dashboard tied to the actions that bring enquiries.',
        },
      ],
      processHeading: 'From brief to launch',
      processIntro:
        'Each stage is scoped, priced and approved before it starts. No hourly billing, and nothing begins without your sign-off.',
      process: [
        { title: 'Brief', desc: 'Goals, audience, pages and what success is measured on.', duration: '3–5 days' },
        { title: 'Structure', desc: 'Sitemap, page briefs and content slots agreed before any design.', duration: '1 week' },
        { title: 'Design', desc: 'Layouts and a component system, reviewed on real copy.', duration: '2–3 weeks' },
        { title: 'Build', desc: 'Implementation, CMS, tracking and performance work.', duration: '2–4 weeks' },
        { title: 'Launch', desc: 'Redirects, checks, handover and training.', duration: '3–5 days' },
      ],
      engagementsHeading: 'Three ways to move',
      engagements: [
        {
          name: 'Landing',
          audience: 'One campaign or launch page.',
          features: ['One page, one message', 'Copy structure and layout', 'Analytics and form setup', 'Two revision rounds'],
        },
        {
          name: 'Marketing site',
          audience: 'A company site of 5–15 pages.',
          features: ['Design system and templates', 'CMS and team training', 'SEO structure and schema', 'Performance budget', '30 days post-launch support'],
          featured: true,
        },
        {
          name: 'Commerce',
          audience: 'An online store with real orders.',
          features: ['Catalogue and variants', 'Checkout and payments', 'Shipping and tax rules', 'Order notifications'],
        },
      ],
      faqs: [
        {
          q: 'Do you write the content?',
          a: 'We structure it, you own it. You get page briefs and word counts; copy you supply is edited into the layouts. If you need a writer, we can recommend one rather than write claims about your business on your behalf.',
        },
        {
          q: 'Which platform do you build on?',
          a: 'Next.js with a headless CMS for most sites, WooCommerce or Shopify when the commerce logic already exists there. The requirement picks the platform, not the other way around.',
        },
        {
          q: 'How long does a site take?',
          a: 'A landing page is days. A marketing site is usually four to eight weeks from approved structure. The variable is how fast content and feedback arrive, not the build.',
        },
        {
          q: 'Can we edit it ourselves?',
          a: 'Yes, that is why the CMS exists. We train one or two people and leave written notes. You should not need us to change a price or publish a post.',
        },
        {
          q: 'Is SEO included?',
          a: 'Technical SEO is: metadata, semantic headings, sitemap, redirects, structured data and Core Web Vitals. Content strategy and link building are separate.',
        },
        {
          q: 'Who hosts it?',
          a: 'Vercel or your own infrastructure, with the accounts in your name. We can manage hosting if you prefer a single point of contact.',
        },
      ],
      faqIntro:
        'The questions that come up before every project. If yours is not here, ask it directly.',
      related: [
        { slug: 'web-apps', label: 'Web Apps & Platforms', desc: 'When the site needs logins, dashboards or internal workflows.' },
        { slug: 'business-systems', label: 'Business Systems & ERP', desc: 'When products, stock and orders need one database.' },
        { slug: 'integrations', label: 'Systems Integration & Data', desc: 'When the site has to talk to a CRM, an ERP or accounting.' },
      ],
    },
    fr: {
      slug: 'websites',
      pillar: 'build',
      pillarLabel: 'Création',
      eyebrow: 'Sites web & e-commerce',
      h1: 'Des sites qui travaillent pour vous.',
      subhead:
        'Sites vitrines, plateformes administrables et boutiques en ligne, pensés pour la vitesse, le référencement et les chiffres que vous suivez vraiment.',
      heroCard: {
        title: 'Ce qui est livré',
        items: [
          'Design system et gabarits de pages',
          'CMS que votre équipe peut éditer',
          'Core Web Vitals au vert',
          'Données structurées et sitemap',
          'Analytique et événements de conversion',
          'Hébergement, SSL et déploiement',
        ],
      },
      problem: {
        heading: 'Un site qui semble correct et ne sert à rien.',
        beforeLabel: 'Aujourd’hui',
        afterLabel: 'Après lancement',
        pairs: [
          {
            before: 'Il est parfait sur un ordinateur et casse sur un téléphone.',
            after: 'Chaque mise en page pensée mobile d’abord, vérifiée sur quatre largeurs.',
          },
          {
            before: 'Personne ne peut changer une ligne sans développeur.',
            after: 'Un CMS que votre équipe met à jour seule.',
          },
          {
            before: 'Lent en 4G, invisible sur Google.',
            after: 'Images compressées, pages en cache et données structurées propres.',
          },
          {
            before: 'Aucune idée des pages qui apportent des demandes.',
            after: 'Événements et objectifs mesurés dès le premier clic.',
          },
        ],
      },
      deliverables: {
        heading: 'Ce que vous obtenez',
        intro: 'Un site que vous gérez vous-même, pas un fichier qu’il faut nous demander de modifier.',
      },
      subservices: [
        {
          title: 'Design du site',
          desc: 'Mises en page, typographie et composants définis comme un système, pour que les nouvelles pages restent cohérentes.',
        },
        {
          title: 'Intégration CMS',
          desc: 'Sanity, WordPress ou une administration sur mesure. Une seule interface simple pour publier.',
        },
        {
          title: 'E-commerce',
          desc: 'Catalogue, variantes, tunnel d’achat et prestataires de paiement configurés pour votre marché.',
        },
        {
          title: 'Performance & SEO',
          desc: 'Core Web Vitals, métadonnées, sitemap, redirections et maillage interne traités à la construction.',
        },
        {
          title: 'Analytique & suivi',
          desc: 'Événements GA4, objectifs et tableau de bord reliés aux actions qui génèrent des demandes.',
        },
      ],
      processHeading: 'Du brief au lancement',
      processIntro:
        'Chaque étape est cadrée, chiffrée et validée avant de commencer. Aucune facturation horaire, et rien ne démarre sans votre accord.',
      process: [
        { title: 'Brief', desc: 'Objectifs, audience, pages et indicateur de réussite.', duration: '3 à 5 jours' },
        { title: 'Structure', desc: 'Arborescence, briefs de pages et emplacements de contenu validés avant tout design.', duration: '1 semaine' },
        { title: 'Design', desc: 'Mises en page et système de composants, relus sur du vrai contenu.', duration: '2 à 3 semaines' },
        { title: 'Développement', desc: 'Intégration, CMS, suivi et travail de performance.', duration: '2 à 4 semaines' },
        { title: 'Lancement', desc: 'Redirections, vérifications, remise et formation.', duration: '3 à 5 jours' },
      ],
      engagementsHeading: 'Trois façons d’avancer',
      engagements: [
        {
          name: 'Landing',
          audience: 'Une campagne ou une page de lancement.',
          features: ['Une page, un message', 'Structure de contenu et mise en page', 'Analytique et formulaires', 'Deux séries de retours'],
        },
        {
          name: 'Site vitrine',
          audience: 'Un site d’entreprise de 5 à 15 pages.',
          features: ['Design system et gabarits', 'CMS et formation de l’équipe', 'Structure SEO et données structurées', 'Budget de performance', '30 jours de support après lancement'],
          featured: true,
        },
        {
          name: 'Commerce',
          audience: 'Une boutique avec de vraies commandes.',
          features: ['Catalogue et variantes', 'Tunnel d’achat et paiements', 'Règles de livraison et de taxe', 'Notifications de commande'],
        },
      ],
      faqs: [
        {
          q: 'Écrivez-vous le contenu ?',
          a: 'Nous le structurons, vous le maîtrisez. Vous recevez des briefs et des longueurs cibles ; le contenu fourni est intégré aux mises en page. Si vous avez besoin d’un rédacteur, nous pouvons en recommander un plutôt que d’inventer des promesses sur votre activité.',
        },
        {
          q: 'Sur quelle plateforme travaillez-vous ?',
          a: 'Next.js avec un CMS headless pour la plupart des sites, WooCommerce ou Shopify quand la logique commerciale y existe déjà. C’est le besoin qui choisit la plateforme, pas l’inverse.',
        },
        {
          q: 'Combien de temps prend un site ?',
          a: 'Une landing page se compte en jours. Un site vitrine demande généralement quatre à huit semaines après validation de la structure. La variable est la vitesse de vos contenus et retours, pas le développement.',
        },
        {
          q: 'Pouvons-nous le modifier nous-mêmes ?',
          a: 'Oui, c’est l’objet du CMS. Nous formons une ou deux personnes et laissons des notes écrites. Vous ne devriez pas avoir besoin de nous pour changer un prix ou publier un article.',
        },
        {
          q: 'Le SEO est-il inclus ?',
          a: 'Le SEO technique oui : métadonnées, titres sémantiques, sitemap, redirections, données structurées et Core Web Vitals. La stratégie de contenu et le netlinking sont des prestations séparées.',
        },
        {
          q: 'Qui héberge le site ?',
          a: 'Vercel ou votre propre infrastructure, avec les comptes à votre nom. Nous pouvons gérer l’hébergement si vous préférez un interlocuteur unique.',
        },
      ],
      faqIntro:
        'Les questions qui reviennent avant chaque projet. Si la vôtre n’y est pas, posez-la directement.',
      related: [
        { slug: 'web-apps', label: 'Applications web & plateformes', desc: 'Quand le site doit gérer des accès, des tableaux de bord ou des processus internes.' },
        { slug: 'business-systems', label: 'Systèmes de gestion & ERP', desc: 'Quand produits, stock et commandes doivent partager une seule base.' },
        { slug: 'integrations', label: 'Intégration de systèmes & données', desc: 'Quand le site doit parler à un CRM, un ERP ou la comptabilité.' },
      ],
    },
  },
  'web-apps': {
    en: {
      slug: 'web-apps',
      pillar: 'build',
      pillarLabel: 'Build',
      eyebrow: 'Web Apps & Platforms',
      h1: 'Software that fits the way you work.',
      subhead:
        'Portals, dashboards and internal tools for the processes that outgrew spreadsheets and email.',
      heroCard: {
        title: 'What ships',
        items: [
          'Discovery and workflow map',
          'Interface design',
          'Application build',
          'Roles and permissions',
          'API and database layer',
          'Deployment and handover',
        ],
      },
      problem: {
        heading: 'The process works until it has to scale.',
        beforeLabel: 'Today',
        afterLabel: 'With one application',
        pairs: [
          {
            before: 'Every request arrives by email or messaging.',
            after: 'One portal where requests are logged, assigned and tracked.',
          },
          {
            before: 'Three people keep the same spreadsheet open.',
            after: 'A database where two edits cannot overwrite each other.',
          },
          {
            before: 'Only one person knows how the process really works.',
            after: 'Rules written into the software, not into someone’s memory.',
          },
          {
            before: 'Reporting means exporting, merging and fixing formulas.',
            after: 'Live views built for the questions you ask every week.',
          },
        ],
      },
      deliverables: {
        heading: 'What you get',
        intro: 'A working application with its source code, documentation and trained users.',
      },
      subservices: [
        { title: 'Client & partner portals', desc: 'Secure logins where customers submit, track and download their own documents.' },
        { title: 'Internal tools', desc: 'Back-office screens for the work spreadsheets handle badly.' },
        { title: 'Operational dashboards', desc: 'Views built on your real data, not on last week’s export.' },
        { title: 'SaaS products', desc: 'Multi-tenant products with plans, billing and onboarding.' },
        { title: 'Workflow & permissions', desc: 'Roles, approvals and audit trails defined around your process.' },
      ],
      processHeading: 'From discovery to launch',
      processIntro:
        'Each stage is scoped, priced and approved before it starts. No hourly billing, and nothing begins without your sign-off.',
      process: [
        { title: 'Discovery', desc: 'Users, current process, exceptions and the data behind it.', duration: '1–2 weeks' },
        { title: 'Architecture', desc: 'Data model, roles, integrations and the delivery plan.', duration: '1 week' },
        { title: 'Design & build', desc: 'Screens, application logic and integrations in short iterations.', duration: '4–10 weeks' },
        { title: 'Launch & iterate', desc: 'Migration, training and a support window after go-live.', duration: '1–2 weeks' },
      ],
      engagementsHeading: 'Three ways to move',
      engagements: [
        {
          name: 'Single tool',
          audience: 'One process, one team.',
          features: ['One workflow end to end', 'Up to three user roles', 'Existing data imported', 'Training and documentation'],
        },
        {
          name: 'Platform',
          audience: 'Several teams on shared data.',
          features: ['Multiple modules', 'Roles and permissions', 'Reports and exports', 'API for other tools', 'Priority support'],
          featured: true,
        },
        {
          name: 'Product',
          audience: 'A SaaS you intend to sell.',
          features: ['Multi-tenant architecture', 'Billing and plans', 'Onboarding flow', 'Monitoring and backups'],
        },
      ],
      faqs: [
        {
          q: 'Is this the same as an ERP?',
          a: 'No. An ERP is a ready-made system configured to your process; a web app is built for a process no product covers. If a standard system already fits, we will say so. It is cheaper for you.',
        },
        {
          q: 'How is it priced?',
          a: 'It depends on the number of workflows and integrations, so we quote after discovery. You get a fixed price per stage, not an hourly estimate.',
        },
        {
          q: 'Can it connect to what we already use?',
          a: 'Yes: accounting, payment providers, email, storage or an existing database. If an API exists we integrate; if it does not, we document the alternative before quoting.',
        },
        {
          q: 'Who owns the code?',
          a: 'You do, at the end of the project. Repositories, accounts and documentation are transferred to you.',
        },
        {
          q: 'What happens after launch?',
          a: 'A support window is included. After that you can move to a maintenance retainer or keep the handover package and run it in-house.',
        },
      ],
      faqIntro:
        'The questions that come up before every project. If yours is not here, ask it directly.',
      related: [
        { slug: 'mobile-apps', label: 'Mobile Apps', desc: 'When the same workflow has to work away from a desk.' },
        { slug: 'integrations', label: 'Systems Integration & Data', desc: 'When the app has to talk to accounting or an older system.' },
        { slug: 'business-systems', label: 'Business Systems & ERP', desc: 'When a standard system covers more of the process than custom software.' },
      ],
    },
    fr: {
      slug: 'web-apps',
      pillar: 'build',
      pillarLabel: 'Création',
      eyebrow: 'Applications web & plateformes',
      h1: 'Un logiciel qui suit votre façon de travailler.',
      subhead:
        'Portails, tableaux de bord et outils internes pour les processus qui ont dépassé le tableur et l’e-mail.',
      heroCard: {
        title: 'Ce qui est livré',
        items: [
          'Cadrage et cartographie des flux',
          'Design de l’interface',
          'Développement de l’application',
          'Rôles et permissions',
          'API et base de données',
          'Déploiement et remise',
        ],
      },
      problem: {
        heading: 'Le processus tient jusqu’au moment de grandir.',
        beforeLabel: 'Aujourd’hui',
        afterLabel: 'Avec une application',
        pairs: [
          {
            before: 'Chaque demande arrive par e-mail ou messagerie.',
            after: 'Un portail unique où les demandes sont enregistrées, attribuées et suivies.',
          },
          {
            before: 'Trois personnes gardent le même tableur ouvert.',
            after: 'Une base où deux modifications ne peuvent pas s’écraser.',
          },
          {
            before: 'Une seule personne sait vraiment comment le processus fonctionne.',
            after: 'Les règles vivent dans le logiciel, pas dans la mémoire de quelqu’un.',
          },
          {
            before: 'Le reporting, c’est exporter, fusionner et corriger des formules.',
            after: 'Des vues à jour, pensées pour les questions de la semaine.',
          },
        ],
      },
      deliverables: {
        heading: 'Ce que vous obtenez',
        intro: 'Une application qui fonctionne, avec son code source, sa documentation et des utilisateurs formés.',
      },
      subservices: [
        { title: 'Portails clients & partenaires', desc: 'Accès sécurisés où vos clients déposent, suivent et téléchargent leurs documents.' },
        { title: 'Outils internes', desc: 'Écrans de back-office pour le travail que les tableurs gèrent mal.' },
        { title: 'Tableaux de bord opérationnels', desc: 'Des vues construites sur vos données réelles, pas sur l’export de la semaine dernière.' },
        { title: 'Produits SaaS', desc: 'Produits multi-clients avec offres, facturation et parcours d’activation.' },
        { title: 'Flux & permissions', desc: 'Rôles, validations et journal d’audit définis autour de votre processus.' },
      ],
      processHeading: 'Du cadrage au lancement',
      processIntro:
        'Chaque étape est cadrée, chiffrée et validée avant de commencer. Aucune facturation horaire, et rien ne démarre sans votre accord.',
      process: [
        { title: 'Cadrage', desc: 'Utilisateurs, processus actuel, exceptions et données sous-jacentes.', duration: '1 à 2 semaines' },
        { title: 'Architecture', desc: 'Modèle de données, rôles, intégrations et plan de livraison.', duration: '1 semaine' },
        { title: 'Design & développement', desc: 'Écrans, logique applicative et intégrations par itérations courtes.', duration: '4 à 10 semaines' },
        { title: 'Lancement & ajustements', desc: 'Migration, formation et fenêtre de support après la mise en service.', duration: '1 à 2 semaines' },
      ],
      engagementsHeading: 'Trois façons d’avancer',
      engagements: [
        {
          name: 'Outil unique',
          audience: 'Un processus, une équipe.',
          features: ['Un flux de bout en bout', 'Jusqu’à trois rôles', 'Données existantes importées', 'Formation et documentation'],
        },
        {
          name: 'Plateforme',
          audience: 'Plusieurs équipes sur des données partagées.',
          features: ['Plusieurs modules', 'Rôles et permissions', 'Rapports et exports', 'API pour les autres outils', 'Support prioritaire'],
          featured: true,
        },
        {
          name: 'Produit',
          audience: 'Un SaaS que vous voulez vendre.',
          features: ['Architecture multi-clients', 'Facturation et offres', 'Parcours d’activation', 'Supervision et sauvegardes'],
        },
      ],
      faqs: [
        {
          q: 'Est-ce la même chose qu’un ERP ?',
          a: 'Non. Un ERP est un système existant configuré pour votre processus ; une application web est développée pour un processus qu’aucun produit ne couvre. Si un système standard convient déjà, nous vous le dirons. C’est moins cher pour vous.',
        },
        {
          q: 'Comment est fixé le prix ?',
          a: 'Il dépend du nombre de flux et d’intégrations : nous chiffrons après le cadrage. Vous obtenez un prix fixe par étape, pas une estimation horaire.',
        },
        {
          q: 'Peut-on la connecter à nos outils actuels ?',
          a: 'Oui : comptabilité, prestataires de paiement, e-mail, stockage ou base existante. S’il existe une API, nous l’intégrons ; sinon, nous documentons l’alternative avant de chiffrer.',
        },
        {
          q: 'À qui appartient le code ?',
          a: 'À vous, à la fin du projet. Dépôts, comptes et documentation sont transférés à votre nom.',
        },
        {
          q: 'Que se passe-t-il après le lancement ?',
          a: 'Une fenêtre de support est incluse. Ensuite, vous pouvez passer à un forfait de maintenance ou garder le paquet de remise et l’exploiter en interne.',
        },
      ],
      faqIntro:
        'Les questions qui reviennent avant chaque projet. Si la vôtre n’y est pas, posez-la directement.',
      related: [
        { slug: 'mobile-apps', label: 'Applications mobiles', desc: 'Quand le même flux doit fonctionner hors du bureau.' },
        { slug: 'integrations', label: 'Intégration de systèmes & données', desc: 'Quand l’application doit parler à la comptabilité ou à un ancien système.' },
        { slug: 'business-systems', label: 'Systèmes de gestion & ERP', desc: 'Quand un système standard couvre une plus grande partie du processus.' },
      ],
    },
  },
  'mobile-apps': {
    en: {
      slug: 'mobile-apps',
      pillar: 'build',
      pillarLabel: 'Build',
      eyebrow: 'Mobile Apps',
      h1: 'The part of your system that fits in a pocket.',
      subhead:
        'iOS and Android apps for field teams, customers and operators, connected to the same data as your back office.',
      heroCard: {
        title: 'What ships',
        items: [
          'Interface design for both platforms',
          'Cross-platform or native build',
          'Offline handling and sync',
          'Push notifications',
          'Store submission',
          'Update pipeline',
        ],
      },
      problem: {
        heading: 'Your team works in the field. Your software does not.',
        beforeLabel: 'Today',
        afterLabel: 'With the app',
        pairs: [
          {
            before: 'Field staff photograph documents and retype them at night.',
            after: 'Capture happens on the phone, in the moment.',
          },
          {
            before: 'No signal means no work.',
            after: 'An offline queue that syncs when the connection returns.',
          },
          {
            before: 'Customers call to ask where their order is.',
            after: 'Live status in their own app.',
          },
          {
            before: 'Two versions of the truth: phone notes and the office system.',
            after: 'One shared dataset, synced both ways.',
          },
        ],
      },
      deliverables: {
        heading: 'What you get',
        intro: 'An app published under your account, with the store listings and update pipeline in place.',
      },
      subservices: [
        { title: 'Customer apps', desc: 'Booking, ordering, loyalty or account management in your customer’s pocket.' },
        { title: 'Field operations', desc: 'Routes, checklists, photos and signatures captured on site.' },
        { title: 'Internal apps', desc: 'Approvals and dashboards for managers away from a desk.' },
        { title: 'Offline-first tools', desc: 'Work continues without signal, then syncs cleanly.' },
        { title: 'Store deployment', desc: 'App Store and Play Console submissions handled for you.' },
      ],
      processHeading: 'From scope to release',
      processIntro:
        'Each stage is scoped, priced and approved before it starts. No hourly billing, and nothing begins without your sign-off.',
      process: [
        { title: 'Scope', desc: 'Platforms, devices, offline rules and the flows that matter.', duration: '1 week' },
        { title: 'Design', desc: 'Screens and interactions tested on real devices early.', duration: '2–3 weeks' },
        { title: 'Build', desc: 'Application, API and sync layer developed in iterations.', duration: '6–12 weeks' },
        { title: 'Release', desc: 'Store submission, beta testing and staged rollout.', duration: '1–2 weeks' },
      ],
      engagementsHeading: 'Three ways to move',
      engagements: [
        {
          name: 'Companion app',
          audience: 'One app beside an existing system.',
          features: ['Three core flows', 'Push notifications', 'Store submission', 'Source code handover'],
        },
        {
          name: 'Business app',
          audience: 'A tool your team uses daily.',
          features: ['Offline support', 'Roles and permissions', 'Integration with your back office', 'Beta distribution', '90-day support window'],
          featured: true,
        },
        {
          name: 'Consumer product',
          audience: 'An app for your customers.',
          features: ['Onboarding and accounts', 'Payments', 'Analytics and crash reporting', 'Release pipeline'],
        },
      ],
      faqs: [
        {
          q: 'Native or cross-platform?',
          a: 'Cross-platform for most business apps: one codebase, both stores. Native when the app depends on hardware or performance that cross-platform handles badly.',
        },
        {
          q: 'Do we need a new backend?',
          a: 'Usually not. If your system already exposes an API, the app connects to it. If it does not, we design the API as part of the project.',
        },
        {
          q: 'How long does store review take?',
          a: 'Apple typically reviews in one to three days, Google in hours to a few days. We handle submission, but review timing is outside anyone’s control.',
        },
        {
          q: 'What about updates?',
          a: 'Updates ship through the same pipeline we set up. Most business apps need a release every few weeks, not every week.',
        },
        {
          q: 'Who owns the app?',
          a: 'You do: store accounts, signing keys and source code are handed over.',
        },
      ],
      faqIntro:
        'The questions that come up before every project. If yours is not here, ask it directly.',
      related: [
        { slug: 'web-apps', label: 'Web Apps & Platforms', desc: 'When the same workflow also has to run on a desktop.' },
        { slug: 'integrations', label: 'Systems Integration & Data', desc: 'When the app depends on data from several systems.' },
        { slug: 'ai-automation', label: 'AI & Workflow Automation', desc: 'When what the app captures should trigger an automated workflow.' },
      ],
    },
    fr: {
      slug: 'mobile-apps',
      pillar: 'build',
      pillarLabel: 'Création',
      eyebrow: 'Applications mobiles',
      h1: 'La partie de votre système qui tient dans la poche.',
      subhead:
        'Applications iOS et Android pour les équipes terrain, vos clients et vos opérateurs, connectées aux mêmes données que votre back-office.',
      heroCard: {
        title: 'Ce qui est livré',
        items: [
          'Design d’interface pour les deux plateformes',
          'Développement multiplateforme ou natif',
          'Gestion hors ligne et synchronisation',
          'Notifications push',
          'Publication sur les stores',
          'Chaîne de mise à jour',
        ],
      },
      problem: {
        heading: 'Votre équipe travaille sur le terrain. Pas votre logiciel.',
        beforeLabel: 'Aujourd’hui',
        afterLabel: 'Avec l’application',
        pairs: [
          {
            before: 'Les équipes photographient les documents et les ressaisissent le soir.',
            after: 'La saisie se fait sur le téléphone, au moment même.',
          },
          {
            before: 'Pas de réseau, pas de travail.',
            after: 'Une file hors ligne qui se synchronise au retour de la connexion.',
          },
          {
            before: 'Les clients appellent pour savoir où en est leur commande.',
            after: 'Le statut en direct dans leur propre application.',
          },
          {
            before: 'Deux versions de la vérité : les notes du téléphone et le système du bureau.',
            after: 'Une seule base partagée, synchronisée dans les deux sens.',
          },
        ],
      },
      deliverables: {
        heading: 'Ce que vous obtenez',
        intro: 'Une application publiée sous votre compte, avec les fiches stores et la chaîne de mise à jour en place.',
      },
      subservices: [
        { title: 'Applications clients', desc: 'Réservation, commande, fidélité ou gestion de compte dans la poche de votre client.' },
        { title: 'Opérations terrain', desc: 'Tournées, checklists, photos et signatures capturées sur place.' },
        { title: 'Applications internes', desc: 'Validations et tableaux de bord pour les responsables hors du bureau.' },
        { title: 'Outils hors ligne', desc: 'Le travail continue sans réseau, puis se synchronise proprement.' },
        { title: 'Publication stores', desc: 'Soumissions App Store et Play Console gérées pour vous.' },
      ],
      processHeading: 'Du périmètre à la publication',
      processIntro:
        'Chaque étape est cadrée, chiffrée et validée avant de commencer. Aucune facturation horaire, et rien ne démarre sans votre accord.',
      process: [
        { title: 'Périmètre', desc: 'Plateformes, appareils, règles hors ligne et flux essentiels.', duration: '1 semaine' },
        { title: 'Design', desc: 'Écrans et interactions testés tôt sur de vrais appareils.', duration: '2 à 3 semaines' },
        { title: 'Développement', desc: 'Application, API et couche de synchronisation par itérations.', duration: '6 à 12 semaines' },
        { title: 'Publication', desc: 'Soumission aux stores, bêta et déploiement progressif.', duration: '1 à 2 semaines' },
      ],
      engagementsHeading: 'Trois façons d’avancer',
      engagements: [
        {
          name: 'Application compagnon',
          audience: 'Une application à côté d’un système existant.',
          features: ['Trois flux essentiels', 'Notifications push', 'Publication sur les stores', 'Remise du code source'],
        },
        {
          name: 'Application métier',
          audience: 'Un outil utilisé chaque jour par votre équipe.',
          features: ['Fonctionnement hors ligne', 'Rôles et permissions', 'Intégration au back-office', 'Distribution bêta', '90 jours de support'],
          featured: true,
        },
        {
          name: 'Produit grand public',
          audience: 'Une application pour vos clients.',
          features: ['Inscription et comptes', 'Paiements', 'Analytique et rapports de crash', 'Chaîne de publication'],
        },
      ],
      faqs: [
        {
          q: 'Natif ou multiplateforme ?',
          a: 'Multiplateforme pour la plupart des applications métier : une base de code, les deux stores. Natif quand l’application dépend du matériel ou de performances que le multiplateforme gère mal.',
        },
        {
          q: 'Faut-il un nouveau backend ?',
          a: 'En général non. Si votre système expose déjà une API, l’application s’y connecte. Sinon, nous concevons l’API dans le cadre du projet.',
        },
        {
          q: 'Combien de temps prend la validation des stores ?',
          a: 'Apple valide généralement en un à trois jours, Google en quelques heures à quelques jours. Nous gérons la soumission, mais le délai de validation ne dépend de personne.',
        },
        {
          q: 'Et les mises à jour ?',
          a: 'Elles passent par la même chaîne que nous mettons en place. La plupart des applications métier sortent une version toutes les quelques semaines, pas chaque semaine.',
        },
        {
          q: 'À qui appartient l’application ?',
          a: 'À vous : comptes stores, clés de signature et code source sont remis.',
        },
      ],
      faqIntro:
        'Les questions qui reviennent avant chaque projet. Si la vôtre n’y est pas, posez-la directement.',
      related: [
        { slug: 'web-apps', label: 'Applications web & plateformes', desc: 'Quand le même flux doit aussi tourner sur ordinateur.' },
        { slug: 'integrations', label: 'Intégration de systèmes & données', desc: 'Quand l’application dépend de données issues de plusieurs systèmes.' },
        { slug: 'ai-automation', label: 'IA & automatisation', desc: 'Quand ce que l’application capture doit déclencher un workflow automatisé.' },
      ],
    },
  },
  integrations: {
    en: {
      slug: 'integrations',
      pillar: 'systems',
      pillarLabel: 'Systems',
      eyebrow: 'Systems Integration & Data',
      h1: 'Your tools should agree with each other.',
      subhead:
        'APIs, migrations and connectors that move data between the systems you already pay for, without a person copying and pasting.',
      heroCard: {
        title: 'What ships',
        items: [
          'Integration map',
          'API connectors',
          'Field-by-field mapping',
          'Error handling and retries',
          'Migration scripts',
          'Monitoring and logs',
        ],
      },
      problem: {
        heading: 'The same customer, five different records.',
        beforeLabel: 'Today',
        afterLabel: 'Connected',
        pairs: [
          {
            before: 'Orders are retyped from the shop into accounting.',
            after: 'Orders posted once, appearing in both systems.',
          },
          {
            before: 'One product has three prices depending on the file.',
            after: 'A single product catalogue as the source of truth.',
          },
          {
            before: 'When a sync fails, nobody notices for a week.',
            after: 'Failures retried and alerted the same hour.',
          },
          {
            before: 'The old system cannot be switched off because of its history.',
            after: 'History migrated, verified and archived before cutover.',
          },
        ],
      },
      deliverables: {
        heading: 'What you get',
        intro: 'A documented integration you can monitor, with the mapping written down.',
      },
      subservices: [
        { title: 'API integrations', desc: 'REST and GraphQL connections between the tools you already use.' },
        { title: 'Data migration', desc: 'Cleaning, mapping and importing records from old systems.' },
        { title: 'Middleware', desc: 'A service that normalises and routes data between systems.' },
        { title: 'Accounting & payments', desc: 'Invoices, reconciliation and payment providers connected end to end.' },
        { title: 'Monitoring', desc: 'Logs, alerts and retries so failures are visible, not silent.' },
      ],
      processHeading: 'From audit to cutover',
      processIntro:
        'Each stage is scoped, priced and approved before it starts. No hourly billing, and nothing begins without your sign-off.',
      process: [
        { title: 'Audit', desc: 'Systems, owners, volumes and the fields that actually matter.', duration: '1 week' },
        { title: 'Mapping', desc: 'Field-by-field mapping and rules for conflicts.', duration: '1 week' },
        { title: 'Build', desc: 'Connectors, migration scripts and error handling.', duration: '2–6 weeks' },
        { title: 'Cutover', desc: 'Parallel run, verification and switch-off.', duration: '1 week' },
      ],
      engagementsHeading: 'Three ways to move',
      engagements: [
        {
          name: 'Connector',
          audience: 'Two systems, one direction.',
          features: ['One integration', 'Scheduled or event-driven', 'Error alerts', 'Documentation'],
        },
        {
          name: 'Migration',
          audience: 'Replace or consolidate a system.',
          features: ['Full data audit', 'Cleaning and mapping', 'Parallel run', 'Verification report', 'Rollback plan'],
          featured: true,
        },
        {
          name: 'Platform',
          audience: 'Several systems, ongoing.',
          features: ['Multiple connectors', 'Central monitoring', 'Change management', 'Priority support'],
        },
      ],
      faqs: [
        {
          q: 'What if a tool has no API?',
          a: 'Then the options are a database connection, a file exchange or an automation layer. We tell you which one is stable before quoting, rather than promising a clean integration that does not exist.',
        },
        {
          q: 'How do you handle duplicates?',
          a: 'By defining a key per entity before migration and reconciling conflicts with your team. The mapping document is signed off before any data changes.',
        },
        {
          q: 'Can we keep the old system running?',
          a: 'Yes, in parallel. That is how cutover should work. Both systems live until the new one is verified.',
        },
        {
          q: 'What happens when a sync fails?',
          a: 'It retries, then alerts. Failures are logged with the payload so they can be replayed, not lost.',
        },
        {
          q: 'Do you own our data?',
          a: 'No. Data stays in your systems; we work on copies and delete them at the end of the project.',
        },
      ],
      faqIntro:
        'The questions that come up before every project. If yours is not here, ask it directly.',
      related: [
        { slug: 'business-systems', label: 'Business Systems & ERP', desc: 'When several tools should become one system.' },
        { slug: 'ai-automation', label: 'AI & Workflow Automation', desc: 'When the integrated data should trigger automated workflows.' },
        { slug: 'websites', label: 'Websites & E-commerce', desc: 'When the connection is for a storefront or a customer portal.' },
      ],
    },
    fr: {
      slug: 'integrations',
      pillar: 'systems',
      pillarLabel: 'Systèmes',
      eyebrow: 'Intégration de systèmes & données',
      h1: 'Vos outils devraient être d’accord entre eux.',
      subhead:
        'API, migrations et connecteurs qui font circuler les données entre les systèmes que vous payez déjà, sans personne pour copier-coller.',
      heroCard: {
        title: 'Ce qui est livré',
        items: [
          'Cartographie des intégrations',
          'Connecteurs API',
          'Correspondance champ par champ',
          'Gestion des erreurs et reprises',
          'Scripts de migration',
          'Supervision et journaux',
        ],
      },
      problem: {
        heading: 'Le même client, cinq fiches différentes.',
        beforeLabel: 'Aujourd’hui',
        afterLabel: 'Connecté',
        pairs: [
          {
            before: 'Les commandes sont ressaisies de la boutique vers la comptabilité.',
            after: 'Les commandes sont saisies une fois et apparaissent dans les deux systèmes.',
          },
          {
            before: 'Un produit a trois prix selon le fichier.',
            after: 'Un catalogue produit unique comme source de vérité.',
          },
          {
            before: 'Quand une synchronisation échoue, personne ne le voit pendant une semaine.',
            after: 'Les échecs sont repris et signalés dans l’heure.',
          },
          {
            before: 'L’ancien système ne peut pas être coupé à cause de son historique.',
            after: 'L’historique est migré, vérifié et archivé avant la bascule.',
          },
        ],
      },
      deliverables: {
        heading: 'Ce que vous obtenez',
        intro: 'Une intégration documentée et supervisable, avec la correspondance des données écrite.',
      },
      subservices: [
        { title: 'Intégrations API', desc: 'Connexions REST et GraphQL entre les outils que vous utilisez déjà.' },
        { title: 'Migration de données', desc: 'Nettoyage, correspondance et import des enregistrements des anciens systèmes.' },
        { title: 'Middleware', desc: 'Un service qui normalise et route les données entre systèmes.' },
        { title: 'Comptabilité & paiements', desc: 'Factures, rapprochement et prestataires de paiement connectés de bout en bout.' },
        { title: 'Supervision', desc: 'Journaux, alertes et reprises pour que les échecs soient visibles, pas silencieux.' },
      ],
      processHeading: 'De l’audit à la bascule',
      processIntro:
        'Chaque étape est cadrée, chiffrée et validée avant de commencer. Aucune facturation horaire, et rien ne démarre sans votre accord.',
      process: [
        { title: 'Audit', desc: 'Systèmes, responsables, volumes et champs réellement importants.', duration: '1 semaine' },
        { title: 'Correspondance', desc: 'Correspondance champ par champ et règles de conflit.', duration: '1 semaine' },
        { title: 'Développement', desc: 'Connecteurs, scripts de migration et gestion des erreurs.', duration: '2 à 6 semaines' },
        { title: 'Bascule', desc: 'Fonctionnement en parallèle, vérification et arrêt de l’ancien.', duration: '1 semaine' },
      ],
      engagementsHeading: 'Trois façons d’avancer',
      engagements: [
        {
          name: 'Connecteur',
          audience: 'Deux systèmes, un seul sens.',
          features: ['Une intégration', 'Planifiée ou événementielle', 'Alertes d’erreur', 'Documentation'],
        },
        {
          name: 'Migration',
          audience: 'Remplacer ou consolider un système.',
          features: ['Audit complet des données', 'Nettoyage et correspondance', 'Marche en parallèle', 'Rapport de vérification', 'Plan de retour arrière'],
          featured: true,
        },
        {
          name: 'Plateforme',
          audience: 'Plusieurs systèmes, en continu.',
          features: ['Plusieurs connecteurs', 'Supervision centralisée', 'Gestion des changements', 'Support prioritaire'],
        },
      ],
      faqs: [
        {
          q: 'Et si un outil n’a pas d’API ?',
          a: 'Les options sont une connexion directe à la base, un échange de fichiers ou une couche d’automatisation. Nous vous disons laquelle est stable avant de chiffrer, plutôt que de promettre une intégration propre qui n’existe pas.',
        },
        {
          q: 'Comment gérez-vous les doublons ?',
          a: 'En définissant une clé par entité avant la migration et en arbitrant les conflits avec votre équipe. Le document de correspondance est validé avant toute modification des données.',
        },
        {
          q: 'Peut-on garder l’ancien système en marche ?',
          a: 'Oui, en parallèle. C’est ainsi que doit se faire une bascule. Les deux systèmes vivent jusqu’à la vérification du nouveau.',
        },
        {
          q: 'Que se passe-t-il si une synchronisation échoue ?',
          a: 'Elle est reprise, puis signalée. Les échecs sont journalisés avec la charge utile afin de pouvoir être rejoués, pas perdus.',
        },
        {
          q: 'Possédez-vous nos données ?',
          a: 'Non. Les données restent dans vos systèmes ; nous travaillons sur des copies que nous supprimons à la fin du projet.',
        },
      ],
      faqIntro:
        'Les questions qui reviennent avant chaque projet. Si la vôtre n’y est pas, posez-la directement.',
      related: [
        { slug: 'business-systems', label: 'Systèmes de gestion & ERP', desc: 'Quand plusieurs outils devraient devenir un seul système.' },
        { slug: 'ai-automation', label: 'IA & automatisation', desc: 'Quand les données intégrées doivent déclencher des workflows automatisés.' },
        { slug: 'websites', label: 'Sites web & e-commerce', desc: 'Quand la connexion concerne une boutique ou un portail client.' },
      ],
    },
  },
  'ai-automation': {
    en: {
      slug: 'ai-automation',
      pillar: 'intelligence',
      pillarLabel: 'Intelligence',
      eyebrow: 'AI & Workflow Automation',
      h1: 'Automate the work, not the judgement.',
      subhead:
        'Agents and workflows that handle the repetitive steps, with a human approving anything that carries risk.',
      heroCard: {
        title: 'What ships',
        items: [
          'Process audit',
          'Automation design',
          'Agent or workflow build',
          'Approval steps',
          'Evaluation set',
          'Monitoring and logs',
        ],
      },
      problem: {
        heading: 'Your team spends the day moving information.',
        beforeLabel: 'Today',
        afterLabel: 'Automated',
        pairs: [
          {
            before: 'Invoices are read and typed by hand.',
            after: 'Documents parsed, values extracted, exceptions flagged.',
          },
          {
            before: 'Every enquiry gets the same questions answered again.',
            after: 'A first reply drafted from your own material.',
          },
          {
            before: 'Someone copies updates between three tools.',
            after: 'One workflow that keeps them consistent.',
          },
          {
            before: 'Nobody knows which automation broke last week.',
            after: 'Every run logged, with failures visible and replayable.',
          },
        ],
      },
      deliverables: {
        heading: 'What you get',
        intro: 'An automation you can inspect, with the decisions it makes written down.',
      },
      subservices: [
        { title: 'Document processing', desc: 'Invoices, contracts and forms read into structured data.' },
        { title: 'Support automation', desc: 'Drafts and replies grounded in your own knowledge base.' },
        { title: 'Internal search', desc: 'Ask a question, get the answer and the source it came from.' },
        { title: 'Workflow automation', desc: 'Triggers, approvals and handoffs between systems.' },
        { title: 'Evaluation & guardrails', desc: 'Test sets, confidence thresholds and human review.' },
      ],
      processHeading: 'From pilot to production',
      processIntro:
        'Each stage is scoped, priced and approved before it starts. No hourly billing, and nothing begins without your sign-off.',
      process: [
        { title: 'Audit', desc: 'Where the hours go and which steps are safe to automate.', duration: '1 week' },
        { title: 'Prototype', desc: 'A narrow version on real examples, measured.', duration: '1–2 weeks' },
        { title: 'Build', desc: 'Integration, guardrails and the review step.', duration: '3–6 weeks' },
        { title: 'Monitor', desc: 'Logs, evaluation and tuning after go-live.', duration: 'ongoing' },
      ],
      engagementsHeading: 'Three ways to move',
      engagements: [
        {
          name: 'Pilot',
          audience: 'One process, measured.',
          features: ['One workflow', 'Up to two integrations', 'Human review step', 'Report with accuracy and time saved'],
        },
        {
          name: 'Production',
          audience: 'Automation in daily use.',
          features: ['Several workflows', 'Monitoring and alerts', 'Evaluation set', 'Team training', 'Support window'],
          featured: true,
        },
        {
          name: 'Embedded',
          audience: 'Ongoing automation work.',
          features: ['Monthly capacity', 'Priority queue', 'Quarterly review'],
        },
      ],
      faqs: [
        {
          q: 'Will it replace my team?',
          a: 'No. We automate the copying, extracting and retyping. Judgement, exceptions and client relationships stay with people. Every flow carries an approval step wherever there is risk.',
        },
        {
          q: 'What model do you use?',
          a: 'Whichever fits the task and your data rules, hosted or open-weight. The choice is documented so the system is not tied to one provider.',
        },
        {
          q: 'Is our data used to train models?',
          a: 'Not with hosted providers set to no-training, and not with the models we run ourselves. That constraint is part of the design, not an afterthought.',
        },
        {
          q: 'What if it gets something wrong?',
          a: 'Confidence thresholds route uncertain cases to a person, and every run is logged. You see the error rate before it handles real volume.',
        },
        {
          q: 'How do we start?',
          a: 'With one process that is boring, frequent and measurable. A pilot answers whether it is worth scaling.',
        },
      ],
      faqIntro:
        'The questions that come up before every project. If yours is not here, ask it directly.',
      related: [
        { slug: 'websites', label: 'Websites & E-commerce', desc: 'When the automation starts with what the site captures.' },
        { slug: 'integrations', label: 'Systems Integration & Data', desc: 'When the workflow has to reach several systems.' },
        { slug: 'business-systems', label: 'Business Systems & ERP', desc: 'When the data being automated lives in an ERP.' },
      ],
    },
    fr: {
      slug: 'ai-automation',
      pillar: 'intelligence',
      pillarLabel: 'Intelligence',
      eyebrow: 'IA & automatisation',
      h1: 'Automatisez le travail, pas le jugement.',
      subhead:
        'Agents et workflows qui prennent en charge les étapes répétitives, avec une validation humaine dès qu’il y a un risque.',
      heroCard: {
        title: 'Ce qui est livré',
        items: [
          'Audit du processus',
          'Conception de l’automatisation',
          'Développement de l’agent ou du workflow',
          'Étapes de validation',
          'Jeu d’évaluation',
          'Supervision et journaux',
        ],
      },
      problem: {
        heading: 'Votre équipe passe la journée à déplacer de l’information.',
        beforeLabel: 'Aujourd’hui',
        afterLabel: 'Automatisé',
        pairs: [
          {
            before: 'Les factures sont lues et saisies à la main.',
            after: 'Documents analysés, valeurs extraites, exceptions signalées.',
          },
          {
            before: 'Chaque demande reçoit les mêmes réponses aux mêmes questions.',
            after: 'Une première réponse rédigée à partir de vos propres documents.',
          },
          {
            before: 'Quelqu’un recopie les mises à jour entre trois outils.',
            after: 'Un workflow qui les garde cohérents.',
          },
          {
            before: 'Personne ne sait quelle automatisation a cassé la semaine dernière.',
            after: 'Chaque exécution journalisée, les échecs visibles et rejouables.',
          },
        ],
      },
      deliverables: {
        heading: 'Ce que vous obtenez',
        intro: 'Une automatisation inspectable, avec les décisions qu’elle prend écrites noir sur blanc.',
      },
      subservices: [
        { title: 'Traitement de documents', desc: 'Factures, contrats et formulaires lus et transformés en données structurées.' },
        { title: 'Automatisation du support', desc: 'Brouillons et réponses appuyés sur votre propre base de connaissances.' },
        { title: 'Recherche interne', desc: 'Une question, une réponse, et la source d’où elle vient.' },
        { title: 'Automatisation des flux', desc: 'Déclencheurs, validations et transmissions entre systèmes.' },
        { title: 'Évaluation & garde-fous', desc: 'Jeux de test, seuils de confiance et relecture humaine.' },
      ],
      processHeading: 'Du pilote à la production',
      processIntro:
        'Chaque étape est cadrée, chiffrée et validée avant de commencer. Aucune facturation horaire, et rien ne démarre sans votre accord.',
      process: [
        { title: 'Audit', desc: 'Où passent les heures et quelles étapes peuvent être automatisées sans risque.', duration: '1 semaine' },
        { title: 'Prototype', desc: 'Une version restreinte sur de vrais exemples, mesurée.', duration: '1 à 2 semaines' },
        { title: 'Développement', desc: 'Intégration, garde-fous et étape de validation.', duration: '3 à 6 semaines' },
        { title: 'Supervision', desc: 'Journaux, évaluation et réglages après la mise en service.', duration: 'en continu' },
      ],
      engagementsHeading: 'Trois façons d’avancer',
      engagements: [
        {
          name: 'Pilote',
          audience: 'Un processus, mesuré.',
          features: ['Un workflow', 'Jusqu’à deux intégrations', 'Étape de relecture humaine', 'Rapport précision et temps gagné'],
        },
        {
          name: 'Production',
          audience: 'Une automatisation utilisée chaque jour.',
          features: ['Plusieurs workflows', 'Supervision et alertes', 'Jeu d’évaluation', 'Formation de l’équipe', 'Fenêtre de support'],
          featured: true,
        },
        {
          name: 'Intégré',
          audience: 'Un travail d’automatisation continu.',
          features: ['Capacité mensuelle', 'File prioritaire', 'Revue trimestrielle'],
        },
      ],
      faqs: [
        {
          q: 'Cela va-t-il remplacer mon équipe ?',
          a: 'Non. Nous automatisons la copie, l’extraction et la ressaisie. Le jugement, les exceptions et la relation client restent humains. Chaque flux comporte une validation partout où il y a un risque.',
        },
        {
          q: 'Quel modèle utilisez-vous ?',
          a: 'Celui qui convient à la tâche et à vos règles de données, hébergé ou open-weight. Le choix est documenté pour que le système ne dépende pas d’un seul fournisseur.',
        },
        {
          q: 'Nos données servent-elles à entraîner des modèles ?',
          a: 'Non, ni chez les fournisseurs configurés sans entraînement, ni avec les modèles que nous hébergeons nous-mêmes. Cette contrainte fait partie de la conception, pas d’un ajustement après coup.',
        },
        {
          q: 'Et si l’automatisation se trompe ?',
          a: 'Des seuils de confiance envoient les cas incertains vers une personne, et chaque exécution est journalisée. Vous voyez le taux d’erreur avant de traiter du volume réel.',
        },
        {
          q: 'Comment commencer ?',
          a: 'Par un processus ennuyeux, fréquent et mesurable. Le pilote répond à la question : est-ce que cela vaut la peine d’être généralisé ?',
        },
      ],
      faqIntro:
        'Les questions qui reviennent avant chaque projet. Si la vôtre n’y est pas, posez-la directement.',
      related: [
        { slug: 'websites', label: 'Sites web & e-commerce', desc: 'Quand l’automatisation part de ce que le site capture.' },
        { slug: 'integrations', label: 'Intégration de systèmes & données', desc: 'Quand le workflow doit atteindre plusieurs systèmes.' },
        { slug: 'business-systems', label: 'Systèmes de gestion & ERP', desc: 'Quand les données automatisées vivent dans un ERP.' },
      ],
    },
  },
};

