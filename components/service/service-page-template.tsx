'use client';

import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useLocale, useLocaleHref } from '@/components/providers/app-providers';
import { ServiceHeroDiagram, type DiagramSlug } from '@/components/design/service-hero-diagrams';
import { servicePath, type ServiceSlug } from '@/lib/services';
import { type ServicePageData } from '@/lib/service-pages';
import { SectionLabel } from '@/components/design/section-kit';
import { cn } from '@/lib/utils';

const labels = {
  en: {
    home: 'Home',
    services: 'Services',
    quote: 'Request a quote',
    included: "See what's included",
    demo: 'Book a live walkthrough',
    situation: 'The situation',
    includedLabel: 'Included',
    deliverablesLabel: 'Included in every project',
    modules: 'Modules',
    processLabel: 'How it runs',
    engagementLabel: 'Engagement',
    proofLabel: 'Proof',
    guaranteeLabel: 'Guaranteed',
    faqLabel: 'Questions',
    ask: 'Ask directly',
    relatedLabel: 'Related',
    relatedHeading: 'Other services',
    seeAll: 'See all services',
    finalTitle: 'Ready to replace the spreadsheets?',
    finalCta: 'Book a 30-minute call',
  },
  fr: {
    home: 'Accueil',
    services: 'Services',
    quote: 'Demander un devis',
    included: 'Voir ce qui est inclus',
    demo: 'Réserver une démonstration',
    situation: 'La situation',
    includedLabel: 'Inclus',
    deliverablesLabel: 'Inclus dans chaque projet',
    modules: 'Modules',
    processLabel: 'Déroulement',
    engagementLabel: 'Formules',
    proofLabel: 'Preuve',
    guaranteeLabel: 'Garanti',
    faqLabel: 'Questions',
    ask: 'Poser la question',
    relatedLabel: 'Liés',
    relatedHeading: 'Autres services',
    seeAll: 'Voir tous les services',
    finalTitle: 'Prêt à remplacer les tableurs ?',
    finalCta: 'Réserver un appel de 30 minutes',
  },
};

