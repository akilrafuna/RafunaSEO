---
title: "Fotot në faqen tuaj: madhësia, formati dhe teksti alternativ"
seoTitle: "Fotot në faqe: madhësia, formati dhe teksti alt"
description: "Fotot e mëdha e ngadalësojnë faqen; fotot pa përshkrim nuk i kupton Google. Si t’i përgatitni fotot për faqen e biznesit, hap pas hapi."
faq:
  - q: "Çfarë formati të përdor?"
    a: "WebP ose AVIF janë më të lehta për të njëjtën cilësi. JPEG mbetet i përdorshëm. PNG vetëm për grafikë me transparencë, jo për fotografi."
  - q: "Çka shkruaj te teksti alternativ?"
    a: "Një përshkrim të shkurtër të asaj që shihet, sikur t’ia përshkruanit dikujt që nuk e sheh fotografinë. Pa mbushje me fjalë kyçe."
sources:
  - title: "Google Search Central, Image SEO best practices"
    url: "https://developers.google.com/search/docs/appearance/google-images"
  - title: "web.dev, Web Vitals"
    url: "https://web.dev/articles/vitals"
date: 2027-03-29
key: image-seo
topic: web
---

Fotot janë shpesh pjesa më e rëndë e faqes. Një foto direkt nga telefoni mund të ketë disa megabajt, ndërsa në faqe mjafton një version shumë më i vogël. Fotot e përgatitura mirë e bëjnë faqen më të shpejtë dhe më të kuptueshme për Google.

## Madhësia

- **Gjerësia**: rreth 1600 piksela për fotot që zënë gjithë ekranin, më pak për fotot e vogla.
- **Pesha**: shumica e fotove në faqe mund të jenë nën 200 KB pa humbur cilësi të dukshme.
- **Disa madhësi**: platformat moderne krijojnë automatikisht versione të ndryshme për telefon dhe kompjuter. Nëse jo, të paktën mos ngarkoni foto 5000 piksela për një kuti 400 piksela.

## Formati

| Formati | Kur |
|---|---|
| WebP ose AVIF | Fotot e zakonshme, më të lehtat |
| JPEG | Kur platforma nuk mbështet formatet e reja |
| PNG | Logo dhe grafikë me transparencë |
| SVG | Ikona dhe logo vektoriale |

## Teksti alternativ

Teksti alternativ (`alt`) e përshkruan foton për njerëzit që nuk e shohin (për shembull me lexues ekrani) dhe për Google. Google thotë se teksti alternativ ndihmon ta kuptojë foton bashkë me kontekstin e faqes.

- **Mirë**: «Dhoma e trajtimit në klinikën dentare, me karrigen dhe dritën e punës».
- **Keq**: «dentist prishtine dentist implant dentist më i mirë».
- **Bosh**: vetëm për fotot dekorative që nuk japin informacion.

## Emri i skedarit

`klinika-arta-dhoma-trajtimit.webp` është më i qartë se `IMG_20240612_093412.jpg`. Nuk është faktor i madh, por është i lehtë.

## Ngarkimi

- **Fotot poshtë ekranit të parë** mund të ngarkohen vetëm kur klienti afrohet (lazy loading).
- **Fotoja kryesore në krye** nuk duhet të vonohet, sepse është ajo që mat LCP-ja.
- **Vendosni gjerësinë dhe lartësinë** e fotove, që faqja të mos lëvizë gjatë ngarkimit. Shihni [Core Web Vitals](/blog/core-web-vitals-me-fjale-te-thjeshta/).

## Fotot e vërteta mundin fotot e bukura

Edhe në faqe, si në profilin në Google, fotot e vërteta të biznesit, stafit dhe punës ndërtojnë më shumë besim se fotot nga bazat e fotove.
