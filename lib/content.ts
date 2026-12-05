import type { Locale } from './locale';

export const servicesPageCopy: Record<
  Locale,
  { eyebrow: string; title: string; intro: string }
> = {
  en: {
    eyebrow: 'What we do',
    title: 'Services',
    intro:
      'Six disciplines, one engineering team. Whether you need a website that ranks, a system that runs your operations, or the infrastructure underneath both — we build it end to end.',
  },
  fr: {
    eyebrow: 'Notre expertise',
    title: 'Services',
    intro:
      'Six disciplines, une seule équipe d’ingénieurs. Un site qui se référence, un système qui pilote vos opérations ou l’infrastructure qui relie les deux — nous construisons l’ensemble.',
  },
};

export const aboutCopy: Record<
  Locale,
  { eyebrow: string; title: string; intro: string; secondary: string }
> = {
  en: {
    eyebrow: 'About Babil',
    title: 'We build the digital infrastructure behind growing companies.',
    intro:
      'Babil is a digital engineering studio. We design and build websites, business systems, mobile apps and secure infrastructure for companies that have outgrown off-the-shelf tools.',
    secondary:
      'We work with a small number of clients at a time. Every project starts with an audit of how your business actually operates, then moves through architecture, design, development and deployment — with the source code handed over to you at the end.',
  },
  fr: {
    eyebrow: 'À propos de Babil',
    title: 'Nous construisons l’infrastructure digitale des entreprises en croissance.',
    intro:
      'Babil est un studio d’ingénierie digitale. Nous concevons des sites web, des systèmes de gestion, des applications mobiles et des infrastructures sécurisées pour les entreprises qui ont dépassé les outils standards.',
    secondary:
      'Nous accompagnons un nombre limité de clients à la fois. Chaque projet commence par un audit de votre fonctionnement réel, puis avance par étapes — architecture, design, développement et déploiement — avec une remise complète du code source à la fin.',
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
