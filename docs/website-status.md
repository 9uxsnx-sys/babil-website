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

---

## 7. Service page — structure audit

**Date:** 5 December 2026 · **Status:** audit complete, restructure pending

### 7.1 Locked service list (8)

| Pillar | Services |
| --- | --- |
| Build | Websites & E-commerce · Web Applications · Mobile Apps |
| Systems | Business Systems & ERP · Systems Integration |
| Intelligence | AI & Automation · Data & Analytics |
| Operate | Support & Maintenance |

No ninth service. Physical security, legacy modernisation, dedicated teams and product design stay out of the public catalogue.

### 7.2 Current sections on the Business Systems test page

1. Hero + datasheet strip
2. The situation (before / after)
3. What you get (8-tile bento)
4. What a typical system covers (modules + marquee)
5. How it runs (sticky process)
6. Engagement options
7. Proof (terminal + 3 facts)
8. Tech marquee
9. FAQ
10. Related services
11. Final CTA

### 7.3 Verdict per section

| # | Section | Verdict | Reason |
| --- | --- | --- | --- |
| 1 | Hero | Keep | Position and intent in 5 seconds |
| 2 | Situation | Keep | Relevance test; structured before/after |
| 3 | What you get | Merge into Scope | Overlaps with #4 |
| 4 | Modules | Merge into Scope | Second consecutive list of inclusions |
| 5 | Process | Keep | Strongest risk-reduction section |
| 6 | Engagements | Keep, move after proof | Trust before the ask |
| 7 | Proof | Keep slot, replace content | Terminal mock is capability, not evidence |
| 8 | Tech marquee | Downgrade to a strip | Texture, not a section |
| 9 | FAQ | Keep | Objections + rich results |
| 10 | Related | Keep | Internal linking |
| 11 | Final CTA | Keep, add next steps | One button with no expectation-setting |

### 7.4 Structural problems

1. **Sections 3 and 4 are the same section twice.** Deliverables and modules are both "what's included". They should be one Scope section with two groups.
2. **Proof sits after engagements, and isn't proof.** A rendered terminal is a capability statement. The slot is right; the content is a placeholder until a real case study or testimonial exists.
3. **No guarantee strip.** Warranty, ownership and milestone payments are only on the homepage.
4. **No "what happens next".** The final CTA doesn't say what occurs after the click.

### 7.5 Target structure

```
1  Hero
2  The situation          before / after
3  Scope                  modules + deliverables, merged
4  How it runs            process
5  Proof                  real case study or testimonial
6  Engagement options     quote only
7  Guarantee strip        warranty, ownership, milestones
8  Tech strip             one line
9  FAQ
10 Related services
11 Final CTA + what happens next
```

Narrative: problem → scope → how → evidence → ask → reassurance → objections → close.

### 7.6 "The situation" — final design

**Purpose:** prove the visitor's problem is understood before any solution is presented. The relevance test.

**Iterations:**
1. Three dense paragraphs + abstract chaos/order illustration — unscannable, no mirror between pain and outcome.
2. Two independent columns — pairing implied by proximity, not shown; broken on mobile.
3. Framed split panel, grey vs black — correct pairing, but still read as a table in a box.
4. Transformation flows (dashed card → animated connector → solid card) — good semantics, too much UI chrome.
5. **Final:** full-bleed black interlude. Section label, oversized white headline, then four statements in a 2×2 grid — hairline top border, mono index, pain at `text-2xl` medium weight, outcome below in white/55 with an arrow that slides on hover. Faint blueprint grid masked to the top-left.

**Why this one:** research on premium agency sites converges on black + oversized type; the band becomes a narrative beat between two white chapters, and no cards or connectors are needed. It also fits the existing brand (same black and grid as the hero and final CTA). Mobile stacks to one column.

### 7.7 Implemented structure

**Status:** complete on `/services/business-systems` (EN + FR), build passing.

```
01  Hero                  ServiceHeroDiagram from the locked set + datasheet strip
02  The situation         black interlude, 4 pain → outcome statements
03  Scope                 8 deliverables (left) + 6 modules (right), one section
04  Proof                 live reference-environment panel + 3 facts
05  Engagements           3 packages, quote only
06  Guarantee             4 points: ownership, milestones, fixed scope, 30-day support
07  Tech strip            marquee
08  FAQ                   8 questions incl. price and phasing
09  Related services      3 internal links
10  Final CTA             + 3 next steps (call → scoping → proposal)
```

**Content decisions:**
- Deliverables shortened to 8 single-line items so the list can be scanned.
- Proof is now honest: "A working system, not a slide deck" backed by the live Odoo environment, not a rendered terminal with invented checkmarks.
- Two FAQs added per language: how price is set, and whether a single-module start is possible.

### 7.8 Remaining

- [ ] Replace the reference-environment panel with a real case study or named testimonial once one exists
- [ ] Delete unused `SystemDiagram` and `ChaosOrder` from the template
- [ ] Apply the finished template to the other 7 services
- [ ] URL rename plan: `/services/web-design` → `/services/websites`, with 301s
- [ ] Remove `/services/b2b` and `/services/smart-security` with 301s
