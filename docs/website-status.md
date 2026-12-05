# Babil — Website Status & Work Plan

**Snapshot:** 5 December 2026
**Live:** https://www.babil-inc.com
**Stack:** Next.js 14 (App Router, static generation) · Tailwind 3 · i18next (EN/FR) · Vercel

---

## 1. Where we are

All numbers below were measured against the live site, not estimated.

| Check | Result |
| --- | --- |
| URLs in sitemap returning 200 | 24 / 24 |
| Unique page titles | 24 / 24 |
| Meta descriptions | 24 / 24 |
| Self-referencing canonical | 24 / 24 |
| Single H1 per page | 24 / 24 |
| EN/FR hreflang pairs | Present |
| JSON-LD (Organization, WebSite, Service, FAQPage, BreadcrumbList) | Live |
| `robots.txt` + `sitemap.xml` | Live |
| Sitemap read by Google | Success — 24 discovered |
| Security headers (CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy) | Live |
| Branded 404 (EN + FR) | Live |
| Fonts / CSS / JS | Bundled, no CDN |
| Google Search Console | Domain property verified |
| Homepage indexed | Yes |

**Structure:** max depth of 2 clicks, no orphan pages, no duplicate URLs, no redirect chains. This is clean and should not be restructured.

---

## 2. Measured gaps

### Metadata slightly over the display limits

| Page | Issue |
| --- | --- |
| `/` and `/fr` | Title > 60 characters |
| `/services` and `/fr/services` | Title > 60 characters, description > 165 |
| `/fr/services/mobile-apps` | Title > 60 characters |
| `/fr/about` | Description > 165 characters |

Impact: truncation with "…" in search results. Minor CTR loss, not a penalty.

### Thin content

Average visible text: **255 words**. Pages under 300 words:

| Page | Words |
| --- | --- |
| `/services/mobile-apps` | 114 |
| `/services` | 148 |
| `/services/ai-automation` | 217 |
| `/services/smart-security` | 226 |
| `/about` | 273 |
| `/services/b2b` | 276 |
| `/contact` | 43 (mostly a Calendly iframe — acceptable by design) |

Impact: pages will index, but will not outrank competitors with substantive content and case studies.

### Other open items

| Item | Severity | Owner |
| --- | --- | --- |
| Apex `babil-inc.com` → www is **307** (Vercel platform setting) | Low — canonicals already point to www | Vercel dashboard |
| No analytics / conversion tracking | Medium | Needs GA4 property ID |
| Email still `@gmail.com`, no MX/SPF/DKIM/DMARC | Medium — trust + deliverability | DNS access |
| No backlinks / domain authority | High — biggest ranking blocker | Off-site work |
| No portfolio, case studies or testimonials | High — conversion blocker | Needs real project data |

---

## 3. Rules for the design pass

1. **Freeze the URL map.** These 24 URLs are permanent:
   `/`, `/services`, `/services/{web-design,business-systems,mobile-apps,ai-automation,smart-security,b2b}`, `/about`, `/contact`, `/privacy`, `/terms` and the `/fr/...` mirrors.
2. **Same URLs = no SEO reset.** Changing layout, colours, images or copy is safe. Google simply recrawls and updates.
3. **If a URL must change,** add a 301 redirect and update the canonical and sitemap in the same change. Renaming without a redirect is the one thing that loses history.
4. **Keep content in the HTML.** Do not move H1s or body copy behind tabs, accordions that unmount, or client-only rendering.
5. **Watch performance.** Avoid autoplaying video, heavy hero images or large animation libraries. Core Web Vitals are a ranking input.
6. **Do not request indexing for every tweak.** Google recrawls on its own; manual requests are capped near 10/day.

---

## 4. Workflow

### Local preview (primary loop)

```bash
cd c:\Projects\babil-website
npm run dev
```

Open http://localhost:3000 — hot reload on every change. Only works on this machine.

### Vercel preview deployments (phone / client review)

```
git checkout -b design-pass
git push -u origin design-pass
```

Vercel builds a preview URL that does **not** affect production. Useful to check on a real phone.

### Production

Merge/push to `main` → Vercel rebuilds automatically → live in ~1–2 minutes.

---

## 5. Backlog (in order)

- [ ] Design pass on existing URLs (client review)
- [ ] Trim the 5 long titles and 3 long descriptions
- [ ] Expand thin service pages to 500–900 words (real detail, not filler)
- [ ] Add 2–3 case studies once real project material is available
- [ ] Add GA4 + conversion events (Calendly click, email click, phone click)
- [ ] Change apex redirect to 308 in Vercel domain settings
- [ ] Move email to `@babil-inc.com` with SPF/DKIM/DMARC
- [ ] Backlinks: Instagram bio, LinkedIn, Google Business Profile, client signatures
- [ ] Optional: Arabic `/ar` with RTL (deferred — EN/FR only for now)

---

## 6. Definition of done (technical)

- [x] Every page has title, description, canonical, H1, hreflang
- [x] Sitemap and robots generated and submitted
- [x] Structured data on home, services and service detail pages
- [x] Security headers on every route
- [x] Branded 404 in both languages
- [x] Search Console verified, sitemap accepted
- [ ] All 24 URLs indexed
- [ ] Analytics recording conversions
