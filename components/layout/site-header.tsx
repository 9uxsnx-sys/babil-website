'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Menu, X } from 'lucide-react';
import { LanguageSwitch } from '@/components/layout/language-switch';
import { useLocaleHref } from '@/components/providers/app-providers';
import { cn } from '@/lib/utils';

export default function SiteHeader() {
  const { t } = useTranslation();
  const href = useLocaleHref();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const menuItems = [
    { label: t('menu.home'), path: '/' },
    { label: t('menu.services'), path: '/services' },
  ];

  const isActive = (path: string) =>
    path === '/' ? pathname === href('/') : pathname.startsWith(href(path));

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="flex h-[72px] items-center justify-between gap-8 px-6 md:h-[88px] md:px-10 lg:px-14">
        <Link href={href('/')} aria-label={`${t('menu.home')}, Babil`} className="shrink-0">
          <img
            src="/logo-lockup.svg"
            alt="Babil"
            width={200}
            height={79}
            className="h-8 w-auto dark:invert md:h-10"
          />
        </Link>

        <div className="flex items-center gap-8 md:gap-10">
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                href={href(item.path)}
                aria-current={isActive(item.path) ? 'page' : undefined}
                className={cn(
                  'text-[15px] font-semibold leading-none transition-colors',
                  isActive(item.path)
                    ? 'text-black dark:text-white'
                    : 'text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-white',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <LanguageSwitch className="hidden sm:flex" />

          <Link
            href={href('/contact')}
            aria-current={pathname.startsWith(href('/contact')) ? 'page' : undefined}
            className="hidden h-9 items-center gap-1.5 rounded-full bg-black px-5 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 md:inline-flex"
          >
            {t('menu.contact')}
            <ArrowRight className="size-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            className="-mr-2 inline-flex size-11 items-center justify-center text-black dark:text-white md:hidden"
          >
            {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-nav"
          className="mx-6 rounded-2xl border border-neutral-200 bg-white px-5 py-2 dark:border-neutral-800 dark:bg-black md:hidden"
        >
          <nav aria-label="Main" className="flex flex-col">
            {menuItems.map((item, index) => (
              <Link
                key={item.path}
                href={href(item.path)}
                aria-current={isActive(item.path) ? 'page' : undefined}
                className="flex items-center justify-between border-b border-neutral-100 py-4 dark:border-neutral-900"
              >
                <span
                  className={cn(
                    'text-xl font-bold tracking-tight',
                    isActive(item.path)
                      ? 'text-neutral-400 dark:text-neutral-500'
                      : 'text-black dark:text-white',
                  )}
                >
                  {item.label}
                </span>
                <span className="font-mono text-[11px] text-neutral-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-between py-4">
            <LanguageSwitch />
            <Link
              href={href('/contact')}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-black px-6 text-[12px] font-bold uppercase tracking-[0.16em] text-white dark:bg-white dark:text-black"
            >
              {t('menu.contact')}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
