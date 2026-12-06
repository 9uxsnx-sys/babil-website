import type { Locale } from './locale';

export const servicesPageCopy: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    intro: string;
    servicesLabel: string;
    servicesHeading: string;
    servicesIntro: string;
    disciplinesLabel: string;
    disciplines: { key: string; label: string; question: string; description: string }[];
    processLabel: string;
    processHeading: string;
    processIntro: string;
    process: { title: string; desc: string }[];
    termsLabel: string;
    terms: { title: string; desc: string }[];
    faqLabel: string;
    faqHeading: string;
    faqIntro: string;
    faqs: { q: string; a: string }[];
    ctaHeading: string;
    ctaLabel: string;
  }
> = {
  en: {
    eyebrow: 'Services',
    title: 'Six services across three disciplines, built and handed over by one team.',
    intro:
      'Most agencies hand you a list. We build the website, the system behind it and the automation on top, with the same engineers from the first call to the handover.',
    servicesLabel: 'Services',
    servicesHeading: 'What we build',
    servicesIntro:
      'Six services, three disciplines. Every card opens a page with the scope, the process and the engagement models.',
    disciplinesLabel: 'The three disciplines',
    disciplines: [
      {
        key: 'build',
        label: 'Build',
        question: 'I need something that does not exist yet.',
        description: 'Websites, web apps and mobile apps, designed and engineered from a blank page.',
      },
      {
        key: 'systems',
        label: 'Systems',
        question: 'My business runs on spreadsheets.',
        description: 'Business systems, ERP and integrations that put one database under the work.',
      },
      {
        key: 'intelligence',
        label: 'Intelligence',
        question: 'My team wastes hours on repetitive work.',
        description: 'AI automation and analytics that remove the copying without removing the judgement.',
      },
    ],
    processLabel: 'How it runs',
    processHeading: 'The same four steps, whatever the service.',
    processIntro:
      'Scope first, price second, build third, hand over fourth. No hourly billing, and nothing starts without your sign-off.',
    process: [
      {
        title: 'Call & scope',
        desc: 'Thirty minutes on how you work and where the time is lost. You leave with an honest answer on whether we are the right fit.',
      },
      {
        title: 'Written scope',
        desc: 'A document with modules, stages, timeline and a fixed price per stage. You approve it before anything is built.',
      },
      {
        title: 'Build in stages',
        desc: 'Each stage is demonstrated and accepted before the next one starts. You see progress, not status reports.',
      },
      {
        title: 'Handover',
        desc: 'Code, accounts and documentation in your name, training for your team, and a support window after go-live.',
      },
    ],
    termsLabel: 'What stays the same',
    terms: [
      {
        title: 'Fixed price per stage',
        desc: 'Quoted in the scope document. Changes are quoted before they are built, never billed by the hour.',
      },
      {
        title: 'You own everything',
        desc: 'Code, configuration and data are handed over at the end. No licence is held by us.',
      },
      {
        title: '30 days after go-live',
        desc: 'Support is included while your team settles into the new system.',
      },
    ],
    faqLabel: 'Questions',
    faqHeading: 'Before you get in touch',
    faqIntro:
      'The questions that decide whether a project works. If yours is not here, ask it directly.',
    faqs: [
      {
        q: 'How is a project priced?',
        a: 'There is no public price list: two projects with the same modules can differ by data quality and team size. After the call we write a scope document and quote a fixed price per stage. No hourly billing.',
      },
      {
        q: 'How long does a project take?',
        a: 'A landing page is days, a marketing site four to eight weeks, a business system two to four months, an app six to twelve weeks. The plan in the scope document is dated, so you can hold us to it.',
      },
      {
        q: 'Do we own the code and the data?',
        a: 'Yes. Repositories, accounts, documentation and data are transferred to you at handover. We hold no licence over your work.',
      },
      {
        q: 'Can you work with our existing team or agency?',
        a: 'Yes. We work alongside in-house teams, take over a half-finished build after an audit, or handle one layer, integrations for example, while your team owns the rest.',
      },
      {
        q: 'What if we are not sure which service we need?',
        a: 'That is what the first call is for. Most projects start as one service and turn out to need two: a website that needs a CRM behind it, or an ERP whose data has to be reported on.',
      },
      {
        q: 'What happens after launch?',
        a: 'A 30-day support window is included. After that you can move to a maintenance contract or take the handover package and run it in-house.',
      },
    ],
    ctaHeading: 'Ready to replace the workaround?',
    ctaLabel: 'Book a 30-minute call',
  },
  fr: {
    eyebrow: 'Services',
    title: 'Six services, trois disciplines, une seule équipe.',
    intro:
      'La plupart des agences vous remettent une liste. Nous construisons le site, le système derrière et l’automatisation au-dessus, avec les mêmes ingénieurs du premier appel à la remise.',
    servicesLabel: 'Services',
    servicesHeading: 'Ce que nous construisons',
    servicesIntro:
      'Six services, trois disciplines. Chaque carte ouvre une page avec le périmètre, le déroulement et les formules d’engagement.',
    disciplinesLabel: 'Les trois disciplines',
    disciplines: [
      {
        key: 'build',
        label: 'Création',
        question: 'J’ai besoin de quelque chose qui n’existe pas encore.',
        description: 'Sites web, applications web et mobiles, conçus et développés à partir d’une page blanche.',
      },
      {
        key: 'systems',
        label: 'Systèmes',
        question: 'Mon entreprise tourne sur des tableurs.',
        description: 'Systèmes de gestion, ERP et intégrations pour mettre une seule base sous le travail.',
      },
      {
        key: 'intelligence',
        label: 'Intelligence',
        question: 'Mon équipe perd des heures sur des tâches répétitives.',
        description: 'IA et analyse qui suppriment la recopie sans supprimer le jugement.',
      },
    ],
    processLabel: 'Déroulement',
    processHeading: 'Les mêmes quatre étapes, quel que soit le service.',
    processIntro:
      'Cadrer, chiffrer, construire, remettre. Aucune facturation horaire, et rien ne commence sans votre accord.',
    process: [
      {
        title: 'Appel & cadrage',
        desc: 'Trente minutes sur votre façon de travailler et où le temps se perd. Vous repartez avec une réponse honnête sur notre adéquation.',
      },
      {
        title: 'Périmètre écrit',
        desc: 'Un document avec modules, étapes, calendrier et prix fixe par étape. Vous validez avant que quoi que ce soit soit construit.',
      },
      {
        title: 'Construction par étapes',
        desc: 'Chaque étape est démontrée et validée avant la suivante. Vous voyez l’avancement, pas des rapports de statut.',
      },
      {
        title: 'Remise',
        desc: 'Code, comptes et documentation à votre nom, formation de votre équipe et fenêtre de support après la mise en service.',
      },
    ],
    termsLabel: 'Ce qui ne change pas',
    terms: [
      {
        title: 'Prix fixe par étape',
        desc: 'Chiffré dans le document de périmètre. Les changements sont chiffrés avant d’être réalisés, jamais facturés à l’heure.',
      },
      {
        title: 'Tout vous appartient',
        desc: 'Code, configuration et données sont remis à la fin. Aucune licence n’est détenue par nous.',
      },
      {
        title: '30 jours après la mise en service',
        desc: 'Le support est inclus le temps que votre équipe prenne ses marques.',
      },
    ],
    faqLabel: 'Questions',
    faqHeading: 'Avant de nous contacter',
    faqIntro:
      'Les questions qui décident de la réussite d’un projet. Si la vôtre n’y est pas, posez-la directement.',
    faqs: [
      {
        q: 'Comment un projet est-il chiffré ?',
        a: 'Il n’y a pas de tarif public : deux projets avec les mêmes modules diffèrent par la qualité des données et la taille de l’équipe. Après l’appel, nous rédigeons un périmètre et chiffrons un prix fixe par étape. Sans facturation horaire.',
      },
      {
        q: 'Combien de temps prend un projet ?',
        a: 'Une landing page se compte en jours, un site vitrine en quatre à huit semaines, un système de gestion en deux à quatre mois, une application en six à douze semaines. Le calendrier du périmètre est daté, vous pouvez nous y tenir.',
      },
      {
        q: 'Le code et les données nous appartiennent-ils ?',
        a: 'Oui. Dépôts, comptes, documentation et données sont transférés à la remise. Nous ne détenons aucune licence sur votre travail.',
      },
      {
        q: 'Pouvez-vous travailler avec notre équipe ou notre agence ?',
        a: 'Oui. Nous travaillons aux côtés d’équipes internes, reprenons un projet inachevé après audit, ou prenons une couche, les intégrations par exemple, pendant que votre équipe garde le reste.',
      },
      {
        q: 'Et si nous ne savons pas quel service nous faut ?',
        a: 'C’est l’objet du premier appel. La plupart des projets commencent par un service et en révèlent deux : un site qui a besoin d’un CRM derrière, ou un ERP dont il faut exploiter les données.',
      },
      {
        q: 'Que se passe-t-il après le lancement ?',
        a: 'Une fenêtre de support de 30 jours est incluse. Ensuite, vous pouvez passer à un contrat de maintenance ou prendre le paquet de remise et l’exploiter en interne.',
      },
    ],
    ctaHeading: 'Prêt à remplacer le système D ?',
    ctaLabel: 'Réserver un appel de 30 minutes',
  },
};

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export const legalCopy: Record<Locale, { privacy: LegalDocument; terms: LegalDocument }> = {
  en: {
    privacy: {
      title: 'Privacy Policy',
      updated: 'Last updated: 5 December 2025',
      intro:
        'This policy explains what personal data Babil collects through this website, why we collect it and how we protect it.',
      sections: [
        {
          heading: '1. Data we collect',
          paragraphs: [
            'We only collect the information you choose to send us: your name, company, email address, phone number and the details of your project. This happens when you send us an email, contact us on WhatsApp or book a call through our scheduling page.',
            'We also collect anonymous usage data (pages visited, device type and approximate location) to understand how the website is used. This data does not identify you personally.',
          ],
        },
        {
          heading: '2. How we use your data',
          paragraphs: [
            'We use your information to reply to your enquiry, prepare a proposal, deliver the services you request and keep you informed about your project. We do not sell your data and we do not use it for third-party advertising.',
          ],
        },
        {
          heading: '3. Cookies and third-party services',
          paragraphs: [
            'This website uses only the cookies required to function correctly. Appointment booking is handled by Calendly, which operates under its own privacy policy. Website hosting and analytics providers process technical data on our behalf.',
          ],
        },
        {
          heading: '4. Data retention',
          paragraphs: [
            'We keep project correspondence and deliverables for as long as needed to provide our services and to meet legal or accounting obligations. You can ask us to delete your data at any time.',
          ],
        },
        {
          heading: '5. Your rights',
          paragraphs: [
            'You have the right to access, correct or delete the personal data we hold about you, and to object to its processing. To exercise these rights, email babil.agency@gmail.com and we will respond within a reasonable delay.',
          ],
        },
        {
          heading: '6. Security',
          paragraphs: [
            'Access to client data is limited to team members who need it. We use encrypted connections (HTTPS), access controls and regular backups. No system is perfectly secure, but we take these obligations seriously.',
          ],
        },
        {
          heading: '7. Changes to this policy',
          paragraphs: [
            'We may update this policy from time to time. The date at the top of this page shows the latest revision.',
          ],
        },
      ],
    },
    terms: {
      title: 'Terms of Service',
      updated: 'Last updated: 5 December 2025',
      intro:
        'These terms apply to the services provided by Babil, together with the specific proposal or contract signed for each project. If the two differ, the signed proposal prevails.',
      sections: [
        {
          heading: '1. Scope of services',
          paragraphs: [
            'The exact scope, deliverables and number of revisions are defined in the written proposal for each project. Anything not listed in that proposal is considered outside the scope and is quoted separately.',
          ],
        },
        {
          heading: '2. Payment',
          paragraphs: [
            'Projects begin with a deposit that secures resources and covers the initial research and design phase. The balance is due before final delivery and source code handover. Payment terms and milestones are stated in the proposal.',
          ],
        },
        {
          heading: '3. Timelines and revisions',
          paragraphs: [
            'Standard delivery ranges from 10 to 45 days depending on scope. Two rounds of revisions are included per milestone. Delays caused by missing content, feedback or approvals from the client shift the timeline accordingly.',
          ],
        },
        {
          heading: '4. Ownership',
          paragraphs: [
            'On receipt of full payment, you own the source code, designs, content and data produced for your project. Third-party components remain subject to their own licences. We may reference the project in our portfolio unless you request otherwise in writing.',
          ],
        },
        {
          heading: '5. Client responsibilities',
          paragraphs: [
            'You agree to provide the content, access, credentials and feedback needed to complete the project. You confirm that any material you supply does not infringe the rights of third parties.',
          ],
        },
        {
          heading: '6. Warranty and support',
          paragraphs: [
            'Every project includes a warranty period during which we correct defects in the delivered work at no cost. Warranty does not cover changes to requirements, third-party service failures or modifications made by others. Optional maintenance plans are available after the warranty period.',
          ],
        },
        {
          heading: '7. Limitation of liability',
          paragraphs: [
            'Our liability is limited to the amount paid for the project concerned. We are not liable for indirect or consequential losses, including lost revenue or lost data, except where the law does not allow such a limitation.',
          ],
        },
        {
          heading: '8. Governing terms',
          paragraphs: [
            'These terms are governed by the laws applicable at Babil’s place of business. Any dispute will first be addressed through good-faith discussion between the parties.',
          ],
        },
      ],
    },
  },
  fr: {
    privacy: {
      title: 'Politique de confidentialité',
      updated: 'Dernière mise à jour : 5 décembre 2025',
      intro:
        'Cette politique explique quelles données personnelles Babil collecte via ce site, pourquoi nous les collectons et comment nous les protégeons.',
      sections: [
        {
          heading: '1. Données collectées',
          paragraphs: [
            'Nous ne collectons que les informations que vous choisissez de nous transmettre : nom, entreprise, adresse e-mail, téléphone et détails de votre projet. Cela se produit lorsque vous nous écrivez, nous contactez sur WhatsApp ou réservez un appel.',
            'Nous collectons également des données d’usage anonymes (pages consultées, type d’appareil, localisation approximative) pour comprendre l’utilisation du site. Ces données ne vous identifient pas personnellement.',
          ],
        },
        {
          heading: '2. Utilisation des données',
          paragraphs: [
            'Vos informations servent à répondre à votre demande, préparer une proposition, fournir les services demandés et vous tenir informé de l’avancement de votre projet. Nous ne vendons pas vos données et ne les utilisons pas pour de la publicité tierce.',
          ],
        },
        {
          heading: '3. Cookies et services tiers',
          paragraphs: [
            'Ce site n’utilise que les cookies nécessaires à son fonctionnement. La prise de rendez-vous est gérée par Calendly, soumis à sa propre politique de confidentialité. Nos prestataires d’hébergement et de mesure d’audience traitent des données techniques pour notre compte.',
          ],
        },
        {
          heading: '4. Conservation',
          paragraphs: [
            'Nous conservons la correspondance et les livrables aussi longtemps que nécessaire pour fournir nos services et respecter nos obligations légales et comptables. Vous pouvez demander la suppression de vos données à tout moment.',
          ],
        },
        {
          heading: '5. Vos droits',
          paragraphs: [
            'Vous disposez d’un droit d’accès, de rectification et de suppression des données vous concernant, ainsi que d’un droit d’opposition à leur traitement. Écrivez à babil.agency@gmail.com et nous répondrons dans un délai raisonnable.',
          ],
        },
        {
          heading: '6. Sécurité',
          paragraphs: [
            'L’accès aux données clients est limité aux membres de l’équipe qui en ont besoin. Nous utilisons des connexions chiffrées (HTTPS), des contrôles d’accès et des sauvegardes régulières. Aucun système n’est parfaitement sûr, mais nous prenons ces obligations au sérieux.',
          ],
        },
        {
          heading: '7. Modification de cette politique',
          paragraphs: [
            'Cette politique peut être mise à jour. La date en haut de cette page indique la dernière révision.',
          ],
        },
      ],
    },
    terms: {
      title: 'Conditions de service',
      updated: 'Dernière mise à jour : 5 décembre 2025',
      intro:
        'Ces conditions s’appliquent aux services fournis par Babil, en complément de la proposition ou du contrat signé pour chaque projet. En cas de divergence, la proposition signée prévaut.',
      sections: [
        {
          heading: '1. Périmètre des services',
          paragraphs: [
            'Le périmètre, les livrables et le nombre de révisions sont définis dans la proposition écrite de chaque projet. Tout élément absent de cette proposition est hors périmètre et fait l’objet d’un devis séparé.',
          ],
        },
        {
          heading: '2. Paiement',
          paragraphs: [
            'Chaque projet démarre par un acompte qui réserve les ressources et couvre la phase de recherche et de conception. Le solde est dû avant la livraison finale et la remise du code source. Les modalités figurent dans la proposition.',
          ],
        },
        {
          heading: '3. Délais et révisions',
          paragraphs: [
            'La livraison standard varie de 10 à 45 jours selon le périmètre. Deux cycles de révisions sont inclus par étape. Les retards liés aux contenus, retours ou validations du client décalent le calendrier d’autant.',
          ],
        },
        {
          heading: '4. Propriété',
          paragraphs: [
            'Après paiement intégral, vous êtes propriétaire du code source, des designs, des contenus et des données produits pour votre projet. Les composants tiers restent soumis à leurs licences. Nous pouvons mentionner le projet dans notre portfolio sauf demande écrite contraire.',
          ],
        },
        {
          heading: '5. Responsabilités du client',
          paragraphs: [
            'Vous vous engagez à fournir les contenus, accès, identifiants et retours nécessaires à la réalisation du projet, et à garantir que les éléments fournis ne portent pas atteinte aux droits de tiers.',
          ],
        },
        {
          heading: '6. Garantie et support',
          paragraphs: [
            'Chaque projet inclut une période de garantie pendant laquelle nous corrigeons gratuitement les défauts du travail livré. La garantie ne couvre pas les changements de périmètre, les défaillances de services tiers ni les modifications réalisées par des tiers. Des contrats de maintenance sont disponibles ensuite.',
          ],
        },
        {
          heading: '7. Limitation de responsabilité',
          paragraphs: [
            'Notre responsabilité est limitée au montant payé pour le projet concerné. Nous ne sommes pas responsables des dommages indirects, notamment les pertes de revenus ou de données, sauf si la loi interdit une telle limitation.',
          ],
        },
        {
          heading: '8. Droit applicable',
          paragraphs: [
            'Ces conditions sont régies par le droit applicable au lieu d’établissement de Babil. Tout différend sera d’abord traité par une discussion de bonne foi entre les parties.',
          ],
        },
      ],
    },
  },
};
