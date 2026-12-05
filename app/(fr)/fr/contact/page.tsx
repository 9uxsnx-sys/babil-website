import type { Metadata } from 'next';
import ContactPage from '@/components/contact-page';
import { JsonLd } from '@/components/seo/json-ld';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = buildMetadata({
  locale: 'fr',
  path: '/contact',
  key: 'contact',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema(
          [
            { name: 'Accueil', path: '/' },
            { name: 'Contact', path: '/contact' },
          ],
          'fr',
        )}
      />
      <ContactPage />
    </>
  );
}
