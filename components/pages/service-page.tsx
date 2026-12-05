'use client';

import { useRouter } from 'next/navigation';
import { useLocaleHref } from '@/components/providers/app-providers';
import type { ServiceSlug } from '@/lib/services';
import WebDesignPricing from '@/components/web-design-pricing';
import BusinessSystemsPricing from '@/components/business-systems-pricing';
import MobileAppsPricing from '@/components/mobile-apps-pricing';
import AiServicesPricing from '@/components/ai-services-pricing';
import SmartSecurityPricing from '@/components/smart-security-pricing';
import B2BPricing from '@/components/b2b-pricing';

export default function ServicePage({ slug }: { slug: ServiceSlug }) {
  const router = useRouter();
  const href = useLocaleHref();

  const shared = {
    onBack: () => router.push(href('/services')),
    onBook: () => router.push(href('/contact')),
  };

  switch (slug) {
    case 'web-design':
      return <WebDesignPricing {...shared} />;
    case 'business-systems':
      return <BusinessSystemsPricing {...shared} />;
    case 'mobile-apps':
      return <MobileAppsPricing {...shared} />;
    case 'ai-automation':
      return <AiServicesPricing {...shared} />;
    case 'smart-security':
      return <SmartSecurityPricing {...shared} />;
    case 'b2b':
      return <B2BPricing {...shared} />;
    default:
      return null;
  }
}
