---
title: "AI crawlers and robots.txt: GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot"
seoTitle: "AI crawlers and robots.txt: GPTBot, ClaudeBot and more"
description: "Which AI crawlers read your website, what each does, and how to allow them in robots.txt so you can appear in ChatGPT, Claude and Perplexity."
faq:
  - q: "If I block GPTBot, do I disappear from ChatGPT?"
    a: "Not necessarily. OpenAI explains that GPTBot (training) and OAI-SearchBot (search) are separate settings. To appear in ChatGPT search, what matters is that OAI-SearchBot is allowed."
  - q: "Does Google-Extended affect my Google ranking?"
    a: "No. Google explains that Google-Extended has no effect on Google Search. It controls the use of content for Gemini models."
sources:
  - title: "OpenAI, Overview of OpenAI crawlers"
    url: "https://developers.openai.com/api/docs/bots"
  - title: "Anthropic, Does Anthropic crawl data from the web, and how can site owners block the crawler?"
    url: "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler"
  - title: "Perplexity, Perplexity crawlers"
    url: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers"
  - title: "Google, Google's common crawlers"
    url: "https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers"
  - title: "Google Search Central, Robots.txt introduction and guide"
    url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro"
date: 2026-11-16
key: ai-crawlers
topic: ai
---

Your website is not read only by Google. AI companies have their own crawlers, and most have several with different purposes. For a local business that wants to be mentioned in AI answers, it matters to know them and not block them by accident.

## What robots.txt is

A small file at `yoursite.com/robots.txt` that tells crawlers which parts of the site they may read. Many sites have one without knowing it, created by WordPress, the host, or copied from the internet.

## The main crawlers and what each does

| Company | Crawler | Purpose |
|---|---|---|
| OpenAI | OAI-SearchBot | Showing sites in ChatGPT search results |
| OpenAI | GPTBot | Training models |
| OpenAI | ChatGPT-User | When a user asks ChatGPT to open a page |
| Anthropic | Claude-SearchBot | Search result quality in Claude |
| Anthropic | ClaudeBot | Training models |
| Anthropic | Claude-User | When a Claude user requests the page |
| Perplexity | PerplexityBot | Showing and linking sites in Perplexity results |
| Perplexity | Perplexity-User | When a Perplexity user requests the page |
| Google | Google-Extended | Control for Gemini models; no effect on Google Search |

Sources are each company's official pages, listed below.

## What we recommend for a local business

If you want to be found, it usually makes sense to allow **at least the search and user crawlers**: OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot and Perplexity-User. Without them, assistants cannot read your site when someone asks about you.

The training crawlers (GPTBot, ClaudeBot, Google-Extended) are your decision. Some businesses block them because they do not want their text used for training; others allow them so models learn about the business. On our own site we allow all of them, because our goal is to be read and cited.

## An open robots.txt

```
User-agent: *
Allow: /

Sitemap: https://yoursite.com/sitemap.xml
```

To block only OpenAI's training crawler, for example, add:

```
User-agent: GPTBot
Disallow: /
```

## Check yours

1. Open `yoursite.com/robots.txt` in a browser.
2. Look for `Disallow: /`. Under `User-agent: *` it blocks everyone.
3. Look for the crawler names above and decide whether any block is intentional.

Some hosting and security services block AI crawlers at server level, even with an open robots.txt. If assistants still cannot read your site, ask your host. Next step: [getting mentioned in ChatGPT](/en/blog/how-to-get-your-business-recommended-by-chatgpt/).
