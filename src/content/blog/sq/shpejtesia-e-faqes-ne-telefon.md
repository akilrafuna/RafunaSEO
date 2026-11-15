---
title: "Shpejtësia e faqes në telefon: pse humbni klientë dhe si ta matni"
seoTitle: "Shpejtësia e faqes në telefon: si ta matni"
description: "Klientët ju hapin nga telefoni, shpesh me internet mobil. Si ta matni shpejtësinë e faqes falas dhe çka e ngadalëson zakonisht."
faq:
  - q: "Cili është numri më i rëndësishëm?"
    a: "Për klientin, sa shpejt shfaqet përmbajtja kryesore. Kjo matet me LCP (Largest Contentful Paint), dhe Google rekomandon që të ndodhë brenda 2,5 sekondave."
  - q: "A ndikon shpejtësia në renditje?"
    a: "Google i përdor Core Web Vitals si pjesë të sinjaleve për përvojën në faqe, por përmbajtja e dobishme ka më shumë peshë. Arsyeja më e fortë për shpejtësi është se klientët largohen nga faqet e ngadalta."
sources:
  - title: "web.dev, Web Vitals"
    url: "https://web.dev/articles/vitals"
  - title: "Google, PageSpeed Insights"
    url: "https://pagespeed.web.dev/"
date: 2026-11-16
key: mobile-speed
topic: web
---

Klientët tuaj ju hapin kryesisht nga telefoni, shpesh nga brenda Instagramit ose WhatsApp-it, me internet mobil. Nëse faqja hapet ngadalë, shumë prej tyre kthehen pas dhe hapin faqen e konkurrentit. Nuk ka nevojë për statistika për ta ditur këtë: provojeni vetë nga telefoni në rrugë.

## Si ta matni falas

1. Hapni [PageSpeed Insights](https://pagespeed.web.dev/).
2. Shkruani adresën e faqes suaj dhe zgjidhni **Celular**.
3. Shikoni dy pjesë: të dhënat e përdoruesve realë (nëse ka) dhe testin laboratorik.

Faqja kryesore, faqet e shërbimeve dhe faqja e kontaktit janë ato që duhet t’i matni.

## Çka do të thonë numrat

Google ka tre matje kryesore, të quajtura **Core Web Vitals**:

| Matja | Çka mat | Qëllimi |
|---|---|---|
| LCP | Sa shpejt shfaqet përmbajtja kryesore | Brenda 2,5 sekondave |
| INP | Sa shpejt reagon faqja kur e prekni | 200 milisekonda ose më pak |
| CLS | Sa lëviz përmbajtja ndërsa hapet | 0,1 ose më pak |

Nëse të trija janë në të gjelbër, faqja është në gjendje të mirë. Nëse LCP është mbi 4 sekonda në celular, ka punë për të bërë.

## Çka e ngadalëson zakonisht

- **Fotot e mëdha.** Foto 5 MB direkt nga telefoni ose kamera. Shpesh mjafton 150 KB.
- **Videoja në sfond** në krye të faqes.
- **Shumë shtojca** në WordPress, sidomos ato për efekte, slider dhe statistika.
- **Fontet nga shumë burime**, çdonjëri një kërkesë shtesë.
- **Skriptet e huaja**: chat, piksela reklamash, widget-e. Secili i shton kohë.
- **Hostimi i lirë**, ku serveri përgjigjet ngadalë.

## Çka mund të bëni sot

1. **Zvogëloni fotot.** Eksportojini në WebP ose JPEG, me gjerësi rreth 1600 px për fotot e mëdha dhe më pak për të voglat.
2. **Hiqni çka nuk përdorni.** Shtojca, skripte dhe widget-e që nuk sjellin klientë.
3. **Mos e filloni faqen me animacion të ngarkimit.** Klienti duhet ta shohë përmbajtjen menjëherë.
4. **Testoni përsëri** pas çdo ndryshimi.

## Shembull

Këtë faqe e kemi ndërtuar vetë dhe ju ftojmë ta matni: shkruajeni adresën e saj në PageSpeed Insights dhe shikoni rezultatin në celular. Nuk e themi për t’u lavdëruar, por sepse është prova më e thjeshtë që një faqe e shpejtë mund të duket edhe bukur.
