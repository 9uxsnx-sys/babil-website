import { createInstance } from 'i18next';
import { resources } from './translations';
import type { Locale } from './locale';

export type { Locale } from './locale';
export { locales, defaultLocale, localizedHref, stripLocale, isLocale } from './locale';

/**
 * One i18n instance per render so the server can render both locales at the
 * same time without the two requests sharing mutable state.
 */
export function createI18n(locale: Locale) {
  const instance = createInstance();

  instance.init({
    resources,
    lng: locale,
    fallbackLng: 'en',
    supportedLngs: ['en', 'fr'],
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });

  return instance;
}
