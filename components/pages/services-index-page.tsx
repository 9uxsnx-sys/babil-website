'use client';

import Link from 'next/link';
import { ArrowUpRight, Bot, Boxes, Briefcase, Globe, ShieldCheck, Smartphone } from 'lucide-react';
import { useLocale, useLocaleHref } from '@/components/providers/app-providers';
import { servicesPageCopy } from '@/lib/content';
import { servicesCopy, serviceSlugs, servicePath, type ServiceSlug } from '@/lib/services';
import { DotPattern } from '@/components/ui/background-patterns';

const icons: Record<ServiceSlug, typeof Globe> = {
  'web-design': Globe,
  'business-systems': Boxes,
  'mobile-apps': Smartphone,
  'ai-automation': Bot,
  'smart-security': ShieldCheck,
  b2b: Briefcase,
};

export default function ServicesIndexPage() {
  const locale = useLocale();
  const href = useLocaleHref();
  const copy = servicesPageCopy[locale];
  const exploreLabel = locale === 'fr' ? 'Découvrir' : 'Explore service';

  return (
    <div className="relative min-h-screen overflow-hidden bg-white pb-24 pt-32 text-black dark:bg-black dark:text-white md:pt-40">
      <DotPattern className="opacity-30 [mask-image:radial-gradient(700px_circle_at_top,white,transparent)]" width={20} height={20} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-16 max-w-3xl md:mb-20">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-black dark:bg-white" />
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">
              {copy.eyebrow}
            </span>
          </div>
          <h1 className="mb-6 text-5xl font-black uppercase leading-[0.9] tracking-tighter md:text-7xl">
            {copy.title}
          </h1>
          <p className="text-lg font-medium leading-relaxed text-neutral-600 dark:text-neutral-400 md:text-xl">
            {copy.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceSlugs.map((slug, index) => {
            const Icon = icons[slug];
            const service = servicesCopy[locale][slug];

            return (
              <Link
                key={slug}
                href={href(servicePath(slug))}
                className="group flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50 p-8 transition-all hover:-translate-y-1 hover:border-black hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900/50 dark:hover:border-white"
              >
                <div>
                  <div className="mb-10 flex items-start justify-between">
                    <Icon className="size-8" strokeWidth={1.25} />
                    <span className="font-mono text-xs font-bold text-neutral-300 dark:text-neutral-700">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="mb-3 text-2xl font-bold uppercase leading-tight tracking-tight">
                    {service.name}
                  </h2>
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {service.short}
                  </p>
                </div>
                <div className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-500 transition-colors group-hover:text-black dark:group-hover:text-white">
                  {exploreLabel}
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
