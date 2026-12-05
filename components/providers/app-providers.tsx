'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import { createI18n } from '@/lib/i18n';
import { localizedHref, type Locale } from '@/lib/locale';

const LocaleContext = createContext<Locale>('en');

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/**
 * Returns a helper that turns an unprefixed app path into a link for the
 * current locale, plus a router push that does the same.
 */
export function useLocaleHref(): (path: string) => string {
  const locale = useLocale();
  return (path: string) => localizedHref(locale, path);
}

export function AppProviders({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const [i18n] = useState(() => createI18n(locale));

  return (
    <LocaleContext.Provider value={locale}>
      <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
    </LocaleContext.Provider>
  );
}
