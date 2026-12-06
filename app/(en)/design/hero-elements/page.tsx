import type { Metadata } from 'next';
import HeroElementsPreview from '@/components/design/hero-elements-preview';

export const metadata: Metadata = {
  title: { absolute: 'Hero elements — internal review' },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <HeroElementsPreview />;
}