/** Bespoke SVG system map — the hero visual. */
function SystemDiagram({ items }: { items: string[] }) {
  const nodes = [
    { x: 40, y: 60 },
    { x: 235, y: 24 },
    { x: 430, y: 60 },
    { x: 40, y: 362 },
    { x: 235, y: 398 },
    { x: 430, y: 362 },
  ];
  const short = items.slice(0, 6).map((item) => item.split(' ')[0].replace('&', ''));
  const cx = 300;
  const cy = 231;

  return (
    <svg
      viewBox="0 0 600 460"
      className="h-auto w-full text-black dark:text-white"
      role="img"
      aria-label="System modules connected to one core"
    >
      <defs>
        <pattern id="diagram-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="currentColor" opacity="0.12" />
        </pattern>
      </defs>

      <rect width="600" height="460" fill="url(#diagram-dots)" />

      {/* registration marks */}
      {[
        [12, 12],
        [588, 12],
        [12, 448],
        [588, 448],
      ].map(([x, y], i) => (
        <g key={i} stroke="currentColor" strokeOpacity="0.35">
          <line x1={x - 6} y1={y} x2={x + 6} y2={y} />
          <line x1={x} y1={y - 6} x2={x} y2={y + 6} />
        </g>
      ))}

      <ellipse
        cx={cx}
        cy={cy}
        rx="248"
        ry="176"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeDasharray="3 8"
      />

      {nodes.map((node, index) => {
        const nx = node.x + 65;
        const ny = node.y + 18;
        return (
          <g key={index}>
            <line
              x1={cx}
              y1={cy}
              x2={nx}
              y2={ny}
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <line
              x1={cx}
              y1={cy}
              x2={nx}
              y2={ny}
              stroke="currentColor"
              strokeOpacity="0.5"
              strokeWidth="1"
              strokeDasharray="3 9"
              className="animate-dash"
            />
          </g>
        );
      })}

      {/* core */}
      <g>
        <rect
          x="215"
          y="205"
          width="170"
          height="52"
          rx="8"
          fill="currentColor"
          fillOpacity="0.92"
        />
        <text
          x={cx}
          y={cy + 5}
          textAnchor="middle"
          fontSize="13"
          fontWeight="800"
          letterSpacing="3"
          fill="var(--diagram-inverse, #fff)"
          className="dark:fill-black"
        >
          ERP CORE
        </text>
      </g>

      {nodes.map((node, index) => (
        <g key={`node-${index}`}>
          <rect
            x={node.x}
            y={node.y}
            width="130"
            height="36"
            rx="6"
            fill="currentColor"
            fillOpacity="0.04"
            stroke="currentColor"
            strokeOpacity="0.35"
          />
          <circle cx={node.x + 12} cy={node.y + 18} r="2.5" fill="currentColor" className="animate-node-pulse" />
          <text
            x={node.x + 24}
            y={node.y + 22}
            fontSize="11"
            fontWeight="700"
            letterSpacing="0.5"
            fill="currentColor"
          >
            {short[index]}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Before / after: scattered files versus one system. */
function ChaosOrder({ files }: { files: string[] }) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-[1fr_auto_1fr] md:gap-8">
      <div>
        <p className="mb-6 font-mono text-[10px] uppercase tracking-widest text-neutral-400">Before</p>
        <div className="relative h-56">
          {files.map((file, index) => (
            <span
              key={file}
              className="absolute rounded border border-neutral-200 bg-neutral-100 px-3 py-2 font-mono text-[10px] text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 md:text-xs"
              style={{
                top: `${index * 44}px`,
                left: `${(index % 3) * 46}px`,
                transform: `rotate(${index % 2 === 0 ? -2.5 : 2}deg)`,
              }}
            >
              {file}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center">
        <ArrowRight className="size-7 text-neutral-300 dark:text-neutral-700" />
      </div>

      <div>
        <p className="mb-6 font-mono text-[10px] uppercase tracking-widest text-neutral-400">After</p>
        <div className="rounded-lg border border-neutral-200 bg-neutral-100 p-3 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="mb-2 flex items-center gap-1.5 border-b border-neutral-200 pb-2 dark:border-neutral-800">
            <span className="size-1.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="size-1.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="ml-2 h-1 w-16 rounded bg-neutral-200 dark:bg-neutral-800" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }).map((_, index) => (
              <div
                key={index}
                className={cn(
                  'h-9 rounded border',
                  index === 4
                    ? 'border-black bg-black dark:border-white dark:bg-white'
                    : 'border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950',
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServicePageTemplate({ data }: { data: ServicePageData }) {
  const locale = useLocale();
  const href = useLocaleHref();
  const l = labels[locale];

  return (
    <div className="bg-white text-black dark:bg-black dark:text-white">
      {/* ─── 01 HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-neutral-200 dark:border-neutral-800">
        <div className="blueprint-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black_20%,transparent_95%)]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-28 md:px-8 md:pb-24 md:pt-36">
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-neutral-400"
          >
            <Link href={href('/')} className="transition-colors hover:text-black dark:hover:text-white">
              {l.home}
            </Link>
            <ChevronRight className="size-3" />
            <Link
              href={href('/services')}
              className="transition-colors hover:text-black dark:hover:text-white"
            >
              {l.services}
            </Link>
            <ChevronRight className="size-3" />
            <span className="text-neutral-900 dark:text-neutral-100">{data.pillarLabel}</span>
          </nav>

          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="mb-7 flex items-center gap-3">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-black opacity-40 dark:bg-white" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-black dark:bg-white" />
                </span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-500">
                  {data.eyebrow}
                </span>
              </div>

              <h1 className="text-[2.75rem] font-black uppercase leading-[0.88] tracking-[-0.04em] sm:text-6xl lg:text-[5.25rem]">
                {data.h1}
              </h1>

              <p className="mt-8 max-w-xl text-base font-medium leading-relaxed text-neutral-600 dark:text-neutral-400 md:text-lg">
                {data.subhead}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link
                  href={href('/contact')}
                  className="group inline-flex items-center gap-2 rounded-full bg-black px-7 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
                >
                  {l.quote}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href="#included"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-7 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-700 transition-colors hover:border-neutral-400 hover:bg-neutral-100 hover:text-black dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-500 dark:hover:bg-neutral-900 dark:hover:text-white"
                >
                  {l.included}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-[1.75rem] border border-neutral-200 bg-neutral-100 p-5 dark:border-neutral-800 dark:bg-neutral-900 md:p-7">
                <div className="mb-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-400">
                  <span>SYSTEM MAP</span>
                  <span className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    LIVE
                  </span>
                </div>
                <ServiceHeroDiagram slug={data.slug as DiagramSlug} />
                <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-4 dark:border-neutral-800">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400">
                    {data.heroCard.title}
                  </span>
                  <Link
                    href={href('/contact')}
                    className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-widest transition-colors hover:text-neutral-500"
                  >
                    {l.demo}
                    <ArrowUpRight className="size-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* ─── 02 THE SITUATION ────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-black py-20 text-white dark:bg-white dark:text-black md:py-28">
        <div className="blueprint-grid-invert absolute inset-0 opacity-50 [mask-image:radial-gradient(800px_circle_at_top_left,black,transparent_70%)]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="font-mono text-[10px] text-white/40 dark:text-black/40">01</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 dark:text-black/50">
              {l.situation}
            </span>
          </div>

          <h2 className="max-w-4xl text-3xl font-black uppercase leading-[0.92] tracking-[-0.03em] text-white dark:text-black md:text-5xl">
            {data.problem.heading}
          </h2>

          <div className="mt-14 hidden pb-5 md:grid md:grid-cols-[1fr_56px_1fr] md:gap-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 dark:text-black/40">
              {data.problem.beforeLabel}
            </span>
            <span />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 dark:text-black/40">
              {data.problem.afterLabel}
            </span>
          </div>

          <div>
            {data.problem.pairs.map((pair) => (
              <div
                key={pair.before}
                className="grid gap-4 border-t border-white/15 py-8 dark:border-black/15 md:grid-cols-[1fr_56px_1fr] md:items-start md:gap-6 md:py-10"
              >
                <div>
                  <span className="mb-3 block font-mono text-[9px] uppercase tracking-[0.2em] text-white/40 dark:text-black/40 md:hidden">
                    {data.problem.beforeLabel}
                  </span>
                  <div className="flex items-start gap-3">
                    <X className="mt-1 size-5 shrink-0 text-white dark:text-black" strokeWidth={2} />
                    <p className="text-lg font-medium leading-snug tracking-tight text-white dark:text-black md:text-xl">
                      {pair.before}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-center py-0.5 md:py-0">
                  <ArrowRight className="size-4 rotate-90 text-white/30 dark:text-black/30 md:rotate-0" />
                </div>

                <div>
                  <span className="mb-3 block font-mono text-[9px] uppercase tracking-[0.2em] text-white/40 dark:text-black/40 md:hidden">
                    {data.problem.afterLabel}
                  </span>
                  <div className="flex items-start gap-3">
                    <Check className="mt-1 size-5 shrink-0 text-white dark:text-black" strokeWidth={2} />
                    <p className="text-lg font-medium leading-snug tracking-tight text-white dark:text-black md:text-xl">
                      {pair.after}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 03 SCOPE ────────────────────────────────────────────── */}
      <section id="included" className="border-b border-neutral-200 py-20 dark:border-neutral-800 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionLabel index="02">{l.includedLabel}</SectionLabel>
              <h2 className="text-3xl font-black uppercase tracking-[-0.03em] md:text-5xl">
                {data.deliverables.heading}
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-neutral-500">
              {data.deliverables.intro}
            </p>
          </div>

          <div>
            {data.subservices.map((service, index) => (
              <div
                key={service.title}
                className="group grid gap-1.5 border-t border-neutral-200 py-6 dark:border-neutral-800 md:grid-cols-[56px_1fr_1fr] md:items-baseline md:gap-8 md:py-7"
              >
                <span className="font-mono text-[10px] text-neutral-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-xl font-black uppercase leading-[1.05] tracking-tight transition-transform duration-300 md:text-2xl md:group-hover:translate-x-1.5">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-500 transition-colors duration-300 group-hover:text-neutral-900 dark:text-neutral-400 dark:group-hover:text-white">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 04 PROCESS ──────────────────────────────────────────── */}
      <section className="border-b border-neutral-200 py-20 dark:border-neutral-800 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <SectionLabel index="03">{l.processLabel}</SectionLabel>
                <h2 className="text-3xl font-black uppercase leading-[0.92] tracking-[-0.03em] md:text-5xl">
                  {data.processHeading}
                </h2>
                <p className="mt-6 max-w-sm text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {data.processIntro}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-12 lg:col-span-7">
              {data.process.map((step, index) => (
                <div
                  key={step.title}
                  className="group relative border-l border-neutral-200 pl-8 dark:border-neutral-800 md:pl-10"
                >
                  <span className="absolute -left-[1.5px] top-0 h-10 w-[3px] origin-top scale-y-0 bg-black transition-transform duration-300 group-hover:scale-y-100 dark:bg-white" />

                  <div className="flex items-baseline justify-between gap-6">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                      STEP {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                      {step.duration}
                    </span>
                  </div>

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

      {/* ─── 05 ENGAGEMENTS ──────────────────────────────────────── */}
      <section className="border-b border-neutral-200 py-20 dark:border-neutral-800 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <SectionLabel index="04">{l.engagementLabel}</SectionLabel>
          <div className="mb-12">
            <h2 className="text-3xl font-black uppercase leading-[0.92] tracking-[-0.03em] md:text-5xl">
              {data.engagementsHeading}
            </h2>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {data.engagements.map((engagement) => (
              <div
                key={engagement.name}
                className={cn(
                  'flex flex-col rounded-2xl border p-7 md:p-8',
                  engagement.featured
                    ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black'
                    : 'border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900',
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      'font-mono text-[10px] uppercase tracking-widest',
                      engagement.featured ? 'text-white/40 dark:text-black/40' : 'text-neutral-400',
                    )}
                  >
                    {engagement.name}
                  </span>
                  {engagement.featured && (
                    <span className="rounded-full border border-white/20 px-2 py-0.5 font-mono text-[9px] dark:border-black/20">
                      ★
                    </span>
                  )}
                </div>

                <p className="mt-6 text-xl font-black uppercase leading-tight tracking-tight md:text-2xl">
                  {engagement.audience}
                </p>

                <ul className="mt-7 flex flex-1 flex-col gap-3">
                  {engagement.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <Check
                        className={cn(
                          'mt-0.5 size-3.5 shrink-0',
                          engagement.featured
                            ? 'text-white dark:text-black'
                            : 'text-emerald-600 dark:text-emerald-500',
                        )}
                        strokeWidth={3}
                      />
                      <span
                        className={
                          engagement.featured
                            ? 'text-white/70 dark:text-black/65'
                            : 'text-neutral-600 dark:text-neutral-400'
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={href('/contact')}
                  className={cn(
                    'group mt-8 inline-flex items-center justify-between gap-2 rounded-full px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] transition-colors',
                    engagement.featured
                      ? 'bg-white text-black hover:bg-neutral-200 dark:bg-black dark:text-white dark:hover:bg-neutral-800'
                      : 'bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200',
                  )}
                >
                  {l.quote}
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 09 FAQ ──────────────────────────────────────────────── */}
      <section className="border-b border-neutral-200 py-20 dark:border-neutral-800 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-8 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionLabel index="05">{l.faqLabel}</SectionLabel>
              <h2 className="text-3xl font-black uppercase tracking-[-0.03em] md:text-5xl">
                FAQ<span className="text-neutral-300 dark:text-neutral-700">s</span>
              </h2>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {data.faqIntro}
              </p>
              <Link
                href={href('/contact')}
                className="group mt-6 inline-flex items-center gap-2 border-b border-black pb-1 text-[10px] font-bold uppercase tracking-[0.18em] dark:border-white"
              >
                {l.ask}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Accordion type="single" collapsible className="w-full">
              {data.faqs.map((faq, index) => (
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

      {/* ─── 10 RELATED ──────────────────────────────────────────── */}
      <section className="border-b border-neutral-200 py-20 dark:border-neutral-800 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionLabel index="06">{l.relatedLabel}</SectionLabel>
              <h2 className="text-3xl font-black uppercase tracking-[-0.03em] md:text-5xl">
                {l.relatedHeading}
              </h2>
            </div>
            <Link
              href={href('/services')}
              className="group inline-flex items-center gap-2 border-b border-black pb-1 text-[10px] font-bold uppercase tracking-[0.18em] dark:border-white"
            >
              {l.seeAll}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {data.related.map((item, index) => (
              <Link
                key={item.slug}
                href={href(servicePath(item.slug as ServiceSlug))}
                className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 p-7 transition-colors hover:bg-neutral-200 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:bg-neutral-800"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[10px] text-neutral-300 dark:text-neutral-700">
                    0{index + 1}
                  </span>
                  <span className="flex size-8 items-center justify-center rounded-full border border-neutral-300 text-neutral-500 transition-colors group-hover:border-black group-hover:bg-black group-hover:text-white dark:border-neutral-700 dark:group-hover:border-white dark:group-hover:bg-white dark:group-hover:text-black">
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-black uppercase leading-tight tracking-tight md:text-xl">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {item.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
