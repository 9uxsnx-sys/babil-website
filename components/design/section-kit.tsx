'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Lock, ShieldCheck, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLocale, useLocaleHref } from '@/components/providers/app-providers';
import { servicesCopy, servicePath, servicePillarMap, type ServiceSlug } from '@/lib/services';
import { servicesPageCopy } from '@/lib/content';
import {
  ServiceHeroDiagram,
  type DiagramSlug,
} from '@/components/design/service-hero-diagrams';

type Tone = 'light' | 'dark';

/** Small mono section label: "01 Services" with no decorative rule. */
export function SectionLabel({
  index,
  children,
  tone = 'light',
}: {
  index: string;
  children: string;
  tone?: Tone;
}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span
        className={cn(
          'font-mono text-[10px] font-bold',
          tone === 'dark' ? 'text-white/40 dark:text-black/40' : 'text-neutral-400',
        )}
      >
        {index}
      </span>
      <span
        className={cn(
          'text-[10px] font-bold uppercase tracking-[0.2em]',
          tone === 'dark' ? 'text-white/50 dark:text-black/50' : 'text-neutral-500',
        )}
      >
        {children}
      </span>
    </div>
  );
}

/** Page eyebrow: pulsing dot plus mono label. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-8 flex items-center gap-3">
      <span className="relative flex size-2.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-black opacity-40 dark:bg-white" />
        <span className="relative inline-flex size-2.5 rounded-full bg-black dark:bg-white" />
      </span>
      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-500">
        {children}
      </span>
    </div>
  );
}

/** Primary and secondary pill actions used in page heroes. */
export function HeroActions({
  primaryLabel,
  primaryPath = '/contact',
  secondaryLabel,
  secondaryPath = '/services',
}: {
  primaryLabel: string;
  primaryPath?: string;
  secondaryLabel: string;
  secondaryPath?: string;
}) {
  const href = useLocaleHref();
  return (
    <div className="mt-10 flex flex-wrap items-center gap-3">
      <Link
        href={href(primaryPath)}
        className="group inline-flex items-center gap-2 rounded-full bg-black px-7 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
      >
        {primaryLabel}
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
      </Link>
      <Link
        href={href(secondaryPath)}
        className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-7 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-700 transition-colors hover:border-neutral-400 hover:bg-neutral-100 hover:text-black dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-500 dark:hover:bg-neutral-900 dark:hover:text-white"
      >
        {secondaryLabel}
      </Link>
    </div>
  );
}

/** The single service card used on the home page and the services index. */
export function ServiceCard({ slug }: { slug: ServiceSlug }) {
  const locale = useLocale();
  const href = useLocaleHref();
  const copy = servicesPageCopy[locale];
  const pillar =
    copy.disciplines.find((discipline) => discipline.key === servicePillarMap[slug])?.label ?? '';

  return (
    <Link href={href(servicePath(slug))} className="group block">
      <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100 p-5 dark:bg-neutral-900 md:p-6">
        <ServiceHeroDiagram slug={slug as DiagramSlug} />
        <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur dark:bg-black/90">
          {pillar}
        </span>
      </div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <h3 className="text-lg font-black uppercase leading-tight tracking-tight md:text-xl">
            {servicesCopy[locale][slug].name}
          </h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
            {servicesCopy[locale][slug].short}
          </p>
        </div>
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 transition-colors group-hover:bg-black group-hover:text-white dark:border-neutral-800 dark:group-hover:bg-white dark:group-hover:text-black">
          <ArrowUpRight className="size-4" />
        </div>
      </div>
    </Link>
  );
}

/** Two-column process block: sticky intro on the left, rail of steps on the right. */
export function ProcessSection({
  index,
  label,
  heading,
  intro,
  steps,
  ctaLabel,
}: {
  index: string;
  label: string;
  heading: string;
  intro: string;
  steps: { title: string; desc: string }[];
  ctaLabel: string;
}) {
  const href = useLocaleHref();
  return (
    <section className="relative overflow-hidden border-y border-neutral-200 bg-neutral-50 py-20 dark:border-neutral-800 dark:bg-[#050505] md:py-28">
      <div className="blueprint-grid absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionLabel index={index}>{label}</SectionLabel>
              <h2 className="text-3xl font-black uppercase leading-[0.92] tracking-[-0.03em] md:text-5xl">
                {heading}
              </h2>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                {intro}
              </p>
              <Link
                href={href('/contact')}
                className="group mt-8 inline-flex items-center gap-2 border-b border-black pb-1 text-[10px] font-bold uppercase tracking-[0.18em] dark:border-white"
              >
                {ctaLabel}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-12 lg:col-span-7">
            {steps.map((step, stepIndex) => (
              <div
                key={step.title}
                className="group relative border-l border-neutral-200 pl-8 dark:border-neutral-800 md:pl-10"
              >
                <span className="absolute -left-[1.5px] top-0 h-10 w-[3px] origin-top scale-y-0 bg-black transition-transform duration-300 group-hover:scale-y-100 dark:bg-white" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                  STEP {String(stepIndex + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 text-2xl font-black uppercase leading-[1.05] tracking-tight md:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 md:text-[15px]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Full-bleed black promise band: statement on the left, hairline ledger on the right. */
export function PromiseBand({
  index,
  label,
  title,
  desc,
  items,
}: {
  index: string;
  label: string;
  title: string;
  desc: string;
  items: string[];
}) {
  const icons = [ShieldCheck, Zap, Lock];
  return (
    <section className="relative overflow-hidden bg-black py-20 text-white dark:bg-white dark:text-black md:py-28">
      <div className="blueprint-grid-invert absolute inset-0 opacity-40 [mask-image:radial-gradient(900px_circle_at_top_right,black,transparent_70%)]" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <SectionLabel index={index} tone="dark">
              {label}
            </SectionLabel>
            <h2 className="max-w-2xl text-3xl font-black uppercase leading-[0.92] tracking-[-0.03em] md:text-5xl">
              {title}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 dark:text-black/60">
              {desc}
            </p>
          </div>

          <div className="lg:col-span-5">
            {items.map((item, itemIndex) => {
              const Icon = icons[itemIndex] ?? ShieldCheck;
              return (
                <div
                  key={item}
                  className="flex items-center gap-4 border-t border-white/15 py-6 last:border-b dark:border-black/15"
                >
                  <span className="font-mono text-[10px] text-white/40 dark:text-black/40">
                    {String(itemIndex + 1).padStart(2, '0')}
                  </span>
                  <Icon className="size-5 shrink-0" strokeWidth={1.5} />
                  <span className="text-base font-bold uppercase tracking-tight md:text-lg">
                    {item}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

