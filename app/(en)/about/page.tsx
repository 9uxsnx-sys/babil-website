import type { Metadata } from 'next';
import AboutPage from '@/components/pages/about-page';
import { JsonLd } from '@/components/seo/json-ld';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = buildMetadata({ locale: 'en', path: '/about', key: 'about' });

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema(
          [
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ],
          'en',
        )}
      />
      <AboutPage />
    </>
  );
}
