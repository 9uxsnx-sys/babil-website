import type { Metadata } from 'next';
import ServicesIndexPage from '@/components/pages/services-index-page';
import { JsonLd } from '@/components/seo/json-ld';
import { servicesPageCopy } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';

export const metadata: Metadata = buildMetadata({
  locale: 'fr',
  path: '/services',
  key: 'services',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema(
          [
            { name: 'Accueil', path: '/' },
            { name: 'Services', path: '/services' },
          ],
          'fr',
        )}
      />
      <JsonLd data={faqSchema(servicesPageCopy.fr.faqs)} />
      <ServicesIndexPage />
    </>
  );
}
