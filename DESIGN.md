---
name: Rafuna SEO
description: Local SEO for Kosovo businesses. It opens in a white model city where only your building is orange and it grows; after that it shows the real things, a map, a search, an answer, a calculator, a calendar.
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
  shade: "#c2cecd"
  error: "#b3261e"
typography:
  display:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(2.6rem, 1.3rem + 5.6vw, 6.4rem)"
    fontWeight: 650
    lineHeight: 0.96
    letterSpacing: "-0.042em"
  headline:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(2.3rem, 1.3rem + 4.3vw, 5.4rem)"
    fontWeight: 640
    lineHeight: 0.97
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 1.15rem + 1.5vw, 2.5rem)"
    fontWeight: 640
    lineHeight: 1.06
    letterSpacing: "-0.036em"
  lede:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(1.125rem, 1rem + 0.5vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "-0.008em"
  body:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "\"kern\", \"liga\""
  label:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.35
rounded:
  block: "2px"
  search: "999px"
spacing:
  gutter-mobile: "20px"
  gutter-tablet: "36px"
  gutter-desktop: "max(clamp(48px, 4.4vw, 88px), (100vw - 1920px) / 2 + 88px)"
  section: "clamp(96px, 15vw, 220px)"
  measure: "66ch"
components:
  button-go:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink-deep}"
    rounded: "{rounded.block}"
    padding: "0 1.4rem"
    height: "54px"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.block}"
    padding: "0 1.4rem"
    height: "54px"
  button-paper:
    backgroundColor: "{colors.paper-hi}"
    textColor: "{colors.ink}"
    rounded: "{rounded.block}"
    padding: "0 1.4rem"
    height: "54px"
  name-field:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.block}"
    padding: "0 18px"
    height: "58px"
  search-pill:
    backgroundColor: "{colors.paper-hi}"
    textColor: "{colors.ink}"
    rounded: "{rounded.search}"
---

# Design System: Rafuna SEO

## Overview

**Creative North Star: "The Maketa"**

A maketa is the white architect's model of a city that stands on a table in a construction firm's office. Every owner in Kosovo has seen one. The site opens in one: all buildings are white card, and only yours is orange. Ranking higher is something you can watch, because your building gets taller.

The model is used twice, where it says something: in the opening film, and in the plan tower. **Everywhere else the site shows the thing itself**: a street map with pins, a search being typed, an answer being written, a calculator, a calendar of calls, the websites we built. A building that explains nothing does not go on the page.

The visitor's own business name, typed once, is laid on the roof and the sign in correct perspective, appears on the map, in the results, in the answer and beside the closing pin, and is carried into the WhatsApp message.

**What it refuses:** split hero with a pill badge, icon-card grids, stat rows, logo marquees, gradient text, glass, glow, grain, floating particles, device mockups, uppercase labels above headings, a second typeface.

## Colors

Cool pale paper, deep petrol ink, one hot orange. Teal is only for links.

- **Orange** means "you" or "act": your building, your pin, your row, your name, and the one main action on the screen. Text on it is always Deep Petrol, never white.
- **Orange as text:** orange-ink on paper (5.2:1), orange-soft at night (5.8:1).
- **Paper** is the table. **Ink-deep** is the night: the AI scene, the success story, the footer.
- **Shade** is the shadow a raised thing throws on paper. At night the shadow is #03121a.
- **Teal-ink** links on paper (6:1), **teal-glow** links at night. The blue titles in the search scene are the only teal headings.
- **Rule** is for hairlines, never for text.

**The One Orange Business Rule.** In every picture exactly one thing is orange, and it is the visitor's.
**The One Orange Field Rule.** One full orange section on the homepage: the closing question.
**The rhythm of the homepage:** paper to night (film), ink heading, map, white search page, night (AI), paper (plans, calculator), night (success story), paper (sites, first months, blog, questions), orange (closing), night (footer).

## Typography

Archivo, variable 400 to 700, normal width, for everything. Hierarchy comes from size, weight and tight tracking. Two heading sizes do most of the work: `.h-xl`, `.h-lg`. Numbers in tables, prices and counts are tabular lining. Labels are sentence case at 0.875rem. Reading text is never set below 14px; only small print inside a drawing is.

Tracking in `em` belongs on the element that has the font size, never on a parent (it is inherited as a fixed length).

## Layout

One margin (`--gutter`) for header, pictures and text, so everything shares a left edge at every width; above 1920px the margin grows instead of the content. Section spacing is one fluid gap (`--section`).

Pictures exist in two shapes, not one crop: landscape and portrait. The switch is `aspect-ratio 1/1`, not a pixel width. Low, wide screens (a phone held sideways, under 540px high) get their own, simpler arrangement.

Inner pages open the same way everywhere: path, title and short answer at the left, a flat drawing of the page's subject at the right (`Art.astro`); on phones the drawing sits between title and answer. The contact page stands on the closing section's orange street map. Reading content sits in chapters (`.blk`): the chapter name sticks at the left, the text runs at the right, from 1000px up. Lists are plain rows (`.rows`) with one rule between them.

## Elevation & Depth

Light comes from the upper right everywhere, in the renders and in the interface. A raised thing throws a hard, flat shadow down and to the left. There are no blurred shadows.

`--lift` is the height of a block above the table. Buttons stand at 7px, rise to 16px on hover and sit down to 1px on press. The property is registered, so the shadow itself animates.

## Shapes

2px corners on blocks. Pills belong to search fields and chat bubbles, because the real ones are pills.

## Components

