---
title: "KI-Crawler und robots.txt: GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot"
seoTitle: "KI-Crawler und robots.txt: GPTBot, ClaudeBot und mehr"
description: "Welche KI-Crawler Ihre Website lesen, wofür sie dienen und wie Sie sie in der robots.txt zulassen, um in ChatGPT und Perplexity zu erscheinen."
faq:
  - q: "Verschwinde ich aus ChatGPT, wenn ich GPTBot sperre?"
    a: "Nicht unbedingt. OpenAI erklärt, dass GPTBot (Training) und OAI-SearchBot (Suche) getrennte Einstellungen sind. Für die ChatGPT-Suche zählt, dass OAI-SearchBot zugelassen ist."
  - q: "Beeinflusst Google-Extended mein Google-Ranking?"
    a: "Nein. Laut Google hat Google-Extended keine Auswirkung auf die Google-Suche. Es steuert die Nutzung von Inhalten für Gemini-Modelle."
sources:
  - title: "OpenAI, Overview of OpenAI crawlers"
    url: "https://developers.openai.com/api/docs/bots"
  - title: "Anthropic, Does Anthropic crawl data from the web, and how can site owners block the crawler?"
    url: "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler"
  - title: "Perplexity, Perplexity crawlers"
    url: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers"
  - title: "Google, Google's common crawlers"
    url: "https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers"
  - title: "Google Search Central, Einführung in robots.txt"
    url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro"
date: 2026-11-16
key: ai-crawlers
topic: ai
---

Ihre Website wird nicht nur von Google gelesen. KI-Unternehmen haben eigene Crawler, meist mehrere mit unterschiedlichem Zweck. Wer in KI-Antworten genannt werden will, sollte sie kennen und nicht versehentlich sperren.

## Was robots.txt ist

Eine kleine Datei unter `ihreseite.com/robots.txt`, die Crawlern sagt, welche Bereiche sie lesen dürfen. Viele Websites haben eine, ohne es zu wissen.

## Die wichtigsten Crawler

| Unternehmen | Crawler | Zweck |
|---|---|---|
| OpenAI | OAI-SearchBot | Websites in den Suchergebnissen von ChatGPT zeigen |
| OpenAI | GPTBot | Training von Modellen |
| OpenAI | ChatGPT-User | Wenn ein Nutzer ChatGPT eine Seite öffnen lässt |
| Anthropic | Claude-SearchBot | Qualität der Suchergebnisse in Claude |
| Anthropic | ClaudeBot | Training von Modellen |
| Anthropic | Claude-User | Wenn ein Claude-Nutzer die Seite abruft |
| Perplexity | PerplexityBot | Websites in Perplexity-Ergebnissen zeigen und verlinken |
| Perplexity | Perplexity-User | Wenn ein Perplexity-Nutzer die Seite abruft |
| Google | Google-Extended | Steuerung für Gemini-Modelle; ohne Wirkung auf die Google-Suche |

Die Quellen sind die offiziellen Seiten der Unternehmen, unten aufgeführt.

## Unsere Empfehlung für lokale Unternehmen

Wer gefunden werden will, sollte **mindestens die Such- und Nutzer-Crawler** zulassen: OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot und Perplexity-User. Die Trainings-Crawler (GPTBot, ClaudeBot, Google-Extended) sind Ihre Entscheidung. Auf unserer eigenen Website lassen wir alle zu, weil wir gelesen und zitiert werden wollen.

## Eine offene robots.txt

```
User-agent: *
Allow: /

Sitemap: https://ihreseite.com/sitemap.xml
```

Um nur das Training von OpenAI zu sperren, ergänzen Sie:

```
User-agent: GPTBot
Disallow: /
```

## Ihre prüfen

1. `ihreseite.com/robots.txt` im Browser öffnen.
2. Nach `Disallow: /` suchen. Unter `User-agent: *` sperrt es alle.
3. Nach den Crawler-Namen oben suchen und prüfen, ob eine Sperre gewollt ist.

Manche Hosting- und Sicherheitsdienste sperren KI-Crawler auf Serverebene, auch bei offener robots.txt. Weiter geht es mit [in ChatGPT-Antworten genannt werden](/de/blog/von-chatgpt-empfohlen-werden/).
