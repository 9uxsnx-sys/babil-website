import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import { AppProviders } from '@/components/providers/app-providers';
import SiteShell from '@/components/layout/site-shell';
import { JsonLd } from '@/components/seo/json-ld';
import { siteMetadata } from '@/lib/seo';
import { organizationSchema, websiteSchema } from '@/lib/schema';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white text-black antialiased dark:bg-black dark:text-white">
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        <AppProviders locale="en">
          <SiteShell>{children}</SiteShell>
        </AppProviders>
      </body>
    </html>
  );
}
