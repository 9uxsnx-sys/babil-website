'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { localizedHref, stripLocale, type Locale } from '@/lib/locale';
import { useLocale } from '@/components/providers/app-providers';

const languages: { code: Locale; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
];

export function LanguageSwitch({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const path = stripLocale(pathname || '/');

  return (
    <div
      className={cn(
        'flex items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.1em]',
        className,
      )}
    >
      {languages.map((language, index) => {
        const isActive = locale === language.code;
        return (
          <Fragment key={language.code}>
            {index > 0 && (
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
            )}
            <Link
              href={localizedHref(language.code, path)}
              hrefLang={language.code}
              aria-current={isActive ? 'true' : undefined}
              className={cn(
                'transition-colors',
                isActive
                  ? 'text-black dark:text-white'
                  : 'text-neutral-400 hover:text-black dark:text-neutral-500 dark:hover:text-white',
              )}
            >
              {language.label}
            </Link>
          </Fragment>
        );
      })}
    </div>
  );
}
