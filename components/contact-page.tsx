'use client';

import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE } from '@/lib/site';
import { Eyebrow, SectionLabel } from '@/components/design/section-kit';

export default function ContactPage() {
  const { t } = useTranslation();

  const details = [
    { icon: Mail, label: t('contact.email'), value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: Phone, label: t('contact.call'), value: SITE.phoneDisplay, href: `tel:${SITE.phone}` },
    {
      icon: MapPin,
      label: t('contact.location'),
      value: 'Commercial center, Mohammedia Mall, floor 3',
      href: 'https://maps.app.goo.gl/L1XWjkzWTyHfVM7V9',
    },
  ];

  const socials = [
    { label: 'Instagram', href: 'https://www.instagram.com/babil__inc?igsh=bWQ3M3hkY2thbmph' },
    { label: 'WhatsApp', href: 'https://wa.me/213774276750' },
  ];

  return (
    <div className="bg-white text-black dark:bg-black dark:text-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-neutral-200 dark:border-neutral-800">
        <div className="blueprint-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black_20%,transparent_95%)]" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-32 md:px-8 md:pb-20 md:pt-40">
          <Eyebrow>{t('contact.eyebrow')}</Eyebrow>

          <h1 className="max-w-4xl text-[2.5rem] font-black uppercase leading-[0.9] tracking-[-0.04em] sm:text-5xl lg:text-[4.25rem]">
            {t('contact.title')}
          </h1>

          <p className="mt-8 max-w-2xl text-base font-medium leading-relaxed text-neutral-600 dark:text-neutral-400 md:text-lg">
            {t('contact.desc')}
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            {/* Details */}
            <div className="lg:col-span-5">
              <SectionLabel index="01">{t('contact.details')}</SectionLabel>

              <div>
                {details.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex flex-col gap-2 border-t border-neutral-200 py-6 dark:border-neutral-800 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <span className="flex shrink-0 items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                      <Icon className="size-4" />
                      {label}
                    </span>
                    <span className="text-base font-bold tracking-tight transition-colors group-hover:text-neutral-500 dark:group-hover:text-neutral-400 md:text-lg">
                      {value}
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-14">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                  {t('contact.follow')}
                </p>
                <div>
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between border-t border-neutral-200 py-5 dark:border-neutral-800"
                    >
                      <span className="text-sm font-bold uppercase tracking-[0.18em]">
                        {social.label}
                      </span>
                      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Booking */}
            <div className="lg:col-span-7">
              <SectionLabel index="02">{t('contact.book')}</SectionLabel>

              <div className="h-[620px] rounded-2xl border border-neutral-200 p-2 dark:border-neutral-800 md:h-[720px]">
                <iframe
                  src={`${SITE.calendly}?hide_event_type_details=1&hide_gdpr_banner=1`}
                  width="100%"
                  height="100%"
                  title="Book a Consultation"
                  loading="lazy"
                  className="h-full w-full rounded-xl border-0 bg-white"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
