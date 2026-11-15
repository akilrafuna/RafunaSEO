# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

User-specified in the brief: Astro (latest, static output) with React islands and Tailwind v4, pnpm. shadcn for forms and dialogs; 2–4 React Bits components via the shadcn registry; Alkamanas UI (`@alkamanas/ui`) copied per component rather than imported whole; GSAP (ScrollTrigger, SplitText, DrawSVG, MotionPath) and Lenis, both off under `prefers-reduced-motion`, Lenis never on touch. Deployed as static output to GitHub Pages via `withastro/action`, custom domain in `public/CNAME`.

## Users

- **Primary:** owners of local businesses in Kosovo who arrive from a WhatsApp or Instagram link, usually on a mid-range Android phone over mobile data, often inside the Instagram or WhatsApp in-app browser. Their job: decide in under a minute whether this firm can get their business found on Google Maps, Google Search and in AI answers, then send a message. The user's planning notes name clinics, dentists, law offices, real estate and driving schools as likely niches; none is confirmed as a target segment.
- **Secondary:** Albanian business owners in the German-speaking diaspora (Germany, Switzerland, Austria), served by the German pages; and Kosovo businesses that want diaspora customers who search in German or English when they visit home.
- **Machine readers:** search crawlers and AI answer engines that read the site to describe and cite Rafuna SEO.

## Product Purpose

Rafuna SEO is a local SEO firm in Kosovo. It gets local businesses found on Google Maps, Google Search and in AI answers (ChatGPT, Gemini, Perplexity, Google AI Overviews). The website is the product demo: an owner should land on it, think "this is the level of work I want for my business", and message within one minute. Success means WhatsApp messages and free-check requests from qualified owners, plus the site itself ranking and being cited for local-SEO queries in Kosovo.

## Positioning

- **The site is the proof.** Its speed, structure, structured data, `llms.txt` and per-language URLs can be inspected by anyone (view source, PageSpeed Insights). A competitor running a slow template site cannot truthfully copy that.
- **Maps, Search and AI answers in one practice**, explained in plain Albanian.
- **Honest by construction.** Competitors, and our own old drafts, claim "#1 agency", "500+ clients" and "4.9/5". This site states only what can be checked, and the leak calculator runs on the owner's own numbers, not market statistics.
- **Founder-led studio.** The owner talks to the person doing the work, Akil Rafuna (founder). Copy says "we" for the firm and never states or implies a team size.
- **Native Albanian, English and German**, for Kosovo and the diaspora.

## Operating Context

- **WhatsApp-first sales.** Leads come from Instagram (@rafunaseo) and from WhatsApp shares.
- **The free check is a real, human-made audit.** The user already produces "Auditimi i SEO Lokal & Konkurrenca": a 3-page printable report comparing a prospect's Google Maps profile with their strongest local competitor, listing the critical gaps and a 3-step plan (examples in `../Audit/`; prospect data is confidential). The site's free-check CTA is a request form that leads to this audit, not an automated score.
- **Review-strategy deliverable:** printed QR cards ("Na vlerësoni në Google Maps!") that open the business's Google review form (example in `../Clients/Rafuna Consulting/qr code for reviews/`).
- **Contact facts:** phone and WhatsApp +383 44 114 055; email rafunaseo@gmail.com; Instagram @rafunaseo, the only social profile. Rafuna SEO has no Google Business Profile or Bing Places listing yet.
- **Service area:** a service-area business with no public office. Serves all of Kosovo plus the diaspora.

## Capabilities and Constraints

**Services, tiered by plan:**
- Local SEO and Google Business Profile optimization. Google Maps ranking belongs here and gets no separate page, so the two pages don't compete in search.
- On-page and off-page SEO (higher plans).
- Review strategy and local citations (from the €600 plan up).
- AI-search optimization (highest plan).
- Website builds: sold but secondary. They get their own page and never lead.

**Plans:** the user delegated the exact choices ("you pick best for Kosovo"), so they're shown on the decision page for confirmation:
- €300/month entry; €600/month is the plan pushed most; premium is €1,000 or €1,200/month (Claude picks); the top plan is quote-only.
- A setup fee applies when the client has no Google Business Profile or needs a site rebuild.

