'use client';

import { useLocale } from '@/components/providers/app-providers';
import { servicePages } from '@/lib/service-pages';
import ServicePageTemplate from '@/components/service/service-page-template';
import type { ServiceSlug } from '@/lib/services';

export default function ServicePage({ slug }: { slug: ServiceSlug }) {
  const locale = useLocale();
  const data = servicePages[slug]?.[locale];

  if (!data) return null;

  return <ServicePageTemplate data={data} />;
}
