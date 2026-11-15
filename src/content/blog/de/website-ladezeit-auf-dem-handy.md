---
title: "Website-Ladezeit auf dem Handy: warum Sie Kunden verlieren und wie Sie messen"
seoTitle: "Website-Ladezeit auf dem Handy messen"
description: "Die meisten Kunden öffnen Ihre Website auf dem Handy. So messen Sie die Ladezeit kostenlos und finden die typischen Bremsen."
faq:
  - q: "Welche Zahl ist am wichtigsten?"
    a: "Für den Kunden, wie schnell der Hauptinhalt erscheint. Das misst LCP (Largest Contentful Paint), und Google empfiehlt höchstens 2,5 Sekunden."
  - q: "Beeinflusst die Geschwindigkeit das Ranking?"
    a: "Google nutzt die Core Web Vitals als Teil der Signale zur Nutzererfahrung, hilfreiche Inhalte wiegen aber schwerer. Der stärkste Grund für Tempo ist, dass Kunden langsame Seiten verlassen."
sources:
  - title: "web.dev, Web Vitals"
    url: "https://web.dev/articles/vitals"
  - title: "Google, PageSpeed Insights"
    url: "https://pagespeed.web.dev/"
date: 2026-11-16
key: mobile-speed
topic: web
---

Ihre Kunden öffnen Ihre Website meist auf dem Handy, oft direkt aus Instagram oder WhatsApp, mit mobilen Daten. Lädt sie langsam, gehen viele zurück und öffnen die Seite der Konkurrenz. Probieren Sie es selbst unterwegs aus.

## Kostenlos messen

1. [PageSpeed Insights](https://pagespeed.web.dev/) öffnen.
2. Adresse der Website eingeben und **Mobil** wählen.
3. Echte Nutzerdaten (falls vorhanden) und den Labortest ansehen.

Messen Sie Startseite, Leistungsseiten und Kontaktseite.

## Was die Zahlen bedeuten

| Messwert | Was er misst | Ziel |
|---|---|---|
| LCP | Wie schnell der Hauptinhalt erscheint | Höchstens 2,5 Sekunden |
| INP | Wie schnell die Seite auf Tippen reagiert | 200 Millisekunden oder weniger |
| CLS | Wie stark sich Inhalte beim Laden verschieben | 0,1 oder weniger |

Sind alle drei grün, ist die Seite in gutem Zustand. Liegt LCP auf dem Handy über vier Sekunden, gibt es Arbeit.

## Typische Bremsen

- **Riesige Fotos** direkt vom Handy oder von der Kamera; oft reichen 150 KB.
- **Hintergrundvideo** ganz oben.
- **Zu viele Plugins**, vor allem für Effekte, Slider und Statistiken.
- **Schriften aus vielen Quellen.**
- **Fremde Skripte**: Chat-Widgets, Werbepixel, Einbettungen.
- **Billiges Hosting** mit langsamem Server.

## Was Sie heute tun können

1. **Fotos verkleinern**: als WebP oder JPEG, etwa 1600 px breit für große Bilder.
2. **Entfernen, was Sie nicht nutzen.**
3. **Keine Ladeanimation zum Start**: Inhalt sofort zeigen.
4. **Nach jeder Änderung erneut testen.**

Diese Website haben wir selbst gebaut; geben Sie ihre Adresse gern in PageSpeed Insights ein und sehen Sie sich das mobile Ergebnis an. Nicht, um zu prahlen, sondern als einfachster Beweis, dass eine schnelle Seite auch gut aussehen kann.
