import type { Metadata } from 'next';
import AboutPage from '@/components/pages/about-page';
import { JsonLd } from '@/components/seo/json-ld';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = buildMetadata({ locale: 'fr', path: '/about', key: 'about' });

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema(
          [
            { name: 'Accueil', path: '/' },
            { name: 'À propos', path: '/about' },
          ],
          'fr',
        )}
      />
      <AboutPage />
    </>
  );
}
