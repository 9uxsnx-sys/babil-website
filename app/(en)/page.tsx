import type { Metadata } from 'next';
import HomePage from '@/components/home-page';
import { JsonLd } from '@/components/seo/json-ld';
import { homeFaqSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({ locale: 'en', path: '/', key: 'home' });

export default function Page() {
  return (
    <>
      <JsonLd data={homeFaqSchema('en')} />
      <HomePage />
    </>
  );
}
