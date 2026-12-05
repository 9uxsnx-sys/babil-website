import type { Metadata } from 'next';
import LegalPage from '@/components/pages/legal-page';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({ locale: 'en', path: '/privacy', key: 'privacy' });

export default function Page() {
  return <LegalPage doc="privacy" />;
}
