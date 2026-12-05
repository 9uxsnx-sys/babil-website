export type Locale = 'en' | 'fr';

export const locales: Locale[] = ['en', 'fr'];

export const defaultLocale: Locale = 'en';

/**
 * English lives at the root, French under /fr.
 */
export function localizedHref(locale: Locale, path: string): string {
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  if (locale === 'fr') {
    return clean ? `/fr${clean}` : '/fr';
  }
  return clean || '/';
}

/**
 * Removes the /fr prefix so a path can be re-localised.
 */
export function stripLocale(pathname: string): string {
  if (pathname === '/fr') return '/';
  if (pathname.startsWith('/fr/')) return pathname.slice(3);
  return pathname || '/';
}

export function isLocale(value: string): value is Locale {
  return value === 'en' || value === 'fr';
}
