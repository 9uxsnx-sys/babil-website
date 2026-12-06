'use client';

import { ServiceHeroDiagram, type DiagramSlug } from './service-hero-diagrams';

const items: { slug: DiagramSlug; label: string; note: string }[] = [
  {
    slug: 'websites',
    label: 'Websites & E-commerce',
    note: 'Browser window, hero block, two product cards, cursor.',
  },
  {
    slug: 'web-apps',
    label: 'Web Applications',
    note: 'App shell, sidebar, data table, bar chart.',
  },
  {
    slug: 'mobile-apps',
    label: 'Mobile Apps',
    note: 'Two phones offset, list rows, notification, sync link.',
  },
  {
    slug: 'business-systems',
    label: 'Business Systems & ERP',
    note: 'Core block with six modules wired in, dashed links.',
  },
  {
    slug: 'integrations',
    label: 'Systems Integration',
    note: 'Two systems bridged, three data packets travelling.',
  },
  {
    slug: 'ai-automation',
    label: 'AI & Automation',
    note: 'Three messy branches converging into one clean flow.',
  },
  {
    slug: 'data-analytics',
    label: 'Data & Analytics',
    note: 'Three KPI tiles, one line chart, one bar chart.',
  },
  {
    slug: 'support',
    label: 'Support & Maintenance',
    note: 'Uptime pulse, three checkpoints, a gauge.',
  },
];

export default function HeroElementsPreview() {
  return (
    <div className="min-h-screen bg-white pb-24 pt-28 text-black dark:bg-black dark:text-white md:pt-36">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-400">
            Internal review — not indexed
          </p>
          <h1 className="text-4xl font-black uppercase leading-[0.9] tracking-[-0.03em] md:text-6xl">
            Hero elements
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
            The same eight diagrams, rendered at hero size in the same frame used on the service
            pages. Judge them as a set: line weight, density, and whether each reads instantly at a
            glance. All eight use <span className="font-mono">currentColor</span>, so they invert
            automatically.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((item, index) => (
            <div key={item.slug} className="flex flex-col">
              <div className="rounded-[1.75rem] border border-neutral-200 bg-neutral-100 p-5 dark:border-neutral-800 dark:bg-neutral-900 md:p-7">
                <div className="mb-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-400">
                  <span>
                    SYS.MAP / {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    LIVE
                  </span>
                </div>

                <ServiceHeroDiagram slug={item.slug} />

                <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-4 dark:border-neutral-800">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400">
                    {item.slug}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400">
                    600 × 460
                  </span>
                </div>
              </div>

              <div className="mt-4 px-1">
                <h2 className="text-lg font-black uppercase tracking-tight">{item.label}</h2>
                <p className="mt-1 text-sm leading-relaxed text-neutral-500">{item.note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-neutral-200 pt-8 dark:border-neutral-800">
          <p className="max-w-2xl text-sm leading-relaxed text-neutral-500">
            Check three things as a set: (1) does every diagram have the same visual weight, or do
            some look busier than others; (2) does each one read without a caption; (3) do they share
            one language — thin strokes, small node dots, dashed accents — or do they feel like eight
            different illustrators.
          </p>
        </div>
      </div>
    </div>
  );
}
