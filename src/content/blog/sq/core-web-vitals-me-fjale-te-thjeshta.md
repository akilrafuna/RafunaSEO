---
title: "Core Web Vitals me fjalë të thjeshta: LCP, INP dhe CLS"
description: "Tre matjet e Google për përvojën në faqe, të shpjeguara pa zhargon: çka mat secila, cilat janë kufijtë e mirë dhe çka i prish zakonisht në faqet e bizneseve."
faq:
  - q: "Ku i shoh këto numra për faqen time?"
    a: "Në PageSpeed Insights për çdo faqe, dhe në Google Search Console te seksioni i përvojës, nëse faqja ka mjaft vizitorë."
  - q: "Çka nëse faqja ime ka pak vizitorë dhe nuk ka të dhëna reale?"
    a: "Atëherë përdorni testin laboratorik në PageSpeed Insights. Nuk është i njëjtë me të dhënat reale, por tregon problemet kryesore."
sources:
  - title: "web.dev, Web Vitals"
    url: "https://web.dev/articles/vitals"
  - title: "Google, PageSpeed Insights"
    url: "https://pagespeed.web.dev/"
date: 2027-01-04
key: core-web-vitals
topic: web
---

Google mat përvojën në faqe me tre numra që i quan **Core Web Vitals**. Emrat tingëllojnë teknikë, por secili mat diçka që klienti e ndjen në telefon.

## LCP: sa shpejt shihni përmbajtjen

**Largest Contentful Paint** mat sa shpejt shfaqet elementi kryesor i faqes: zakonisht titulli i madh ose fotoja kryesore.

- **Mirë**: brenda 2,5 sekondave.
- **Çka e prish**: foto e madhe në krye, video në sfond, fonte që ngarkohen vonë, server i ngadaltë.
- **Si ndihet**: klienti sheh ekran bosh ose gjysmë të bardhë dhe mendon se faqja nuk punon.

## INP: sa shpejt reagon kur e prekni

**Interaction to Next Paint** mat sa shpejt reagon faqja kur klienti prek një buton, hap menynë ose shkruan në formular.

- **Mirë**: 200 milisekonda ose më pak.
- **Çka e prish**: skripte të rënda, shumë shtojca, widget-e chat që ngarkojnë shumë kod.
- **Si ndihet**: klienti prek «Telefononi» dhe nuk ndodh asgjë për një çast, kështu që prek përsëri.

## CLS: sa lëviz faqja ndërsa hapet

**Cumulative Layout Shift** mat sa lëvizin elementet ndërsa faqja ngarkohet.

- **Mirë**: 0,1 ose më pak.
- **Çka e prish**: foto pa përmasa të caktuara, reklama ose banera që shfaqen vonë, fonte që ndryshojnë madhësinë e tekstit.
- **Si ndihet**: klienti do të prekë një lidhje dhe faqja lëviz, kështu që prek diçka tjetër.

## Si t’i lexoni në PageSpeed Insights

PageSpeed Insights tregon dy lloje të dhënash:

1. **Të dhënat e përdoruesve realë**, nëse faqja ka mjaft vizitorë. Këto janë më të rëndësishmet.
2. **Testi laboratorik**, i simuluar në një telefon mesatar me internet të ngadaltë. I dobishëm për të gjetur shkaqet.

Google rekomandon që kufijtë e mirë të arrihen për shumicën e vizitave, duke i matur në përqindjen e 75-të të ngarkimeve.

## Çka të rregulloni së pari

| Problemi | Rregullimi i parë |
|---|---|
| LCP i lartë | Zvogëloni fotot kryesore, hiqni videon në krye |
| INP i lartë | Hiqni shtojcat dhe skriptet e panevojshme |
| CLS i lartë | Vendosni gjerësinë dhe lartësinë e fotove, mos shfaqni banera vonë |

Për hapat praktikë, shihni [shpejtësinë e faqes në telefon](/blog/shpejtesia-e-faqes-ne-telefon/).
