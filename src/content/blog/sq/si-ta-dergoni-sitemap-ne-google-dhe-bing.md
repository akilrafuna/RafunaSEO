---
title: "Si ta dërgoni sitemap-in në Google dhe Bing"
seoTitle: "Si ta dërgoni sitemap-in në Google dhe Bing"
description: "Çka është sitemap-i, ku e gjeni për faqen tuaj, si ta dërgoni në Google Search Console dhe Bing Webmaster Tools dhe çka të kontrolloni pas dërgimit."
faq:
  - q: "A garanton sitemap-i që faqet të indeksohen?"
    a: "Jo. Sitemap-i e ndihmon Google-in t’i zbulojë faqet, por vendimi për indeksim varet nga cilësia dhe nga sinjale të tjera."
  - q: "Sa shpesh duhet ta dërgoj?"
    a: "Një herë mjafton. Nëse sitemap-i përditësohet automatikisht, Google e rilexon vetë. Ridërgojeni vetëm kur ndryshon adresa e tij."
sources:
  - title: "Google Search Central, Build and submit a sitemap"
    url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"
  - title: "Microsoft, Bing Webmaster Tools"
    url: "https://www.bing.com/webmasters/about"
  - title: "IndexNow"
    url: "https://www.indexnow.org/"
date: 2027-02-26
key: sitemap-submit
topic: web
---

Sitemap-i është një listë e faqeve të faqes suaj, në një format që e lexojnë motorët e kërkimit. Nuk është magji, por i ndihmon ata t’i gjejnë të gjitha faqet, sidomos kur faqja është e re ose ka shumë faqe.

## Ku e gjeni sitemap-in

Shumica e platformave e krijojnë automatikisht:

- **WordPress**: zakonisht në `faqjajuaj.com/wp-sitemap.xml`, ose te shtojca SEO që përdorni.
- **Wix dhe Squarespace**: zakonisht në `faqjajuaj.com/sitemap.xml`.
- **Faqe me kod**: ku e ka vendosur ndërtuesi, shpesh `faqjajuaj.com/sitemap.xml`.

Hapni adresën në shfletues: duhet të shihni një listë me adresa faqesh.

Adresa e sitemap-it shpesh shkruhet edhe në fund të `faqjajuaj.com/robots.txt`.

## Dërgimi në Google

1. Hapni [Google Search Console](/blog/google-search-console-per-biznese/) për faqen tuaj.
2. Te menyja, zgjidhni **Sitemaps**.
3. Shkruani adresën e sitemap-it dhe dërgojeni.
4. Pas disa ditësh, kontrolloni statusin dhe numrin e faqeve të zbuluara.

## Dërgimi në Bing

1. Hapni Bing Webmaster Tools dhe shtoni faqen (mund ta importoni nga Google Search Console).
2. Te **Sitemaps**, dërgoni të njëjtën adresë.

Bing mbështet edhe **IndexNow**, një mënyrë që faqja t’i njoftojë motorët menjëherë kur një faqe ndryshon. Disa platforma e ofrojnë me shtojcë.

## Çka të kontrolloni pas dërgimit

- **Statusi**: «Sukses» ose gabimet.
- **Numri i faqeve**: a përputhet afërsisht me numrin e faqeve që keni?
- **Faqet e papërfshira**: në seksionin e indeksimit shihni cilat faqe nuk janë indeksuar dhe pse.

## Gabimet e zakonshme

- Sitemap që përmban faqe të fshira ose të ridrejtuara.
- Sitemap që përmban faqe me «noindex».
- Disa sitemap të vjetër nga platforma të ndryshme, të dërguara të gjitha.

Kjo faqe ka [sitemap-in](/sitemap.xml) e vet, me versionet në tri gjuhë për çdo faqe.
