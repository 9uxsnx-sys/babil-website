'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useLocale, useLocaleHref } from '@/components/providers/app-providers';
import { legalCopy } from '@/lib/content';

export default function LegalPage({ doc }: { doc: 'privacy' | 'terms' }) {
  const locale = useLocale();
  const href = useLocaleHref();
  const content = legalCopy[locale][doc];

  return (
    <div className="bg-white pb-24 pt-32 text-black dark:bg-black dark:text-white md:pt-40">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <Link
          href={href('/')}
          className="group mb-10 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-500 transition-colors hover:text-black dark:hover:text-white"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          {locale === 'fr' ? 'Retour à l’accueil' : 'Back to home'}
        </Link>

        <h1 className="mb-4 text-4xl font-black uppercase tracking-tighter md:text-6xl">
          {content.title}
        </h1>
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-neutral-400">
          {content.updated}
        </p>
        <p className="mb-14 border-b border-neutral-200 pb-10 text-lg leading-relaxed text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
          {content.intro}
        </p>

        <div className="flex flex-col gap-10">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-4 text-xl font-bold md:text-2xl">{section.heading}</h2>
              <div className="flex flex-col gap-3">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-neutral-600 dark:text-neutral-400"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