**Constraints:**
- The domain rafunaseo.com is not registered yet (NXDOMAIN on 2026-11-02); the user will buy it before launch. No site has ever been live, so there are no ranking URLs or redirects to preserve.
- Languages: sq (default), en, de. Each is fully pre-rendered at its own URL with native slugs. German copy gets flagged for a native check.
- Targets: Lighthouse mobile Performance ≥ 95 and 100 for Accessibility, Best Practices and SEO; CLS 0; LCP < 2.5 s; ≤ 150 KB gzipped JS on the heaviest page; no horizontal overflow at 360 and 390 px.
- **Undecided, never to be invented:** opening hours, founding year, VAT registration status, exact setup-fee amounts, website-build starting price.

## Brand Commitments

- Name "Rafuna SEO" is never translated (`translate="no"`). The wordmark is "Rafuna" plus "SEO" in a custom lockup.
- Logo: concept C "Rruga", a map pin cut by a winding street (chosen 2026-11-02). Original brief: an original map pin with a brain built into its geometry. Monoline or flat, legible at 16 px, works in one colour and reversed, can be animated as a stroke draw. Excluded: circuit lines, light bulbs, gears, sparkles, gradients inside the mark, a cartoon brain, and Google's pin geometry.
- Binding feeling from the user: premium, a private gallery or atelier; quiet, considered, expensive, with one moment that stops the scroll. Not SaaS and not a "tech agency". It must not resemble the old Rafuna SEO drafts or astralweb.net. By owner decision (2026-11-15) it shares Rafuna Consulting's palette and its Archivo typeface, as a sister brand, with a freer use of the orange; layout, signature moment and logo stay its own.
- Banned: purple gradients, dark-neon templates, the blue "analytics" look, green up-arrows, stock photos, AI handshake images, glassmorphism pile-ups, and vague superlatives ("best", "leading", "elite", "#1").
- Voice: calm, factual, short. Albanian must be native quality, not machine translation, and addresses the owner as "ju".

## Evidence on Hand

- **Rafuna Consulting** (rafunaconsulting.com): an accounting and tax firm in Prishtinë, founded in 2009 by Agron Rafuna. It is the founder's father's company, and the relationship must be disclosed wherever it's used. Rafuna SEO built the website (Astro; sq/en/de; AccountingService schema with FAQ and Offer; `llms.txt`; tax-deadline guides) and the Google review QR card. All of this can be checked on the live site.
  - The user reports that Rafuna Consulting appears #1 in ChatGPT and in the Google top 10 for accountants in Prishtinë. There is no dated proof yet, so this cannot be published until dated screenshots, Google Search Console data or Google Business Profile insights exist.
- Five office photos of Rafuna Consulting (`../Clients/Rafuna Consulting/photos/`) and the review QR card.
- Prospect audits from July 2026 (`../Audit/*.html`): evidence of the process only; never publish prospect names or data.
- This site itself, which can be measured and inspected.
- **Absent, never to be fabricated:** testimonials, review counts, client logos, other clients, traffic or revenue results, awards, ranking claims, team photos, founding year.

## Product Principles

1. **Proof over promise.** Every claim points to something checkable. If it can't be proven, it isn't said.
2. **One minute to WhatsApp.** Everything serves the decision to message; contact is always one tap away.
3. **The owner's numbers, not ours.** Illustrate with what the owner enters, never with market statistics.
4. **Plain words in the owner's language.** Albanian first; jargon gets translated into consequences: calls, visits, customers.
5. **The site is the demo.** It has to be fast, structured and citable itself, because that is the strongest argument we have.

## Accessibility & Inclusion

WCAG 2.2 AA and a Lighthouse accessibility score of 100. Tap targets ≥ 44 px, inputs ≥ 16 px. Must hold up under `prefers-reduced-motion` and with JavaScript disabled (the signature moment falls back to a static storyboard), and must work in the Instagram and WhatsApp in-app browsers on mid-range Android over slow mobile data.
