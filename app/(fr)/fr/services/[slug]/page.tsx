import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServicePage from '@/components/pages/service-page';
import { JsonLd } from '@/components/seo/json-ld';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';
import { isServiceSlug, servicePath, serviceSlugs, servicesCopy } from '@/lib/services';
import { servicePages } from '@/lib/service-pages';

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const slug = isServiceSlug(params.slug) ? params.slug : 'websites';
  return buildMetadata({ locale: 'fr', path: servicePath(slug), key: slug });
}

export default function Page({ params }: { params: { slug: string } }) {
  if (!isServiceSlug(params.slug)) notFound();

  const slug = params.slug;
  const service = servicesCopy.fr[slug];
  const serviceIndex = serviceSlugs.indexOf(slug);

  const faqItems = servicePages[slug]?.fr.faqs ?? [];

  return (
    <>
      <JsonLd
        data={serviceSchema({
          locale: 'fr',
          name: service.name,
          description: service.short,
          path: servicePath(slug),
        })}
      />
      <JsonLd
        data={breadcrumbSchema(
          [
            { name: 'Accueil', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.name, path: servicePath(slug) },
          ],
          'fr',
        )}
      />
      {faqItems.length > 0 && <JsonLd data={faqSchema(faqItems)} />}
      <ServicePage slug={slug} key={serviceIndex} />
    </>
  );
}
