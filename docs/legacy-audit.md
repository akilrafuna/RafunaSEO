# Audit of the previous Rafuna SEO site (2 November 2026)

## What was live

- **rafunaseo.com does not resolve** (DNS: non-existent domain). Nothing was ever published there, so **no URL is indexed, nothing ranks, and no redirects are needed.** The new site starts with a clean URL structure.
- Three local drafts exist and stay untouched as an archive:
  - `Website/rafunaseo/` (v1)
  - `website v2 claude/`
  - `website v2 antigravity/`
- Screenshots at 390×844 and 1440 are in `_research/legacy-audit/`.

## Baseline Lighthouse (mobile, local copies)

| Draft | Performance | Accessibility | Best Practices | SEO | LCP | Blocking time | Page weight |
|---|---|---|---|---|---|---|---|
| v1 `Website/rafunaseo` | 98 | 100 | 100 | 90 | 1.7 s | 0 ms | 7,733 KiB (background videos) |
| v2 claude | 82 | 96 | 100 | 100 | 2.1 s | 480 ms | 372 KiB |
| v2 antigravity | 57 | 80 | 100 | 100 | 2.3 s | 16,680 ms | 403 KiB |

## What the drafts got wrong, and what the new site does instead

| Problem in the drafts | New site |
|---|---|
| Invented claims: "#1 Agjencia SEO në Kosovë", "500+ Biznese të Rritura", "4.9/5", "150% Rritje", "14 Ditë për Rezultate" | Nothing unprovable. Every claim carries its source and date; client results appear only with dated proof |
| Purple gradient (v1) and dark-neon looks (v2) | Light drafting-film ground, one brass accent; daylight-readable on phones |
| v2 hid the whole first screen behind a "RAFUNA" loading animation | Hero renders immediately; LCP 0.9–1.1 s on simulated slow 4G |
| Language switched by JavaScript on one URL (v2) | sq, en and de each fully pre-rendered at their own URL with hreflang + x-default |
| No hreflang on pages; sitemap listed one URL | Sitemap with all 42 URLs, `xhtml:link` alternates and real `lastmod` |
| og:image missing (v1, antigravity) | Absolute 1200×630 PNG per page and language, each under 120 KB |
| No llms.txt | `/llms.txt` and `/llms-full.txt` generated from the same data as the pages |
| Thin single-block schema | One connected `@graph` per page: ProfessionalService, WebSite, WebPage, BreadcrumbList, Service + Offer, OfferCatalog, FAQPage, CreativeWork, HowTo |
| One URL, nothing to rank | 14 page types × 3 languages: services, pricing, case study, guide, about, contact, free check |
| Font Awesome icon font in headings | Authored SVG icons, one stroke weight, no icon fonts |
| Horizontal overflow risk on mobile (antigravity) | Verified: no overflow at 360 and 390 px on every page |

## Redirect map

None needed: no old URL was ever live. If the domain had been live elsewhere, keep the slugs; GitHub Pages cannot send true 301s (Astro `redirects` emits meta-refresh pages).
