import type { Metadata } from 'next';
import HomePage from '@/components/home-page';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({ locale: 'fr', path: '/', key: 'home' });

export default function Page() {
  return <HomePage />;
}
