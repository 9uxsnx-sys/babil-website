# Babil — Agency Website

Marketing website for Babil, built with the Next.js App Router and deployed on Vercel.

## Stack

- **Framework:** Next.js 14 (App Router, static generation)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3 (compiled at build time — no CDN)
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **i18n:** i18next + react-i18next (English and French)
- **Fonts:** Inter via `next/font` (self-hosted)

## Routes

| English | French |
| --- | --- |
| `/` | `/fr` |
| `/services` | `/fr/services` |
| `/services/websites` | `/fr/services/websites` |
| `/services/web-apps` | `/fr/services/web-apps` |
| `/services/mobile-apps` | `/fr/services/mobile-apps` |
| `/services/business-systems` | `/fr/services/business-systems` |
| `/services/integrations` | `/fr/services/integrations` |
| `/services/ai-automation` | `/fr/services/ai-automation` |
| `/contact` | `/fr/contact` |
| `/privacy` | `/fr/privacy` |
| `/terms` | `/fr/terms` |

Retired URLs (`/about`, `/services/web-design`, `/services/b2b`, `/services/smart-security`, `/services/data-analytics`, `/services/support`) permanently redirect in `next.config.mjs`.

## Project structure

```
app/
  (en)/                 English routes (root layout, lang="en")
  (fr)/fr/              French routes (root layout, lang="fr")
  robots.ts             Generated /robots.txt
  sitemap.ts            Generated /sitemap.xml
components/
  layout/               Header, footer, page shell
  pages/                Route-level page compositions
  ui/                   Reusable UI primitives
  providers/            i18n + locale provider
  seo/                  JSON-LD helper
lib/
  translations.ts       All UI copy (en/fr)
  content.ts            Long-form page copy (legal, services index)
  seo.ts                Per-page titles, descriptions, canonical, hreflang, OG
  services.ts           Service slugs and short descriptions
  site.ts               Company details (email, phone, address, socials)
  schema.ts             Structured data (Organization, Service, FAQ, breadcrumb)
```

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Production build

```bash
npm run build
npm start
```

## Editing content

- Navigation labels, pricing, FAQs and marketing copy live in `lib/translations.ts`.
- Page titles and meta descriptions live in `lib/seo.ts`.
- Service names and short descriptions live in `lib/services.ts`.
- Contact details, address and social links live in `lib/site.ts`.

## SEO and security

- Every page has a unique title, description, canonical URL and `en` / `fr` hreflang alternates.
- `robots.txt` and `sitemap.xml` are generated automatically from `app/robots.ts` and `app/sitemap.ts`.
- JSON-LD structured data is emitted for the organisation, website, services, FAQs and breadcrumbs.
- Open Graph and Twitter cards share one branded 1200×630 image at `public/og-image.png`.
- Security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) are defined in `next.config.mjs`.
- The apex domain `babil-inc.com` permanently redirects to `https://www.babil-inc.com`.

## Search Console

1. Add `https://www.babil-inc.com` as a property in Google Search Console.
2. Choose the HTML tag verification method, copy only the `content` value, and set it as `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in the hosting environment.
3. Rebuild and deploy, then confirm verification.
4. Submit `https://www.babil-inc.com/sitemap.xml` under Sitemaps.

## Deployment

The repository deploys automatically to Vercel on every push to `main`. The framework preset must be **Next.js** (declared in `vercel.json`).
