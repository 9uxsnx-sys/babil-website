'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { localizedHref, stripLocale, type Locale } from '@/lib/locale';
import { useLocale } from '@/components/providers/app-providers';

const languages: { code: Locale; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
];

export const LanguageSelector = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selected = languages.find((language) => language.code === locale) || languages[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const changeLanguage = (langCode: Locale) => {
    const target = localizedHref(langCode, stripLocale(pathname || '/'));
    setIsOpen(false);
    router.push(target);
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          'group flex items-center justify-center rounded-full p-2 transition-colors duration-300',
          'text-black dark:text-white',
          'hover:bg-neutral-100 dark:hover:bg-neutral-800',
        )}
        aria-label={`Change language, current: ${selected.label}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="flex size-10 items-center justify-center md:size-12">
          <span className="text-xl font-black uppercase leading-none tracking-tighter md:text-2xl">
            {selected.code}
          </span>
        </div>
      </button>

      {isOpen && (
        <div
          className={cn(
            'absolute right-0 top-full z-50 mt-2 w-48 origin-top-right overflow-hidden rounded-2xl',
            'border border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-900',
            'animate-fade-in ring-1 ring-black/5',
          )}
          role="listbox"
          aria-label="Language"
        >
          <div className="flex flex-col gap-1 p-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                role="option"
                aria-selected={selected.code === lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-bold transition-all',
                  selected.code === lang.code
                    ? 'bg-neutral-100 text-black dark:bg-neutral-800 dark:text-white'
                    : 'text-neutral-500 hover:bg-neutral-50 hover:text-black dark:text-neutral-400 dark:hover:bg-neutral-800/50 dark:hover:text-white',
                )}
              >
                <span className="flex-1 text-xs uppercase tracking-wider md:text-sm">{lang.label}</span>
                {selected.code === lang.code && <Check className="h-4 w-4" strokeWidth={3} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
