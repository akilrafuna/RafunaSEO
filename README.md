# Rafuna SEO — v2

A scroll-driven narrative site. Not a brochure with animations bolted on: the page
makes one argument, and each section is a beat in it.

**The story:** you exist → but you're #47 → that costs you real money → here's the
method → now you're #1 → here's the ground we cover → here's who we do it for →
here's how we differ → here's the price → let's start.

Static HTML/CSS/JS. No build step, no framework, no bundler. Three CDN scripts.

---

## The nine acts

| # | Section | What it does | Mechanic |
|---|---------|--------------|----------|
| 00 | Hero | "Ti ekziston. Por Google nuk të sheh." | Canvas searchlight — the field of signals is dark except where your cursor looks. One dot is already lit. |
| 01 | Realiteti | A real search happens in front of you | **Pinned + scrubbed.** Query types itself, results scroll past, rank counter climbs 1→47, then the verdict: `0.63%` |
| 02 | Kostoja | What invisibility costs | Counters that run on entry |
| 03 | Metoda | Audit → Optimize → Dominate | **Pinned horizontal scroll** |
| 04 | Rezultati | The same search, after | **Pinned + scrubbed.** #47 → #1, competitors renumber as you pass them |
| 05 | Territori | Kosovo, city by city | SVG network self-draws; list ↔ map hover sync |
| 06 | Specializimet | Dental tourism, law, real estate, local pack | Stacking sticky cards |
| 07 | Dallimi | vs. other agencies | Editorial comparison, reflows to labelled rows on mobile |
| 08 | Planet | €500 / €1.000 / €2.000+ | — |
| 09 | Kontakti | Free audit request | Validated form → prefilled mailto |

Acts 01 and 04 are deliberate mirrors: the problem stated, then the same frame replayed as the payoff.

---

## Design

| Token | Value | Role |
|---|---|---|
| `--ink` | `#08080A` | Near-black base |
| `--bone` | `#EDEAE3` | Warm off-white — never pure `#fff` |
| `--acid` | `#C9F31D` | The signal. Used sparingly: it means "found". |
| `--red` | `#FF3B1F` | The problem state. Only in acts 01/04. |

Type: **Bricolage Grotesque** (variable, condensed for display) · **Instrument Serif
Italic** (emotional accents, always in acid) · **JetBrains Mono** (chapter numbers, meta).

Deliberately *not* the purple/cyan gradient look of v1 — every SEO agency uses it.

---

## Hosting on GitHub Pages

Nothing to build. Push and point Pages at it.

```bash
cd "website v2 claude"
git init
git add .
git commit -m "Rafuna SEO v2"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

Then **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`**.

Live at `https://<you>.github.io/<repo>/` in about a minute.

`.nojekyll` is included so GitHub serves every file untouched.

### Custom domain

Add a `CNAME` file containing `rafunaseo.com`, point the DNS at GitHub, then tick
*Enforce HTTPS*. After that, do a find-and-replace on `https://rafunaseo.com` if the
domain ends up different — it appears in the canonical tag, Open Graph tags,
`sitemap.xml`, `robots.txt`, and the JSON-LD block.

---

## Before you go live

- [ ] **`assets/og-image.png`** — 1200×630 social preview. Referenced but not created; without it, links unfurl blank.
- [ ] Verify the address in the JSON-LD (`index.html`, `PostalAddress`) — currently Prishtinë 10000 with no street.
- [ ] Real stats. The `0.63% / 92% / 46% / 76%` figures are industry-standard published numbers, but the client names in acts 01/04 are invented placeholders — swap them for anonymised real ones once you have results.
- [ ] Submit `sitemap.xml` in Google Search Console.

---

## Local preview

```bash
node "dev-server.js"     # → http://localhost:4321
```

Opening `index.html` directly with `file://` works too, but a server is closer to production.

---

## Notes for whoever edits this next

**Language.** Albanian is the source of truth in the markup. English lives in
`data-en` attributes alongside every `data-al`. To change copy, change both. The
toggle rewrites `innerHTML`, so anything cached from the DOM must be rebuilt —
that's what `delete el.dataset.raw` in `applyLang()` is for.

**Scroll-linked text.** In acts 01 and 04 the numbers and the typed query are driven
from `ScrollTrigger.onUpdate` using the scroll progress, *not* from tween
`onUpdate` on a proxy object. This is not stylistic: `invalidateOnRefresh` fires on
every resize and clears recorded tween values, and a tween that's already complete
never fires `onUpdate` again — which silently froze the query as an empty string.
Anything that writes `textContent` from scroll position must be a pure function of
progress. There's a comment at both sites saying so.

**Pin lengths are pixels, not percentages.** `end: '+=340%'` resolves against the
*trigger's own height*, which the pin-spacer then grows, which grows the end, which
grows the spacer. That feedback loop produced a 247,000px page. Always
`end: () => '+=' + innerHeight * n`.

**Accessibility.** `prefers-reduced-motion: reduce` unwinds all of it — pins release,
the horizontal track becomes a column, cards unstack, and acts 01/04 render their
*end* state directly so the argument still reads. Test it before shipping changes to
either act.
