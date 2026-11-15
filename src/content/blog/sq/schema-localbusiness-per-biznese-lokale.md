---
title: "Schema LocalBusiness: të dhënat e strukturuara për biznese lokale"
seoTitle: "Schema LocalBusiness për biznese lokale"
description: "Çka janë të dhënat e strukturuara LocalBusiness, çka i tregojnë Google-it dhe AI-së, si duket një shembull i thjeshtë dhe si ta kontrolloni që është i saktë."
faq:
  - q: "A më çon schema më lart në Google?"
    a: "Schema nuk është garanci renditjeje. Ndihmon Google-in dhe sistemet e tjera ta kuptojnë saktë faqen dhe biznesin, dhe mund t’i bëjë disa informacione të përshtatshme për shfaqje të pasuruar."
  - q: "A duhet ta shkruaj vetë në kod?"
    a: "Shumë platforma e shtojca e gjenerojnë. Kontrolloni gjithmonë që të dhënat e gjeneruara janë të sakta dhe të njëjta me profilin në Google."
sources:
  - title: "Google Search Central, Local business (LocalBusiness) structured data"
    url: "https://developers.google.com/search/docs/appearance/structured-data/local-business"
date: 2027-01-15
key: localbusiness-schema
topic: local
---

Të dhënat e strukturuara janë një përshkrim i biznesit tuaj në një format që e lexojnë makinat. Njerëzit nuk i shohin; Google, Bing dhe asistentët me AI po. Për bizneset lokale, lloji më i rëndësishëm është **LocalBusiness** nga vokabulari schema.org.

## Çka i tregon

Me LocalBusiness i tregoni qartë motorëve të kërkimit:

- emrin e biznesit;
- adresën dhe koordinatat;
- telefonin dhe faqen;
- orarin;
- llojin e biznesit (për shembull `Dentist`, `Restaurant`, `AccountingService`);
- profilet tuaja zyrtare (`sameAs`): Instagram, Facebook.

Google e ka dokumentuar këtë lloj dhe vetitë që i përdor.

## Si duket

Zakonisht vendoset në kodin e faqes si JSON-LD:

```json
{
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Klinika Dentare Arta",
  "url": "https://klinikaarta.com/",
  "telephone": "+38344123456",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rr. Agim Ramadani 12",
    "addressLocality": "Prishtinë",
    "postalCode": "10000",
    "addressCountry": "XK"
  },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    "opens": "09:00",
    "closes": "18:00"
  }],
  "sameAs": ["https://www.instagram.com/klinikaarta/"]
}
```

(Shembull ilustrues.) Kodi i vendit për Kosovën në këto të dhëna është **XK**.

## Rregullat që kanë rëndësi

1. **Të njëjtat fakte si kudo tjetër.** Emri, adresa, telefoni dhe orari duhet të përputhen me profilin në Google dhe me tekstin e faqes. Shihni [pse ka rëndësi](/blog/emri-adresa-dhe-telefoni-njesoj-kudo/).
2. **Vetëm të dhëna të vërteta** që shihen edhe në faqe. Mos shtoni vlerësime apo nota që nuk ekzistojnë.
3. **Lloji më specifik i saktë**: `Dentist` në vend të `LocalBusiness` të përgjithshëm, kur ekziston.
4. **Pa adresë** nëse jeni biznes me zonë shërbimi dhe nuk pritni klientë; përdorni `areaServed`.

## Si ta kontrolloni

- **Rich Results Test** dhe **Schema Markup Validator** tregojnë nëse kodi lexohet pa gabime.
- **Google Search Console** njofton për probleme me të dhënat e strukturuara në faqet tuaja.

## Pse ka rëndësi për AI-në

Asistentët me AI që lexojnë faqen tuaj kanë më pak për të hamendësuar kur faktet janë të strukturuara dhe të qarta. Schema nuk e zëvendëson tekstin e mirë, por e plotëson. Kjo faqe ka schema në çdo faqe; mund ta shihni në kodin e burimit.