- **Button (`.btn`, `-go`, `-ink`)**: a block with a cast shadow, 54px high. Where a block is its own stacking context, the shadow goes in `::before` and the face in `::after`.
- **Name field (`AskForm`)**: "your business name" plus one button. Typing changes every name on the page at once (`scripts/name.ts`), the name is kept for the visit, and submit opens WhatsApp with it.
- **Text action (`.rule-link`)**: bold text, 2px orange underline, arrow that moves 6px.
- **Rows (`.rows`)**: title left, detail right; an orange edge rises on the row you point at.
- **Ticket**: every claim carries its source and date.
- **Action bar**: WhatsApp and phone, fixed at the bottom on phones; it steps aside while a name field is on screen.

### The homepage
- **Film**: the opening move through the model, played by the scroll, 721 frames wide and 481 upright. The poster is an ordinary image and becomes the first frame. The loading screen (`Loader.astro`, `scripts/loader.ts`: our logo filling with orange) covers the time until 60 % of the frames are there, seven seconds at most; it shows on the first look at the home page and on a reload, never on the way back to it. Only sharp frames are ever shown: whoever is ahead of the line sees the nearest one there is. Texts and names go by the picture that is on the screen, never by the scroll alone; test with a slowed-down line, on a fast one the difference never shows. Captions come and go by themselves once their place is reached, so nobody who stops scrolling sits in front of half a letter. The sentence "We raise | yours." stands on both sides of the tower, or entirely to its left when that gives clearly bigger letters (tablets, long German words).
- **Places**: three searches that happen while you scroll. One search field travels through all of them. Maps: typed, pins fall, your row climbs from 5 to 1, somebody calls. Search: typed, results, your page climbs and is opened. AI: the question becomes a bubble, the answer writes itself with your name in it. Each scene ticks off what we do for it. The six trades above change all the words (`data/search.ts`). Real street map (OpenStreetMap, credited), the other businesses are plainly made up, and it says so.
- **Floors**: the tower is built while four lines say what it does for the owner (they find you, trust you, choose you, call you). Then it becomes three cards. Every plan's card is a complete job, in the same size, with its own places lit: Baza Maps, Rritja Maps and Search, Kudo everywhere. The labels beside the floors go first when a window is too narrow for large lines and labels together; the cards list the same work.
- **Calc**: a pocket calculator, big enough to press. One number in (what a customer is worth), out comes how many customers pay for each plan. It types its own example until somebody touches it.
- **Calls**: the one result we can show, a year of days: three calls a year, then two to three a week. Source and family connection stated in the section.
- **Work**: a normal carousel of the sites themselves, no frames around them; drag, swipe, buttons or arrow keys. The last card is "your business".
- **Start**: the road from the logo, through the four steps of the first three months.
- **End**: the logo's pin lands on your name, on a street map; the same question as at the top.

### Making the film
`film/` holds the renderer (a small path tracer of our own, `trace.js`) and the model (`scene.js`). `node queue.mjs` draws the frames in `jobs/`, coarse passes first. `node between.mjs w2` and `t2` compute the frames that are not drawn yet from the drawn ones on either side of them, using the known geometry and camera, so the move is complete at any time. `node encode.mjs film` (or `film wide`, `film tall`; `THREADS=14` for speed, never two at once) writes the web files and `src/data/maketa.json`. Live names are laid on the picture with the same camera maths (`lib/maketa.ts`); never paint a name into a picture, and never change the model without drawing it again.

## Motion

Scroll is the engine: things move because the visitor moves. One clock drives all of it (`scripts/scroll.ts`): Lenis smooths wheel and trackpad, and every scene is drawn in the same tick. A scene registers with `track()`. GSAP builds the timelines inside the search scenes; there is no ScrollTrigger and no second scroll listener.

Nothing stands still while the visitor scrolls: a scene that is pinned keeps moving with the wheel. Headings come up word by word once (`[data-rise]`). Pages change by raising the next page over the last one, like a floor.

**Phones, tablets and windows up to 820px get the still version of the site**, the same one as visitors who asked for reduced motion: `<html class="still">`, set in `Base.astro` before the first paint. Nothing there moves with the scroll, and the film, GSAP and Lenis are not even loaded. The owner asked for this after the moving version stuttered on real phones; do not bring scroll scenes back there. Every new moving thing needs a finished state under `html.still`.

In the still version the film is its opening frame with the name in place, the scenes show their finished state, the plans are three cards, headings are still, and page changes are instant. Without JavaScript every section is a finished picture and a readable list.

## Do's and Don'ts

- **Do** keep one main action per screen, in orange.
- **Do** label illustrations as illustrations, and date every claim.
- **Do** check contrast of text on pictures at the real frame, not on the flat colour.
- **Do** keep tap targets at 44px or more.
- **Do** make the smallest plan look like a whole job, because it is one.
- **Don't** put white text on orange.
- **Don't** add a second orange thing, or orange as decoration.
- **Don't** use the model city as decoration. Film and plan tower, nowhere else.
- **Don't** put white figures or objects on white and leave it to their shadows to show them.
- **Don't** add cards, icon tiles, eyebrows, decorative numbers or fake readouts.
- **Don't** add particles, grain, glow, glass or blurred shadows.
- **Don't** run 3D live in the browser; render it and play the frames.
- **Don't** use CSS masks, gradients with more than four stops, round cutting edges (`overflow: hidden` with a radius) or pictures with rounded corners inside the scrolled scenes. The browser prepares each new kind of drawing the first time it appears, 60 to 280 ms each, and on a first visit that is a visible standstill. Measure with a fresh browser profile; a second visit hides it.
