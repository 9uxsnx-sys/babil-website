'use client';

import type { ReactNode } from 'react';
import SiteHeader from './site-header';
import SiteFooter from './site-footer';
import ScrollToTop from '@/components/ui/scroll-to-top';
import { useLocale } from '@/components/providers/app-providers';

export default function SiteShell({ children }: { children: ReactNode }) {
  const locale = useLocale();
  const skipLabel = locale === 'fr' ? 'Aller au contenu' : 'Skip to content';

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-black focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:uppercase focus:tracking-widest focus:text-white"
      >
        {skipLabel}
      </a>
      <SiteHeader />
      <main id="main" className="min-h-[70vh]">
        {children}
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}
