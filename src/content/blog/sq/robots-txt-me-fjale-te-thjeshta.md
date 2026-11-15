---
title: "robots.txt me fjalë të thjeshta: çka është dhe si ta kontrolloni"
seoTitle: "robots.txt me fjalë të thjeshta"
description: "Çka bën skedari robots.txt, si ta lexoni tuajin, gabimet që e fshehin faqen nga Google dhe çka nuk mund ta bëjë robots.txt."
faq:
  - q: "A e fsheh robots.txt faqen nga Google plotësisht?"
    a: "Jo gjithmonë. robots.txt e ndalon leximin, por një faqe e bllokuar mund të shfaqet prapë në rezultate nëse ka lidhje drejt saj. Për ta mbajtur jashtë rezultateve përdoret etiketa noindex, në një faqe që Google mund ta lexojë."
  - q: "A më duhet robots.txt fare?"
    a: "Nuk është i detyrueshëm. Pa të, robotët supozojnë se mund ta lexojnë gjithë faqen. Është i dobishëm për të treguar adresën e sitemap-it dhe për të kufizuar pjesë që nuk duhen lexuar."
sources:
  - title: "Google Search Central, Robots.txt introduction and guide"
    url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro"
date: 2027-03-15
key: robots-txt
topic: web
---

`robots.txt` është një skedar i vogël teksti në adresën `faqjajuaj.com/robots.txt`. U thotë robotëve të motorëve të kërkimit dhe të AI-së cilat pjesë të faqes mund t’i lexojnë. Shumë pronarë nuk e dinë që e kanë, derisa një rresht i gabuar ua fsheh faqen nga Google.

## Si lexohet

Skedari ka grupe rregullash. Çdo grup fillon me robotin për të cilin vlen:

```
User-agent: *
Disallow: /admin/
Allow: /

Sitemap: https://faqjajuaj.com/sitemap.xml
```

- `User-agent: *` do të thotë «të gjithë robotët».
- `Disallow: /admin/` u thotë të mos e lexojnë dosjen `/admin/`.
- `Allow: /` lejon pjesën tjetër.
- `Sitemap:` tregon ku është lista e faqeve.

## Gabimi më i rrezikshëm

```
User-agent: *
Disallow: /
```

Kjo i ndalon **të gjithë robotët të lexojnë të gjithë faqen**. Ndodh shpesh kur faqja ndërtohet në një version testues dhe rregulli harrohet kur faqja del live. Nëse faqja juaj nuk del në Google, kontrolloni këtë së pari, siç e shpjegojmë te [pse faqja nuk shfaqet në Google](/blog/pse-faqja-nuk-shfaqet-ne-google/).

## Çka nuk bën robots.txt

- **Nuk është mbrojtje.** Çdokush mund ta lexojë, dhe robotët keqdashës nuk e respektojnë.
- **Nuk heq faqe nga Google** me siguri. Për këtë përdoret `noindex`.
- **Nuk i fsheh të dhënat private.** Faqet private mbrohen me fjalëkalim, jo me robots.txt.

## Robotët e AI-së

Në robots.txt mund të vendosni rregulla të veçanta për robotët e AI-së, si GPTBot, OAI-SearchBot, ClaudeBot ose PerplexityBot. Kujdes: bllokimi i robotëve të kërkimit të AI-së mund t’ju largojë nga përgjigjet e tyre. Shpjegimi i plotë është te [robotët e AI-së dhe robots.txt](/blog/crawlers-e-ai-se-dhe-robots-txt/).

## Si ta kontrolloni tuajin

1. Hapni `faqjajuaj.com/robots.txt` në shfletues.
2. Kërkoni `Disallow: /` nën `User-agent: *`.
3. Kontrolloni që adresa e sitemap-it është e saktë.
4. Në Google Search Console mund të shihni nëse Google ka probleme me leximin e tij.

Kjo faqe ka [robots.txt](/robots.txt) të hapur për të gjithë robotët; mund ta hapni si shembull.
