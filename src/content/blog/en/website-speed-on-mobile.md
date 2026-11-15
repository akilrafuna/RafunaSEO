---
title: "Website speed on mobile: why you lose customers and how to measure it"
seoTitle: "Website speed on mobile: how to measure it"
description: "Most customers open your site on a phone, often on mobile data. How to measure page speed for free and what usually slows a site down."
faq:
  - q: "Which number matters most?"
    a: "For the customer, how quickly the main content appears. That is measured by LCP (Largest Contentful Paint), and Google recommends it happens within 2.5 seconds."
  - q: "Does speed affect rankings?"
    a: "Google uses Core Web Vitals as part of its page experience signals, but helpful content carries more weight. The strongest reason for speed is that customers leave slow pages."
sources:
  - title: "web.dev, Web Vitals"
    url: "https://web.dev/articles/vitals"
  - title: "Google, PageSpeed Insights"
    url: "https://pagespeed.web.dev/"
date: 2026-11-16
key: mobile-speed
topic: web
---

Your customers mostly open your site on a phone, often inside Instagram or WhatsApp, on mobile data. If it loads slowly, many go back and open a competitor's site instead. You do not need statistics to know this: try it yourself from your phone on the street.

## Measure it for free

1. Open [PageSpeed Insights](https://pagespeed.web.dev/).
2. Enter your site's address and choose **Mobile**.
3. Look at both the real-user data (if available) and the lab test.

Measure your home page, your service pages and your contact page.

## What the numbers mean

Google's three main measurements are the **Core Web Vitals**:

| Metric | What it measures | Target |
|---|---|---|
| LCP | How fast the main content appears | Within 2.5 seconds |
| INP | How fast the page responds to a tap | 200 milliseconds or less |
| CLS | How much content shifts while loading | 0.1 or less |

If all three are green, the page is in good shape. If LCP is above four seconds on mobile, there is work to do.

## What usually slows a site down

- **Huge photos**, straight from a phone or camera. Often 150 KB is enough.
- **Background video** at the top of the page.
- **Too many plugins**, especially effects, sliders and statistics in WordPress.
- **Fonts from many sources**, each one an extra request.
- **Third-party scripts**: chat widgets, ad pixels, embeds.
- **Cheap hosting** with a slow server.

## What you can do today

1. **Shrink your photos**: export as WebP or JPEG at around 1600 px wide for large images, less for small ones.
2. **Remove what you do not use**: plugins, scripts and widgets that bring no customers.
3. **Do not start with a loading animation**: show the content immediately.
4. **Test again** after every change.

We built this site ourselves and invite you to measure it: enter its address in PageSpeed Insights and look at the mobile result. Not to boast, but because it is the simplest proof that a fast site can also look good.
