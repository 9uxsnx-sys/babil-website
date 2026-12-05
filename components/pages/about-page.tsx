'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { ArrowRight, CheckCircle2, Lock, ShieldCheck, Zap } from 'lucide-react';
import { useLocale, useLocaleHref } from '@/components/providers/app-providers';
import { aboutCopy } from '@/lib/content';
import { GridPattern } from '@/components/ui/background-patterns';

export default function AboutPage() {
  const { t } = useTranslation();
  const locale = useLocale();
  const href = useLocaleHref();
  const copy = aboutCopy[locale];

  const steps = [
    { key: 's01', label: '01' },
    { key: 's02', label: '02' },
    { key: 's03', label: '03' },
    { key: 's04', label: '04' },
  ] as const;

  return (
    <div className="bg-white text-black dark:bg-black dark:text-white">
      <section className="relative overflow-hidden pb-20 pt-32 md:pt-44">
        <GridPattern
          width={40}
          height={40}
          x={-1}
          y={-1}
          className="opacity-30 [mask-image:linear-gradient(to_bottom,white,transparent)]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-8 flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-black dark:bg-white" />
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">
              {copy.eyebrow}
            </span>
          </div>
          <h1 className="mb-10 max-w-4xl text-4xl font-black uppercase leading-[0.95] tracking-tighter md:text-6xl lg:text-7xl">
            {copy.title}
          </h1>
          <div className="grid max-w-5xl grid-cols-1 gap-8 text-lg font-medium leading-relaxed text-neutral-600 dark:text-neutral-400 md:grid-cols-2 md:text-xl">
            <p>{copy.intro}</p>
            <p>{copy.secondary}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-neutral-50 py-20 dark:border-neutral-800 dark:bg-[#050505] md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="mb-12 text-3xl font-black uppercase tracking-tighter md:text-5xl">
            {t('home.capabilities.title')}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {(['d01', 'd02', 'd03'] as const).map((key, index) => (
              <div
                key={key}
                className="flex min-h-[280px] flex-col justify-between rounded-2xl bg-black p-8 text-white dark:bg-white dark:text-black md:p-10"
              >
                <div className="select-none text-5xl font-black tracking-tighter text-neutral-700 dark:text-neutral-300 md:text-6xl">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="mb-4 text-2xl font-bold uppercase tracking-tight">
                    {t(`home.disciplines.${key}.title`)}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-neutral-400 dark:text-neutral-600">
                    {t(`home.disciplines.${key}.desc`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-24">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <h2 className="mb-6 text-4xl font-black uppercase leading-[0.9] tracking-tighter md:text-6xl">
                  {t('home.blueprint.title')}
                </h2>
                <p className="text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {t('home.blueprint.desc')}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-12 lg:col-span-7">
              {steps.map(({ key, label }) => (
                <div
                  key={key}
                  className="group relative border-l border-neutral-300 py-2 pl-8 dark:border-neutral-700 md:pl-12"
                >
                  <span className="absolute -left-[3px] top-2 h-[40px] w-[5px] origin-top scale-y-0 bg-black transition-transform duration-300 group-hover:scale-y-100 dark:bg-white" />
                  <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-neutral-400">
                    Step {label}
                  </span>
                  <h3 className="mb-3 text-2xl font-bold md:text-3xl">
                    {t(`home.blueprint.steps.${key}.title`)}
                  </h3>
                  <p className="max-w-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {t(`home.blueprint.steps.${key}.desc`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative flex flex-col items-center justify-between gap-12 overflow-hidden rounded-3xl bg-black p-8 text-white shadow-2xl dark:bg-white dark:text-black md:flex-row md:p-16">
            <CheckCircle2 className="pointer-events-none absolute -right-4 top-0 size-64 -rotate-12 opacity-10" />
            <div className="relative z-10 max-w-2xl">
              <div className="mb-6 inline-block rounded-full border border-white/10 bg-white/20 px-3 py-1 backdrop-blur-md dark:border-black/10 dark:bg-black/10">
                <span className="text-xs font-bold uppercase tracking-widest">
                  {t('home.guarantee.tag')}
                </span>
              </div>
              <h2 className="mb-6 text-3xl font-black uppercase leading-tight tracking-tighter md:text-5xl">
                {t('home.guarantee.title')}
              </h2>
              <p className="text-lg font-medium leading-relaxed text-neutral-300 dark:text-neutral-600">
                {t('home.guarantee.desc')}
              </p>
            </div>
            <div className="relative z-10 flex w-full flex-col gap-4 md:w-auto md:min-w-[250px]">
              {[
                { icon: ShieldCheck, label: t('home.guarantee.lifetime') },
                { icon: Zap, label: t('home.guarantee.rapid') },
                { icon: Lock, label: t('home.guarantee.ip') },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm dark:border-black/10 dark:bg-black/5"
                >
                  <Icon className="size-6 shrink-0" />
                  <span className="font-bold">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200 px-4 py-20 text-center dark:border-neutral-800 md:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-4xl font-black uppercase tracking-tighter md:text-6xl">
            {t('footer.ready')} {t('footer.scale')}
          </h2>
          <p className="mb-10 text-lg text-neutral-600 dark:text-neutral-400">
            {t('footer.desc')}
          </p>
          <Link
            href={href('/contact')}
            className="group inline-flex items-center gap-2 rounded-full bg-black px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
          >
            {t('footer.get_in_touch')}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
