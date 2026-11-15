---
title: "Pse faqja juaj nuk shfaqet në Google: 9 shkaqe të zakonshme"
description: "Nëse faqja juaj nuk del në Google as kur e kërkoni me emër, zakonisht shkaku është një nga këto nëntë. Si ta kontrolloni secilin, falas."
faq:
  - q: "Si ta di nëse Google e njeh faqen time?"
    a: "Shkruani në Google site:faqjajuaj.com. Nëse nuk del asnjë rezultat, Google nuk ka indeksuar asnjë faqe. Për kontroll më të saktë përdorni Google Search Console."
  - q: "Sa kohë duhet që një faqe e re të dalë në Google?"
    a: "Nga disa ditë deri në disa javë. Dërgimi i sitemap-it në Search Console dhe lidhjet nga faqe të tjera e shpejtojnë zbulimin."
sources:
  - title: "Google Search Central, SEO Starter Guide"
    url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
  - title: "Google Search Central, Build and submit a sitemap"
    url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"
  - title: "Google Search Central, Robots.txt introduction and guide"
    url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro"
date: 2026-11-16
key: not-on-google
topic: web
---

Keni faqe interneti, por kur e kërkoni në Google, nuk del. Para se të paniksoheni ose të paguani dikë, kontrolloni këto nëntë shkaqe. Shumica rregullohen shpejt.

## Kontrolli i parë: site:

Shkruani në Google: `site:faqjajuaj.com` (me domenin tuaj). Rezultatet tregojnë cilat faqe i njeh Google.

- **Asnjë rezultat:** Google nuk e ka indeksuar faqen fare. Shikoni shkaqet 1 deri 5.
- **Disa faqe dalin, të tjerat jo:** shikoni shkaqet 5 deri 9.
- **Faqja del me `site:` por jo kur kërkoni shërbimin:** faqja është e indeksuar, por nuk renditet. Kjo është punë SEO-je, jo problem teknik.

## Nëntë shkaqet

**1. Faqja është shumë e re.** Google ka nevojë për kohë ta zbulojë. Dërgoni sitemap-in në Google Search Console.

**2. Askush nuk lidhet me të.** Pa lidhje nga faqe të tjera, Google e gjen më vështirë. Shtoni linkun e faqes në profilin në Google, në Instagram dhe në Facebook.

**3. Faqja thotë «mos më indekso».** Shumë faqe të ndërtuara në WordPress kanë një opsion «Discourage search engines» që mbetet i ndezur pas ndërtimit. Ose kodi ka `noindex`.

**4. robots.txt e bllokon.** Një rresht `Disallow: /` i ndalon të gjithë robotët. Hapni `faqjajuaj.com/robots.txt` dhe shikoni.

**5. Faqja kërkon fjalëkalim ose është në mirëmbajtje.** Google nuk mund të hyjë.

**6. Faqet janë kopje të njëra-tjetrës.** Faqe me të njëjtin tekst ose me tekst shumë të shkurtër shpesh nuk indeksohen të gjitha.

**7. Përmbajtja ngarkohet vetëm me JavaScript.** Disa faqe shfaqin tekstin vetëm pas skripteve të rënda. Google zakonisht i lexon, por jo gjithmonë mirë dhe jo gjithmonë shpejt.

**8. Adresa kanonike tregon gjetiu.** Një etiketë `canonical` e gabuar i thotë Google-it që faqja e vërtetë është diku tjetër.

**9. Domeni ka ndryshuar pa ridrejtime.** Nëse faqja u zhvendos nga një domen në tjetrin pa ridrejtime, Google e humb historikun.

## Mjeti që i tregon të gjitha: Google Search Console

[Google Search Console](https://search.google.com/search-console/about) është falas. Pasi ta verifikoni domenin, aty shihni cilat faqe janë të indeksuara, cilat jo dhe pse. Me mjetin «Inspektimi i URL-së» mund t’i kërkoni Google-it ta lexojë përsëri një faqe pasi ta keni rregulluar.

## Kur problemi nuk është teknik

Nëse faqja është e indeksuar por nuk del kur kërkoni «[shërbimi] [qyteti]», shkaku zakonisht është se faqja nuk e përmend qartë shërbimin dhe qytetin, ose se konkurrentët kanë faqe më të mira dhe më shumë përmendje. Këtu fillon puna e SEO-së lokale, siç e shpjegojmë te [çka është SEO lokal](/blog/cka-eshte-seo-lokal/).
