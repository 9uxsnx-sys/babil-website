'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { useLocale, useLocaleHref } from '@/components/providers/app-providers';
import { SITE } from '@/lib/site';
import { servicesPageCopy } from '@/lib/content';
import { finalCtaCopy } from '@/lib/service-pages';
import { isServiceSlug, servicesCopy, serviceSlugs, servicePath } from '@/lib/services';

const linkClass =
  'text-sm font-medium text-neutral-400 transition-colors hover:text-white dark:text-neutral-600 dark:hover:text-black';

const contactClass =
  'inline-flex gap-2 font-semibold text-neutral-200 transition-colors hover:text-white dark:text-neutral-800 dark:hover:text-black';

export default function SiteFooter() {
  const { t } = useTranslation();
  const locale = useLocale();
  const href = useLocaleHref();
  const pathname = usePathname();

  // Closing CTA: per-service headline on service pages, the listing line on the
  // services index, page-specific lines on home / contact, and the site-wide
  // promise as the final fallback.
  const path = locale === 'fr' ? pathname.replace(/^\/fr(?=\/|$)/, '') || '/' : pathname;
  const segments = path.split('/').filter(Boolean);
  const lastSegment = segments[segments.length - 1] ?? '';
  const serviceSlug = isServiceSlug(lastSegment) ? lastSegment : null;
  const pageCta =
    segments.length === 0 || lastSegment === 'contact'
      ? t(`closingCta.${segments.length === 0 ? 'home' : lastSegment}`)
      : null;
  const ctaHeading = serviceSlug
    ? finalCtaCopy[serviceSlug][locale]
    : segments.includes('services')
      ? servicesPageCopy[locale].ctaHeading
      : pageCta;

  return (
    <footer className="relative overflow-hidden bg-black px-4 pb-16 pt-20 text-white dark:bg-white dark:text-black md:px-8 md:pt-28">
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* CLOSING CTA */}
        <div className="relative mb-20 overflow-hidden border-b border-neutral-800 pb-16 dark:border-neutral-200">
          <div className="blueprint-grid-invert pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
          <div className="relative z-10 flex flex-col items-center gap-8 text-center">
            <h2 className="max-w-4xl text-4xl font-black uppercase leading-[0.9] tracking-[-0.04em] md:text-6xl">
              {ctaHeading ?? (
                <>
                  {t('footer.ready')} <br />
                  <span className="text-neutral-500 dark:text-neutral-400">
                    {t('footer.scale')}
                  </span>
                </>
              )}
            </h2>
            <Link
              href={href('/contact')}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold uppercase tracking-widest text-black transition-colors hover:bg-neutral-200 dark:bg-black dark:text-white dark:hover:bg-neutral-800"
            >
              {t('footer.get_in_touch')}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href={href('/')} aria-label="Babil" className="inline-block">
              <img
                src="/logo-lockup.svg"
                alt="Babil"
                width={200}
                height={79}
                className="h-9 w-auto invert dark:invert-0"
              />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-300 dark:text-neutral-700">
              {t('footer.tagline')}
            </p>
            <div className="mt-6 flex flex-col gap-3 text-sm">
              <a href={`mailto:${SITE.email}`} className={`${contactClass} items-center`}>
                <Mail className="size-4" /> {SITE.email}
              </a>
              <a href={`tel:${SITE.phone}`} className={`${contactClass} items-center`}>
                <Phone className="size-4" /> {SITE.phoneDisplay}
              </a>
              <a
                href="https://maps.app.goo.gl/L1XWjkzWTyHfVM7V9"
                target="_blank"
                rel="noopener noreferrer"
                className={`${contactClass} items-start`}
              >
                <MapPin className="mt-0.5 size-4 shrink-0" />
                <span>{SITE.address.street}</span>
              </a>
            </div>
          </div>

          <nav aria-label={t('footer.columns.services')}>
            <h3 className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
              {t('footer.columns.services')}
            </h3>
            <ul className="flex flex-col gap-3">
              {serviceSlugs.map((slug) => (
                <li key={slug}>
                  <Link href={href(servicePath(slug))} className={linkClass}>
                    {servicesCopy[locale][slug].name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t('footer.columns.company')}>
            <h3 className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
              {t('footer.columns.company')}
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href={href('/contact')} className={linkClass}>
                  {t('footer.contact')}
                </Link>
              </li>
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-flex items-center gap-1`}
                >
                  Instagram <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-flex items-center gap-1`}
                >
                  WhatsApp <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label={t('footer.columns.legal')}>
            <h3 className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
              {t('footer.columns.legal')}
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href={href('/privacy')} className={linkClass}>
                  {t('footer.privacy')}
                </Link>
              </li>
              <li>
                <Link href={href('/terms')} className={linkClass}>
                  {t('footer.terms')}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-neutral-800 pt-8 text-xs text-neutral-400 dark:border-neutral-200 dark:text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. {t('footer.rights')}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em]">Algiers · Remote worldwide</p>
        </div>
      </div>
    </footer>
  );
}
