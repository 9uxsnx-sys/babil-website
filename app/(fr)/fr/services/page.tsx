import type { Metadata } from 'next';
import ServicesIndexPage from '@/components/pages/services-index-page';
import { JsonLd } from '@/components/seo/json-ld';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema } from '@/lib/schema';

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
      <ServicesIndexPage />
    </>
  );
}
