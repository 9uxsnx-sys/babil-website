'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { useLocale, useLocaleHref } from '@/components/providers/app-providers';
import { SITE } from '@/lib/site';
import { servicesCopy, serviceSlugs, servicePath } from '@/lib/services';

export default function SiteFooter() {
  const { t } = useTranslation();
  const locale = useLocale();
  const href = useLocaleHref();

  return (
    <footer className="relative overflow-hidden border-t border-neutral-200 bg-neutral-50 px-4 py-20 dark:border-neutral-800 dark:bg-[#050505] md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 flex flex-col items-start gap-8 border-b border-neutral-200 pb-16 dark:border-neutral-800 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="mb-6 text-4xl font-black uppercase leading-none tracking-tighter md:text-7xl md:leading-[0.9]">
              {t('footer.ready')} <br />
              <span className="text-neutral-400 dark:text-neutral-600">{t('footer.scale')}</span>
            </h2>
            <p className="max-w-xl text-lg text-neutral-600 dark:text-neutral-400">
              {t('footer.desc')}
            </p>
          </div>
          <Link
            href={href('/contact')}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-black px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
          >
            {t('footer.get_in_touch')}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href={href('/')} aria-label="Babil" className="inline-block">
              <img src="/logo.png" alt="Babil" width={140} height={48} className="h-11 w-auto" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
              {t('footer.tagline')}
            </p>
            <div className="mt-6 flex flex-col gap-3 text-sm">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 font-semibold text-neutral-700 transition-colors hover:text-black dark:text-neutral-300 dark:hover:text-white"
              >
                <Mail className="size-4" /> {SITE.email}
              </a>
              <a
                href={`tel:${SITE.phone}`}
                className="inline-flex items-center gap-2 font-semibold text-neutral-700 transition-colors hover:text-black dark:text-neutral-300 dark:hover:text-white"
              >
                <Phone className="size-4" /> {SITE.phoneDisplay}
              </a>
              <a
                href="https://maps.app.goo.gl/L1XWjkzWTyHfVM7V9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2 font-semibold text-neutral-700 transition-colors hover:text-black dark:text-neutral-300 dark:hover:text-white"
              >
                <MapPin className="mt-0.5 size-4 shrink-0" />
                <span>{SITE.address.street}</span>
              </a>
            </div>
          </div>

          <nav aria-label={t('footer.columns.services')}>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-widest text-neutral-400">
              {t('footer.columns.services')}
            </h3>
            <ul className="flex flex-col gap-3">
              {serviceSlugs.map((slug) => (
                <li key={slug}>
                  <Link
                    href={href(servicePath(slug))}
                    className="text-sm font-semibold text-neutral-600 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
                  >
                    {servicesCopy[locale][slug].name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t('footer.columns.company')}>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-widest text-neutral-400">
              {t('footer.columns.company')}
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  href={href('/about')}
                  className="text-sm font-semibold text-neutral-600 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
                >
                  {t('footer.about')}
                </Link>
              </li>
              <li>
                <Link
                  href={href('/contact')}
                  className="text-sm font-semibold text-neutral-600 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
                >
                  {t('footer.contact')}
                </Link>
              </li>
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-600 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
                >
                  Instagram <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-600 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
                >
                  WhatsApp <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label={t('footer.columns.legal')}>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-widest text-neutral-400">
              {t('footer.columns.legal')}
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  href={href('/privacy')}
                  className="text-sm font-semibold text-neutral-600 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
                >
                  {t('footer.privacy')}
                </Link>
              </li>
              <li>
                <Link
                  href={href('/terms')}
                  className="text-sm font-semibold text-neutral-600 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
                >
                  {t('footer.terms')}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-neutral-200 pt-8 text-xs text-neutral-400 dark:border-neutral-800 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. {t('footer.rights')}
          </p>
          <p className="uppercase tracking-widest">Algiers · Remote worldwide</p>
        </div>
      </div>
    </footer>
  );
}
