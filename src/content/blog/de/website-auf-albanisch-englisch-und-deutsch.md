---
title: "Eine Website auf Albanisch, Englisch und Deutsch, ohne Google zu verwirren"
seoTitle: "Website auf Albanisch, Englisch und Deutsch"
description: "So bauen Sie eine Unternehmenswebsite in drei Sprachen, die Google und KI verstehen: eigene URLs pro Sprache, hreflang, echte Übersetzung und identische Fakten."
faq:
  - q: "Reicht ein Knopf, der die Seite automatisch übersetzt?"
    a: "Für Leser hilft das ein wenig, für Google meist nicht. Wechselt die Sprache per JavaScript auf derselben Adresse, sieht Google nur eine Seite. Jede Sprache braucht eine eigene Adresse."
  - q: "Welche Sprache sollte die Hauptsprache sein?"
    a: "Die Sprache Ihrer wichtigsten Kunden. Für die meisten Unternehmen im Kosovo ist das Albanisch, mit Englisch und Deutsch als weiteren Versionen."
sources:
  - title: "Google Search Central, Lokalisierte Versionen Ihrer Seiten"
    url: "https://developers.google.com/search/docs/specialty/international/localized-versions"
date: 2026-11-16
key: multilingual-site
topic: local
---

Viele Unternehmen im Kosovo haben Kunden, die Albanisch, Englisch und Deutsch sprechen: Einheimische, hier lebende Ausländer und die Diaspora. Eine dreisprachige Website ist sinnvoll. Falsch gebaut, sieht Google aber vielleicht nur eine Sprache oder zeigt Menschen die falsche Version.

## Regel 1: Jede Sprache hat ihre eigene URL

| Sprache | URL |
|---|---|
| Albanisch | ihreseite.com/sherbimet/ |
| Englisch | ihreseite.com/en/services/ |
| Deutsch | ihreseite.com/de/leistungen/ |

Auch die Wörter in der URL stehen in der Sprache der Seite.

## Regel 2: hreflang verbindet die Versionen

Mit `hreflang` sagen Sie Google, dass die drei Seiten Versionen desselben Inhalts sind:

```html
<link rel="alternate" hreflang="sq" href="https://ihreseite.com/sherbimet/" />
<link rel="alternate" hreflang="en" href="https://ihreseite.com/en/services/" />
<link rel="alternate" hreflang="de" href="https://ihreseite.com/de/leistungen/" />
<link rel="alternate" hreflang="x-default" href="https://ihreseite.com/sherbimet/" />
```

**Jede Version muss alle Versionen nennen, auch sich selbst**, und `x-default` bezeichnet die Version für alle anderen.

## Regel 3: echte Übersetzung statt Maschinentext

Maschinell übersetzter Text klingt oft fremd, besonders auf Deutsch. Kunden aus Deutschland und der Schweiz merken das sofort. Übersetzungen sollten von jemandem geschrieben oder geprüft werden, der die Sprache gut beherrscht. Beginnen Sie mit den Seiten, die Kunden aus dem Ausland bringen.

## Regel 4: dieselben Fakten in jeder Sprache

Name, Adresse, Telefon, Öffnungszeiten und Preise sind in allen Versionen identisch. Nur die Sprache ändert sich.

## Regel 5: die Sprache im Code angeben

Jede Seite deklariert ihre Sprache (`lang="sq"`, `lang="en"`, `lang="de"`); Albanisch hat den Code `sq`.

Diese Website ist genau so gebaut: Albanisch im Stammverzeichnis, Englisch unter `/en/`, Deutsch unter `/de/`, mit URLs in der jeweiligen Sprache und `hreflang` auf jeder Seite. Dieselbe Struktur nutzt [Rafuna Consulting](/de/referenzen/rafuna-consulting/).
