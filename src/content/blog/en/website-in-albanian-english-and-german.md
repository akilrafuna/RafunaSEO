---
title: "A website in Albanian, English and German without confusing Google"
seoTitle: "A website in Albanian, English and German"
description: "How to build a business website in three languages that Google and AI understand: separate URLs per language, hreflang, proper translation and identical facts."
faq:
  - q: "Is a button that translates the page automatically enough?"
    a: "For readers it helps a little, for Google usually not. When the language changes with JavaScript on the same URL, Google sees a single page. Each language needs its own address."
  - q: "Which language should be the main one?"
    a: "The language of your main customers. For most businesses in Kosovo that is Albanian, with English and German as additional versions."
sources:
  - title: "Google Search Central, Localized versions of your pages"
    url: "https://developers.google.com/search/docs/specialty/international/localized-versions"
date: 2026-11-16
key: multilingual-site
topic: local
---

Many businesses in Kosovo serve customers who speak Albanian, English and German: locals, foreigners living here and the diaspora. A three-language site makes a lot of sense. Built wrong, though, Google may see only one language or show people the wrong version.

## Rule 1: each language has its own URL

The most common mistake is a language switcher that changes the text **on the same address**. It works for the reader, but Google sees one version. A correct structure:

| Language | URL |
|---|---|
| Albanian | yoursite.com/sherbimet/ |
| English | yoursite.com/en/services/ |
| German | yoursite.com/de/leistungen/ |

Note that the words in the URL are in the page's language too.

## Rule 2: hreflang links the versions

With `hreflang` tags you tell Google these three pages are versions of the same content. Google explains this helps it show each user the right version:

```html
<link rel="alternate" hreflang="sq" href="https://yoursite.com/sherbimet/" />
<link rel="alternate" hreflang="en" href="https://yoursite.com/en/services/" />
<link rel="alternate" hreflang="de" href="https://yoursite.com/de/leistungen/" />
<link rel="alternate" hreflang="x-default" href="https://yoursite.com/sherbimet/" />
```

Two things are often forgotten: **every version must list all versions, including itself**, and `x-default` names the version for everyone else.

## Rule 3: real translation, not machine output

Machine-translated text often sounds foreign, especially in German. Customers from Germany and Switzerland notice immediately, and trust drops. Translation should be written or checked by a fluent speaker. You do not need to translate everything: start with the pages that bring customers from abroad.

## Rule 4: the same facts in every language

Name, address, phone, hours and prices must be identical in all versions. Only the language changes, not the facts. AI systems compare sources, so this matters for them too.

## Rule 5: declare the language in the code

Each page should declare its language (`lang="sq"`, `lang="en"`, `lang="de"`). For Albanian, the code is `sq`.

This site is built exactly this way: Albanian at the root, English under `/en/` and German under `/de/`, with native-language URLs and `hreflang` on every page. You can check it in the page source. The same structure is used on [Rafuna Consulting](/en/work/rafuna-consulting/).
