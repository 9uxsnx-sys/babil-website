'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { Component as TextRoll } from '@/components/ui/animated-menu';
import { LanguageSelector } from '@/components/ui/language-selector-dropdown';
import { useLocale, useLocaleHref } from '@/components/providers/app-providers';
import { servicesCopy, serviceSlugs, servicePath } from '@/lib/services';

export default function SiteHeader() {
  const { t } = useTranslation();
  const locale = useLocale();
  const href = useLocaleHref();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const menuItems = [
    { label: t('menu.home'), path: '/' },
    { label: t('menu.services'), path: '/services' },
    { label: t('menu.about'), path: '/about' },
    { label: t('menu.contact'), path: '/contact' },
  ];

  return (
    <>
      <header
        className={`${
          isMenuOpen ? 'fixed' : 'absolute'
        } top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-4 md:px-8 md:py-6 pointer-events-none`}
      >
        <div className="pointer-events-auto">
          <Link href={href('/')} aria-label={`${t('menu.home')} — Babil`} className="block">
            <img
              src="/logo.png"
              alt="Babil"
              width={160}
              height={56}
              className="h-10 w-auto object-contain md:h-14"
            />
          </Link>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto md:gap-4">
          <div
            className={`transition-opacity duration-300 ${
              isMenuOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
          >
            <LanguageSelector />
          </div>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className={`p-2 transition-colors duration-300 ${
              isMenuOpen ? 'text-black' : 'text-black dark:text-white'
            }`}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="site-menu"
          >
            <MenuToggleIcon open={isMenuOpen} className="size-10 md:size-12" />
          </button>
        </div>
      </header>

      <div
        id="site-menu"
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-40 flex flex-col bg-white transition-all duration-500 ease-in-out ${
          isMenuOpen ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center gap-10 overflow-y-auto px-6 pb-16 pt-28 md:px-10 md:pt-32 lg:flex-row lg:items-center lg:gap-24">
          <nav className="flex flex-col gap-5 md:gap-7" aria-label="Main">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                href={href(item.path)}
                onClick={() => setIsMenuOpen(false)}
                className="overflow-hidden"
              >
                <TextRoll
                  center
                  className="text-4xl font-extrabold uppercase leading-[0.9] tracking-[-0.03em] text-black md:text-6xl lg:text-7xl"
                >
                  {item.label}
                </TextRoll>
              </Link>
            ))}
          </nav>

          <div className="border-t border-neutral-200 pt-8 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
            <p className="mb-5 text-xs font-bold uppercase tracking-widest text-neutral-400">
              {t('footer.columns.services')}
            </p>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {serviceSlugs.map((slug) => (
                <li key={slug}>
                  <Link
                    href={href(servicePath(slug))}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-base font-bold uppercase tracking-tight text-neutral-500 transition-colors hover:text-black md:text-lg"
                  >
                    {servicesCopy[locale][slug].name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
