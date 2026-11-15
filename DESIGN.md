---
name: Rafuna SEO
description: Local SEO for Kosovo businesses; the page is one search result list and your business climbs it.
colors:
  paper: "#eef2ef"
  paper-hi: "#f7f9f7"
  paper-2: "#e3e9e5"
  rule: "#c3cfca"
  ink: "#0a2e40"
  ink-deep: "#061d29"
  ink-raised: "#0f3a50"
  muted: "#4a6573"
  muted-ink: "#a9bec7"
  teal: "#1596bb"
  teal-ink: "#0b6380"
  teal-glow: "#3fb4d8"
  orange: "#f07022"
  orange-ink: "#a64a0e"
  orange-soft: "#f58a4b"
  apricot: "#fce3d2"
  error: "#b3261e"
typography:
  display:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(2.65rem, 1.55rem + 5vw, 5.75rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.038em"
  headline:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(2.1rem, 1.35rem + 3.2vw, 4rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.034em"
  title:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(1.6rem, 1.2rem + 1.6vw, 2.4rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  lede:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(1.125rem, 1.02rem + 0.45vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "\"kern\", \"liga\""
  label:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0.01em"
rounded:
  sm: "4px"
  pill: "999px"
spacing:
  gutter-mobile: "16px"
  gutter-tablet: "32px"
  gutter-desktop: "56px"
  section: "clamp(88px, 12vw, 168px)"
  container: "1360px"
  measure: "68ch"
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 20px"
    height: "52px"
  button-hover:
    backgroundColor: "{colors.paper-hi}"
  button-go:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink-deep}"
    rounded: "{rounded.sm}"
    padding: "0 20px"
    height: "52px"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "0 20px"
    height: "52px"
  button-ink-hover:
    backgroundColor: "{colors.ink-raised}"
  card:
    backgroundColor: "{colors.paper-hi}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "22px"
  card-featured:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "36px 22px 22px"
  search-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "46px"
  chip-topic:
    backgroundColor: "{colors.paper-hi}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "40px"
  result-row-you:
    backgroundColor: "{colors.apricot}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "44px"
---

# Design System: Rafuna SEO

## Overview

**Creative North Star: "The Climbing Result"**

The whole site is a search result list seen up close: a pale paper ground, petrol ink type, teal for anything that belongs to the search interface, and signal orange for exactly two meanings, "you" (the business that climbs) and "act now". The signature is a pinned results card on the home page where "Biznesi juaj" moves from #7 to #1 as the reader scrolls, customer dots stream into the top rows, and the #1 row then grows (clip-path) into a full-bleed ink field carrying a word-by-word statement. Everything else is calm: generous ruled rows, large tight headlines, plenty of paper.

It is a sister brand of Rafuna Consulting by owner decision: same paper, ink, teal and orange family, with orange used more freely. The ground is light on purpose, because the reader is a business owner on a mid-range Android phone, often outdoors. One face (Archivo at normal width) does all the work; hierarchy comes from size, weight and tight tracking, not from a second family. The rejected predecessor was a cadastral map world; nothing from it carries over except legacy variable names (see Colors).

Density is low and rhythmic: sections separated by a fluid section gap, content in ruled lists rather than tiles, a 4px corner everywhere a rectangle appears. Depth is flat; the single lifted object is the climb's result card.

**Key Characteristics:**
- Light paper ground, petrol ink text, full ink fields for the statement and the featured plan, a full orange field at the close.
- Orange means "you" or "action"; teal means search UI and links.
- One family, Archivo at normal width, set large and tight; tabular numerals for ranks, prices and counts.
- 1px rules (ink to open a list, rule-grey between rows) instead of boxes and shadows.
- 4px corners; pills only for interface fragments (search bars, topic chips, inline statement chips).
- One scroll-driven signature, everything static under reduced motion.

## Colors

A cool, pale paper and deep petrol ink family with one cyan-teal and one hot orange, each split into a fill tone and an accessible text tone.

### Primary
- **Signal Orange** (orange): fills for "you" and for action: the WhatsApp button, the "you" row outline, open FAQ toggle, ticks in featured cards, customer dots that land on "you", the close field. Text on it is always Deep Petrol.
- **Burnt Orange Ink** (orange-ink): orange as text on paper (5.2:1): the second H1 line, rank numerals in steps and process, recommended-plan labels, the climb counter, list markers.
- **Soft Orange** (orange-soft): orange as text on ink fields (5.8:1): marked words in the statement, recommended label on the featured plan.
- **Apricot Highlighter** (apricot): a low highlighter band behind marked words (bottom 42% of the line) and the fill of the "you" row.

### Secondary
- **Search Teal** (teal): graphics and search interface: the typing caret, map pins.
- **Deep Teal Ink** (teal-ink): links on paper (6:1), search icons, source notes, the focus ring, SERP titles inside illustrations.
- **Glow Teal** (teal-glow): teal on ink fields (icons inside statement chips, links in the featured plan).

### Neutral
- **Pale Paper** (paper): the page ground, the sticky climb stage, search-bar fills.
- **Raised Paper** (paper-hi): cards, result rows, illustration panels, inputs; also the outline-button hover.
- **Recessed Paper** (paper-2): recessed bands (calculator section), the one-off service card, "what we do not do" notes, code blocks.
- **Rule Grey** (rule): hairlines between rows and card borders. Graphics only, never text.
- **Petrol Ink** (ink): all primary text (12.6:1 on paper), ink fields, primary outline buttons, the rule that opens a list.
- **Deep Petrol** (ink-deep): footer ground, text on orange, the ink button inside the orange close.
- **Raised Petrol** (ink-raised): surfaces and dividers inside ink fields, ink-button hover.
- **Slate Muted** (muted): secondary text on paper (5.5:1), ledes, labels, captions.
- **Mist Muted** (muted-ink): secondary text on ink (7.4:1).
- **Error Red** (error): form errors only.

**Deprecated aliases.** `--color-film`, `--color-film-hi`, `--color-film-lo`, `--color-ink-2`, `--color-hair`, `--color-brass` and `--color-brass-ink` are mapped onto paper, paper-hi, paper-2, muted, rule, orange and orange-ink so older inner components (about, case, check, contact, guide, service, 404, the free-check form) keep rendering. Do not use them in new code; migrate a component to the new names when it is next touched. The shadcn variables (`--background`, `--primary`, `--ring`, `--radius` 4px, ...) are likewise mapped and exist only for the free-check form.

### Named Rules
**The Two Meanings Rule.** Orange means "you" or "act". It never decorates a heading, a divider or a background band, with the single exception of the drenched close field.

**The Fill/Ink Split Rule.** Every accent has a fill tone and a text tone. Orange fill (orange) never carries orange text on paper; use orange-ink on paper and orange-soft on ink. Teal text on paper is always teal-ink.

**The One Orange Field Rule.** A page gets at most one full orange field, and it is the close.

## Typography

**Display Font:** Archivo, variable 400-700, normal width (with a metric-matched Arial fallback)
**Body Font:** Archivo (same family)

**Character:** A sturdy grotesque set large and very tight for statements, plain and open for reading. Weight steps between the usual stops (550, 620, 650) do the fine hierarchy work that a second family would otherwise do.

### Hierarchy
- **Hero H1** (620, clamp(2.5rem, 1.45rem + 4.6vw, 5.25rem), 0.98, -0.042em): home only; second line in orange-ink.
- **Display** (600, see `display` token): closing statement and section-opening heads on ink/orange.
- **Headline** (600, see `headline` token): section H2s; sheet heads use clamp(2rem, 1.35rem + 2.8vw, 3.5rem), page H1s clamp(2.3rem, 1.45rem + 3.7vw, 4.6rem).
- **Statement** (580, clamp(2rem, 1.2rem + 3.9vw, 4.6rem), 1.1, -0.035em): the word-by-word reveal on ink, max 22ch.
- **Title** (600, see `title` token; H3/H4 use -0.015em tracking and 1.15 leading): step and card titles, roughly 1.375-2rem.
- **Lede** (400, see `lede` token, max 46ch, muted).
- **Body** (400, 1.0625rem, 1.55; reading column 1.7 at max 68ch).
- **Label** (500, 0.8125rem, +0.01em, muted, sentence case): captions, footer column heads, source notes.
- **Numerals** (600-650, tabular lining, tracking -0.045 to -0.06em): ranks, prices (2.75rem), counters, process numbers (2.5rem mobile, 4rem desktop; step ranks to 6rem).

### Named Rules
**The One Family Rule.** Archivo at normal width for everything. No second face, no expanded widths, no system display fallback as a design choice.

**The Tabular Count Rule.** Anything that is a rank, price, count or formula uses tabular lining numerals.

**The Sentence Case Rule.** Labels are small, medium weight, sentence case with near-zero tracking. No uppercase tracked labels above headings.

## Layout

A single 1360px container with fluid side gutters (16px, 32px from 768px, 56px from 1200px, never less than the safe-area inset). Sections are separated by one fluid gap (clamp(88px, 12vw, 168px)). The header is 60px on mobile and 72px from 1200px; the scroll padding clears it.

Content is arranged as ruled lists rather than tile grids: an ink rule opens a list (channels, process, FAQ, post list, TOC), rule-grey hairlines separate rows. Section heads split into heading and supporting text side by side from 900px (1.2fr / 1fr, bottom-aligned). Process runs 4 columns from 900px; service cards 2 columns from 700px and 5 from 1180px; plan cards 2 from 700px and 4 from 1180px, the featured plan lifted 12px above its row.

The climb uses its own grid: hero, sticky stage and steps stack on mobile with the card pinned at the top of the viewport; from 1024px the copy takes the left 1.3fr and the card sits sticky on the right 1fr. Steps are tall (46svh mobile, 64vh desktop) so each scroll step changes one rank state. On phones the step illustrations are hidden.

Reading pages use a 68ch measure. Breakpoints in use: 700, 768, 900, 1024, 1180, 1200px.

## Elevation & Depth

Flat by default. Depth comes from tone (paper, raised paper, recessed paper, ink fields) and 1px rules, not from shadows.

### Shadow Vocabulary
- **Lifted result card** (`box-shadow: 0 1px 0 rgba(10, 46, 64, 0.04), 0 18px 40px -22px rgba(10, 46, 64, 0.35)`): the climb's search-result card only.
- **Landing pulse** (`0 0 0 3px rgba(240, 112, 34, 0.35)` at 40% of a 420ms keyframe): a transient ring when the "you" row lands on a new rank. State feedback, not elevation.

### Named Rules
**The One Lifted Object Rule.** Only the climb's result card casts a shadow. Every other card, panel and button is flat with a 1px border or a tonal fill.

## Shapes

Square-ish 4px corners on every rectangle: buttons, cards, result rows, illustration panels, code blocks, the skip link, and the rounded inset the expanding clip-path starts from. Pills (999px) are reserved for interface fragments that are pills in real life: search bars, blog topic chips, the source chip in the AI-answer illustration and the inline chips inside the statement. Chat bubbles in the AI illustration use 12px with one 4px tail corner. Circles are for ticks, favicons, FAQ toggles, customer dots and the marquee separators. Borders are 1px (rule or ink); buttons and illustration frames use 1.5px.

## Components

### Buttons
Solid, square-ish and tall enough for a thumb outdoors.
- **Shape:** 4px corners, 52px minimum height, 0 20px padding, 600 weight 1rem, 1.5px border, optional 19px trailing SVG icon.
- **Outline (default):** transparent with an ink border and ink text; hover fills raised paper. On ink fields the outline turns paper.
- **Go (primary action):** orange fill and border, deep-petrol text; hover lightens slightly. Used for WhatsApp, the primary action on every page.
- **Ink:** ink fill, paper text; hover raised petrol. Inside the orange close it uses deep petrol.
- **Press / Disabled:** 1px downward nudge on press; 0.55 opacity when disabled.
- **Rule link:** a quieter text action, 48px tall, 600 weight, 1.5px orange underline, arrow that slides 4px right on hover.

### Chips
- **Topic chip (blog):** pill, 40px, raised paper, rule border, 500 weight 0.9375rem.
- **Statement chip:** inline pill at 0.42em inside the statement, raised-petrol fill, teal-glow icon; the phone chip is an orange disc.

### Cards / Containers
Owner-requested cards for services and pricing; elsewhere content sits in ruled rows.
- **Corner Style:** 4px.
- **Background:** raised paper with a 1px rule border; recessed paper for the one-off service; ink for the featured plan (ticks turn orange, secondary text mist muted, links glow teal).
- **Shadow Strategy:** none (see The One Lifted Object Rule).
- **Hover:** service cards darken the border to ink and slide the arrow; the whole card is the link target, focus ring drawn on the card.
- **Internal Padding:** 22-24px; price line separated by a rule.

### Inputs / Fields
- **Calculator fields:** borderless numbers on a 1.5px ink underline, tabular, right-aligned; the result is a large orange-ink numeral.
- **Form fields:** minimum 16px text; focus is the global teal-ink 2px outline with 3px offset.

### Navigation
- **Header:** paper ground, wordmark lockup left, SQ/EN/DE and menu right. Current language and current page are marked with a 1.5px orange underline at 6px offset; nav hover uses the same underline. Desktop (1024px+) shows inline links and a compact go button.
- **Mobile menu:** full-height dialog on paper, 1.75rem 600-weight links in 58px ruled rows, current page in orange-ink, two actions pinned at the bottom.
- **Footer:** deep-petrol field, large wordmark, four link columns from 900px, mist-muted secondary text.

### FAQ
Ink rule above, rule-grey between items. 64px summary rows, 600 weight 1.125rem; a 28px circle toggle with a plus that rotates to minus and fills orange when open.

### Source Note ("ticket")
Every claim carries its source and date: a rule-topped line of 0.8125rem muted text, bold ink for the fact, teal-ink link to the source.

### The Climb (signature)
A raised-paper card (the one lifted object) holding a pill search bar whose query types out and cycles through business types, a rank gutter (#1-#7), and seven absolutely positioned 4px rows that re-order through CSS transforms (900ms, cubic-bezier(0.2, 0.9, 0.25, 1)) across four scroll states. "Biznesi juaj" is the apricot row with an orange border; it pulses when it lands. Each state change fires a burst of 11px customer dots (ink, orange for those landing on "you"), more for "you" the higher it ranks. A tabular orange-ink counter in the card footer rises with the rank. Illustrations are labelled "ilustrim".

### Expand and Statement
After the climb, the #1 row hands off to a full-bleed ink field by animating a clip-path inset (starting at the row's rect with a 4px round) to the full viewport; the statement then reveals word by word (dim petrol to paper, marked words to soft orange) as the reader scrolls.

### Close
A drenched orange field opening with an 80s linear marquee of city names (deep-petrol, 2.6-7rem, dot separators), then the display heading and the action pair. Text selection inverts to deep petrol with orange text.

### Motion
Easings: ease-out-expo cubic-bezier(0.16, 1, 0.3, 1) for arrows and menus, ease-out-quart cubic-bezier(0.25, 1, 0.5, 1) for button states, ease-in-out cubic-bezier(0.65, 0, 0.35, 1). Lenis smooth wheel only for fine pointers at 1024px and up. Under prefers-reduced-motion every transition and animation collapses, the climb and expand scripts do not arm, and the marquee stops.

## Do's and Don'ts

### Do:
- **Do** use orange fill with deep-petrol text for the one primary action per view (WhatsApp), and orange-ink or orange-soft when orange must be text.
- **Do** keep every rectangle at 4px corners; use pills only for search bars and chips that are pills in the interface they depict.
- **Do** separate content with 1px rules: an ink rule to open a list, rule-grey between rows.
- **Do** set ranks, prices and counts in tabular numerals at 600-650 with tight negative tracking.
- **Do** attach a source note (source and date) to every claim, and label illustrative numbers "ilustrim".
- **Do** keep tap targets at least 44px and buttons at 52px.
- **Do** make every motion optional: static and complete under prefers-reduced-motion.

### Don't:
- **Don't** add shadows to cards, buttons or panels; the climb's result card is the only lifted object.
- **Don't** use orange for decoration, headings, or section bands other than the single close field.
- **Don't** introduce a second typeface or an expanded width of Archivo.
- **Don't** put uppercase, letter-spaced labels (kickers, eyebrows) above headings.
- **Don't** use icon tiles or icon-card rows; icons are inline SVG at text size inside buttons, chips and illustrations.
- **Don't** use rule-grey for text; it fails contrast and is for hairlines only.
- **Don't** build new code on the deprecated aliases (film, brass, hair, ink-2).
