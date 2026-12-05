import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/seo';
import { locales } from '@/lib/locale';
import { serviceSlugs, servicePath } from '@/lib/services';

const paths: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/services', priority: 0.9 },
  ...serviceSlugs.map((slug) => ({ path: servicePath(slug), priority: 0.8 })),
  { path: '/about', priority: 0.7 },
  { path: '/contact', priority: 0.9 },
  { path: '/privacy', priority: 0.3 },
  { path: '/terms', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return locales.flatMap((locale) =>
    paths.map(({ path, priority }) => ({
      url: absoluteUrl(locale, path),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority,
      alternates: {
        languages: {
          en: absoluteUrl('en', path),
          fr: absoluteUrl('fr', path),
          'x-default': absoluteUrl('en', path),
        },
      },
    })),
  );
}

export const dynamic = 'force-static';
export const revalidate = 86400;
