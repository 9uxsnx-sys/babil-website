'use client';

import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useLocale, useLocaleHref } from '@/components/providers/app-providers';
import { servicesPageCopy } from '@/lib/content';
import { serviceSlugs } from '@/lib/services';
import {
  Eyebrow,
  ProcessSection,
  SectionLabel,
  ServiceCard,
} from '@/components/design/section-kit';

export default function ServicesIndexPage() {
  const locale = useLocale();
  const href = useLocaleHref();
  const copy = servicesPageCopy[locale];

  return (
    <div className="bg-white text-black dark:bg-black dark:text-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-neutral-200 dark:border-neutral-800">
        <div className="blueprint-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black_20%,transparent_95%)]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-32 md:px-8 md:pb-20 md:pt-40">
          <Eyebrow>{copy.eyebrow}</Eyebrow>

          <h1 className="max-w-5xl text-[2.5rem] font-black uppercase leading-[0.9] tracking-[-0.04em] sm:text-5xl lg:text-[4.25rem]">
            {copy.title}
          </h1>

          <p className="mt-8 max-w-2xl text-base font-medium leading-relaxed text-neutral-600 dark:text-neutral-400 md:text-lg">
            {copy.intro}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href={href('/contact')}
              className="group inline-flex items-center gap-2 rounded-full bg-black px-7 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
            >
              {copy.ctaLabel}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-7 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-700 transition-colors hover:border-neutral-400 hover:bg-neutral-100 hover:text-black dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-500 dark:hover:bg-neutral-900 dark:hover:text-white"
            >
              {copy.servicesHeading}
              <ArrowDown className="size-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 01 THE SERVICES */}
      <section
        id="services"
        className="border-b border-neutral-200 py-20 dark:border-neutral-800 md:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionLabel index="01">{copy.servicesLabel}</SectionLabel>
              <h2 className="text-3xl font-black uppercase tracking-[-0.03em] md:text-5xl">
                {copy.servicesHeading}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
              {copy.servicesIntro}
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {serviceSlugs.map((slug) => (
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

      {/* 03 FAQ */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-8 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionLabel index="03">{copy.faqLabel}</SectionLabel>
              <h2 className="text-3xl font-black uppercase tracking-[-0.03em] md:text-5xl">
                {copy.faqHeading}
              </h2>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {copy.faqIntro}
              </p>
              <Link
                href={href('/contact')}
                className="group mt-6 inline-flex items-center gap-2 border-b border-black pb-1 text-[10px] font-bold uppercase tracking-[0.18em] dark:border-white"
              >
                {copy.ctaLabel}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Accordion type="single" collapsible className="w-full">
              {copy.faqs.map((faq, index) => (
                <AccordionItem key={faq.q} value={`faq-${index}`}>
                  <AccordionTrigger className="py-6 text-left hover:no-underline">
                    <span className="flex flex-1 items-start gap-5 pr-6">
                      <span className="pt-1 font-mono text-[10px] text-neutral-400">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-base font-bold leading-snug md:text-lg">{faq.q}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pl-10 pr-6 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 md:text-base">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}
