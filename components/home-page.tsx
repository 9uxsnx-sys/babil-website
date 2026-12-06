'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import TitleComponent from './ui/dynamic-text-slider';
import { VelocityScroll } from './ui/scroll-based-velocity';
import FAQs from './ui/faqs';
import { useTranslation } from 'react-i18next';
import { useLocale, useLocaleHref } from './providers/app-providers';
import { servicesPageCopy } from '@/lib/content';
import type { ServiceSlug } from '@/lib/services';
import {
  ProcessSection,
  PromiseBand,
  SectionLabel,
  ServiceCard,
} from '@/components/design/section-kit';

const featuredServices: ServiceSlug[] = ['websites', 'business-systems', 'ai-automation'];

export default function HomePage() {
  const { t } = useTranslation();
  const locale = useLocale();
  const href = useLocaleHref();
  const copy = servicesPageCopy[locale];

  const impact = [
    { value: '100%', label: t('home.impact.projects') },
    { value: 'Zero', label: t('home.impact.delivery') },
    { value: '24/7', label: t('home.impact.uptime') },
  ];

  return (
    <div className="flex flex-col overflow-x-hidden bg-white text-black dark:bg-black dark:text-white">
      {/* HERO */}
      <TitleComponent />

      {/* MARQUEE */}
      <div className="relative z-10 w-full overflow-hidden border-y border-neutral-200 bg-neutral-50 py-4 dark:border-neutral-800 dark:bg-[#050505]">
        <VelocityScroll
          text={t('home.marquee')}
          default_velocity={1.5}
          numRows={1}
          className="select-none text-sm font-bold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 md:text-base"
        />
      </div>

      {/* 01 WHAT WE BUILD */}
      <section className="border-b border-neutral-200 py-20 dark:border-neutral-800 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionLabel index="01">{copy.servicesLabel}</SectionLabel>
              <h2 className="text-3xl font-black uppercase tracking-[-0.03em] md:text-5xl">
                {copy.servicesHeading}
              </h2>
            </div>
            <Link
              href={href('/services')}
              className="group inline-flex items-center gap-2 border-b border-black pb-1 text-[10px] font-bold uppercase tracking-[0.18em] dark:border-white"
            >
              {t('home.capabilities.view_all')}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((slug) => (
              <ServiceCard key={slug} slug={slug} />
            ))}
          </div>
        </div>
      </section>

      {/* 02 HOW IT RUNS */}
      <ProcessSection
        index="02"
        label={copy.processLabel}
        heading={copy.processHeading}
        intro={copy.processIntro}
        steps={copy.process}
        ctaLabel={copy.ctaLabel}
      />

      {/* 03 OUR PROMISE */}
      <PromiseBand
        index="03"
        label={t('home.guarantee.tag')}
        title={t('home.guarantee.title')}
        desc={t('home.guarantee.desc')}
        items={[t('home.guarantee.lifetime'), t('home.guarantee.rapid'), t('home.guarantee.ip')]}
      />

      {/* 04 IMPACT */}
      <section className="border-b border-neutral-200 py-20 dark:border-neutral-800 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <SectionLabel index="04">{t('home.impact.label')}</SectionLabel>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-6">
              <h2 className="max-w-lg text-3xl font-black uppercase leading-[0.92] tracking-[-0.03em] md:text-5xl">
                {t('home.impact.card_title')}
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                {t('home.impact.card_desc')}
              </p>

              <ul className="mt-10">
                {(['arch', 'ai', 'security'] as const).map((key) => (
                  <li
                    key={key}
                    className="flex items-center gap-3 border-t border-neutral-200 py-4 text-sm font-bold uppercase tracking-tight dark:border-neutral-800"
                  >
                    <CheckCircle2 className="size-4 shrink-0" strokeWidth={3} />
                    {t(`home.impact.list.${key}`)}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="grid gap-8 sm:grid-cols-3 lg:grid-cols-1">
                {impact.map((item) => (
                  <div
                    key={item.label}
                    className="border-t border-neutral-200 pt-6 dark:border-neutral-800"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                      {item.label}
                    </span>
                    <p className="mt-3 text-5xl font-black tracking-[-0.04em] md:text-6xl">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 APPROACH */}
      <section className="border-b border-neutral-200 py-20 dark:border-neutral-800 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-12">
            <SectionLabel index="05">{t('home.disciplines.label')}</SectionLabel>
            <h2 className="max-w-3xl text-3xl font-black uppercase leading-[0.92] tracking-[-0.03em] md:text-5xl">
              {t('home.disciplines.heading')}
            </h2>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {(['d01', 'd02', 'd03'] as const).map((key, index) => (
              <div
                key={key}
                className="group rounded-2xl border border-neutral-200 p-8 transition-colors hover:border-black dark:border-neutral-800 dark:hover:border-white md:p-10"
              >
                <span className="outline-text block text-5xl font-black tracking-[-0.04em] md:text-6xl">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-10 text-xl font-black uppercase leading-tight tracking-tight md:text-2xl">
                  {t(`home.disciplines.${key}.title`)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {t(`home.disciplines.${key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 FAQ */}
      <FAQs />
    </div>
  );
}
