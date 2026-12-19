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
  illus-white: "#ffffff"
  g-blue: "#4285f4"
  g-red: "#ea4335"
  g-yellow: "#fbbc05"
  g-green: "#34a853"
  g-link: "#1558d6"
  illus-line: "#dfe5e1"
  illus-divider: "#e6ebe8"
  map-land: "#e8eee9"
  map-land-alt: "#dfe8e4"
  map-water: "#c9e2ec"
  map-pin: "#8a9ea7"
  map-pin-alt: "#7e959f"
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
  row: "6px"
  window: "10px"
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
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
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
  browser-window:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.window}"
  address-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "28px"
  search-bar:
    backgroundColor: "{colors.illus-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "44px"
  chip-topic:
    backgroundColor: "{colors.paper-hi}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "40px"
  result-row-you:
    backgroundColor: "{colors.apricot}"
    textColor: "{colors.ink}"
    rounded: "{rounded.row}"
    padding: "0 8px 0 10px"
    height: "52px"
  annotation-strip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "10px 14px"
---

# Design System: Rafuna SEO

## Overview

**Creative North Star: "The Climbing Result"**

The whole site is a search result list seen up close: a pale paper ground, petrol ink type, teal for anything that belongs to the search interface, and signal orange for exactly two meanings, "you" (the business that climbs) and "act now". The signature is a pinned browser window on the home page showing a Google results page where "Biznesi juaj" moves from #7 to #1 as the reader scrolls and gains a complete profile, a website button, reviews and directions on the way up; customer dots stream into the top rows, and the #1 row then grows (clip-path) into a full-bleed ink field carrying a word-by-word statement. Around it, the site moves like an agency site rather than a blog: headings rise out of a mask, the channel panels stack as you scroll, small interface scenes play once in view, and rails fill with scroll. The layout itself stays calm: generous ruled rows, large tight headlines, plenty of paper.

It is a sister brand of Rafuna Consulting by owner decision: same paper, ink, teal and orange family, with orange used more freely. The ground is light on purpose, because the reader is a business owner on a mid-range Android phone, often outdoors. One face (Archivo at normal width) does all the work; hierarchy comes from size, weight and tight tracking, not from a second family. The rejected predecessor was a cadastral map world; nothing from it carries over except legacy variable names (see Colors).

Density is low and rhythmic: sections separated by a fluid section gap, content in ruled lists rather than tiles, a 4px corner everywhere a rectangle appears. Depth is flat; the single lifted object is the climb's browser window.

**Key Characteristics:**
- Light paper ground, petrol ink text, full ink fields for the statement and the featured plan, a full orange field at the close.
- Orange means "you" or "action"; teal means search UI and links.
- One family, Archivo at normal width, set large and tight; tabular numerals for ranks, prices and counts.
- 1px rules (ink to open a list, rule-grey between rows) instead of boxes and shadows.
- 4px corners; pills only for interface fragments (search bars, topic chips, inline statement chips).
- Scroll is the motion engine: one pinned signature (the climb), stacking channel panels, scroll-filled rails and frames, plus once-in-view heading rises and interface scenes; under reduced motion everything that plays on its own stops and the page is complete and static.

## Colors

A cool, pale paper and deep petrol ink family with one cyan-teal and one hot orange, each split into a fill tone and an accessible text tone.

### Primary
- **Signal Orange** (orange): fills for "you" and for action: the WhatsApp button, the "you" row outline and its map pin, open FAQ toggle, ticks in featured cards, customer dots that land on "you", the close field. Also the progress lines that track the reader: the climb rail beside the step numerals, the process rail, the blog reading-progress line, and the nav underline. Text on it is always Deep Petrol.
- **Burnt Orange Ink** (orange-ink): orange as text on paper (5.2:1): the second H1 line, the active rank numeral in the climb steps, recommended-plan labels, list markers, the "not yet" notes on the "you" row.
- **Soft Orange** (orange-soft): orange as text on ink fields (5.8:1): marked words in the statement, recommended label on the featured plan, the lit process numerals, the climb counter on its ink strip.
- **Apricot Highlighter** (apricot): a low highlighter band behind marked words (bottom 42% of the line), the fill of the "you" row, and the flash when "your" result arrives in the search scene.

### Secondary
- **Search Teal** (teal): graphics and search interface: the typing caret, map pins.
- **Deep Teal Ink** (teal-ink): links on paper (6:1), search icons, source notes, the focus ring, SERP titles, "open" labels and round row buttons inside illustrations.
- **Glow Teal** (teal-glow): teal on ink fields (icons inside statement chips, links in the featured plan).

### Neutral
- **Pale Paper** (paper): the page ground, the sticky climb stage on phones, the browser address bar.
- **Raised Paper** (paper-hi): cards, the first channel panel, inputs; also the hover sweep behind blog list rows.
- **Recessed Paper** (paper-2): recessed bands (calculator section), the one-off service card, the third channel panel, the browser window chrome, "what we do not do" notes, code blocks.
- **Rule Grey** (rule): hairlines between rows and card borders. Graphics only, never text.
- **Petrol Ink** (ink): all primary text (12.6:1 on paper), ink fields (statement, process, the second channel panel, featured plan), the climb annotation strip, primary outline buttons and the fill they take on hover, the service-card hover wipe, the rule that opens a list.
- **Deep Petrol** (ink-deep): footer ground, text on orange, the ink button inside the orange close, the light overlay (up to 12%) on a stacked panel as the next one covers it.
- **Raised Petrol** (ink-raised): surfaces and dividers inside ink fields, ink-button hover.
- **Slate Muted** (muted): secondary text on paper (5.5:1), ledes, labels, captions.
- **Mist Muted** (muted-ink): secondary text on ink (7.4:1).
- **Error Red** (error): form errors only.

### Tertiary (illustration only)
Colours that belong to the interfaces the illustrations depict, not to the brand. They appear only inside illustration frames (the climb's browser window and the channel scenes), never on page chrome, on text outside a frame, or in new components.
- **Results-page white** (illus-white): the page inside the browser window, the active tab, the Google search pill, round row buttons, the channel scene frames.
- **Google brand colours** (g-blue, g-red, g-yellow, g-green): the Google wordmark (SVG text in Archivo), the favicon ring, the search icon and the loading line. Owner-pinned so the window reads as Google at a glance.
- **Google tab blue** (g-link): the active results-tab label and underline (6.2:1 on white), chosen over g-blue for contrast.
- **Interface hairlines** (illus-line, illus-divider): search-pill and round-button borders; the divider under the results tabs and the map strip.
- **Map tones** (map-land, map-land-alt, map-water, map-pin, map-pin-alt): land, water and other-business pins in the climb map strip and the Maps scene; roads are drawn in white or raised paper.

**Deprecated aliases.** `--color-film`, `--color-film-hi`, `--color-film-lo`, `--color-ink-2`, `--color-hair`, `--color-brass` and `--color-brass-ink` are mapped onto paper, paper-hi, paper-2, muted, rule, orange and orange-ink so older inner components (about, case, check, contact, guide, service, 404, the free-check form) keep rendering. Do not use them in new code; migrate a component to the new names when it is next touched. The shadcn variables (`--background`, `--primary`, `--ring`, `--radius` 4px, ...) are likewise mapped and exist only for the free-check form.

### Named Rules
**The Two Meanings Rule.** Orange means "you" or "act". It never decorates a heading, a divider or a background band, with the single exception of the drenched close field.

**The Fill/Ink Split Rule.** Every accent has a fill tone and a text tone. Orange fill (orange) never carries orange text on paper; use orange-ink on paper and orange-soft on ink. Teal text on paper is always teal-ink.

**The One Orange Field Rule.** A page gets at most one full orange field, and it is the close.

**The Inside-the-Frame Rule.** Tertiary colours live only inside an illustration frame labelled "ilustrim". If a colour is needed outside a frame, it comes from the brand palette.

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
- **Numerals** (600-650, tabular lining, tracking -0.045 to -0.06em): ranks, prices (2.75rem), the climb counter (2.4rem mobile, 3.25rem desktop), process numbers (2.5rem mobile, 5rem desktop), climb step ranks (2.6rem mobile, 6rem desktop).

### Named Rules
**The One Family Rule.** Archivo at normal width for everything. No second face, no expanded widths, no system display fallback as a design choice.

**The Tabular Count Rule.** Anything that is a rank, price, count or formula uses tabular lining numerals.

**The Sentence Case Rule.** Labels are small, medium weight, sentence case with near-zero tracking. No uppercase tracked labels above headings.

## Layout

A single 1360px container with fluid side gutters (16px, 32px from 768px, 56px from 1200px, never less than the safe-area inset). Sections are separated by one fluid gap (clamp(88px, 12vw, 168px)). The header is 60px on mobile and 72px from 1200px; the scroll padding clears it.

Content is arranged as ruled lists rather than tile grids: an ink rule opens a list (channels, process, FAQ, post list, TOC), rule-grey hairlines separate rows. Section heads split into heading and supporting text side by side from 900px (1.2fr / 1fr, bottom-aligned). Process runs 4 columns from 900px; service cards 2 columns from 700px and 5 from 1180px; plan cards 2 from 700px and 4 from 1180px, the featured plan lifted 12px above its row.

The climb uses its own grid: hero, sticky stage and steps stack on mobile with the browser window pinned at the top of the viewport (max 520px wide); from 1024px the copy takes the left 1.25fr and the window (max 560px) sits sticky on the right 1fr, vertically centred where the screen allows. Steps are tall (38svh mobile, 58vh desktop) so each scroll step changes one rank state; there are no step drawings, the window itself shows what each step changes. The tab strip and back/reload controls appear from 1024px, the map strip only on desktop screens at least 861px tall; short phones (720px tall or less) drop the results tabs and tighten rows to 40px.

The channels section stacks its three panels where a whole panel fits (700px tall and up): each panel is sticky, offset 14px per panel (18px from 900px), with a long scroll gap so the next slides over the last.

Reading pages use a 68ch measure. Breakpoints in use: 700, 768, 900, 1024, 1180, 1200px.

## Elevation & Depth

Flat by default. Depth comes from tone (paper, raised paper, recessed paper, ink fields) and 1px rules, not from shadows.

### Shadow Vocabulary
- **Lifted browser window** (`box-shadow: 0 1px 0 rgba(10, 46, 64, 0.04), 0 22px 48px -24px rgba(10, 46, 64, 0.38)`): the climb's browser window only.
- **Search pill** (`box-shadow: 0 1px 4px rgba(10, 46, 64, 0.12)`): the Google-style search pill inside illustrations (the climb window and the search scene). Part of the depicted interface, not elevation.
- **Header hairline** (`box-shadow: inset 0 -1px 0 var(--color-rule)`): a 1px rule under the sticky header once the page has scrolled; a rule drawn as a shadow, not a lift.
- **Landing pulse** (`0 0 0 3px rgba(240, 112, 34, 0.35)` at 40% of a 420ms keyframe): a transient ring when the "you" row lands on a new rank. State feedback, not elevation.

### Named Rules
**The One Lifted Object Rule.** Only the climb's browser window casts a shadow. Google-style search pills inside illustrations may carry their small interface shadow because the real interface does. Every other card, panel and button is flat with a 1px border or a tonal fill; stacked panels recede by scale and overlay, never by shadow.

## Shapes

Square-ish 4px corners on every rectangle: buttons, cards, channel panels, illustration frames, code blocks, the skip link, and the rounded inset the expanding clip-path starts from. Documented exceptions, all inside illustrations, copy the interface they depict: the browser window uses 10px (window), its active tab 8px top corners, the climb's result rows 6px (row), chat bubbles in the AI scene 12px with one 4px tail corner. One exception sits outside illustrations, on whole sections only and never on a card: **stage corners, 28px**. The climb field has them at its top, and the desktop choreography uses them for the sheets that pass over a pinned field (Channels and Proof: top corners; the FAQ curtain lifting off the close: bottom corners) and for the corners a receding field takes. Pills (999px) are reserved for interface fragments that are pills in real life: the address bar, search pills, blog topic chips, the source chip in the AI scene and the inline chips inside the statement. Circles are for ticks, favicons, FAQ toggles, customer dots, the window dots, round website/directions buttons in result rows and the marquee separators. Borders are 1px (rule or ink); buttons and illustration frames use 1.5px.

## Components

### Buttons
Solid, square-ish and tall enough for a thumb outdoors.
- **Shape:** 4px corners, 52px minimum height, 0 20px padding, 600 weight 1rem, 1.5px border, optional 19px trailing SVG icon.
- **Outline (default):** transparent with an ink border and ink text; on hover ink fills up from the bottom (380ms ease-out-expo) and the text turns paper. On ink fields the outline turns paper and fills paper, with ink text.
- **Go (primary action):** orange fill and border, deep-petrol text; hover lightens slightly. Used for WhatsApp, the primary action on every page.
- **Ink:** ink fill, paper text; hover raised petrol. Inside the orange close it uses deep petrol.
- **Press / Disabled:** 1px downward nudge on press; a trailing icon nudges 2px right on hover; 0.55 opacity when disabled.
- **Rule link:** a quieter text action, 48px tall, 600 weight, 1.5px orange underline, arrow that slides 4px right on hover.

### Chips
- **Topic chip (blog):** pill, 40px, raised paper, rule border, 500 weight 0.9375rem.
- **Statement chip:** inline pill at 0.42em inside the statement, raised-petrol fill, teal-glow icon; the phone chip is an orange disc.

### Cards / Containers
Owner-requested cards for services and pricing; elsewhere content sits in ruled rows.
- **Corner Style:** 4px.
- **Background:** raised paper with a 1px rule border; recessed paper for the one-off service; ink for the featured plan (ticks turn orange, secondary text mist muted, links glow teal).
- **Shadow Strategy:** none (see The One Lifted Object Rule).
- **Hover:** on hover-capable pointers service cards fill with ink from the bottom (clip-path wipe, 520ms ease-out-expo), text turns paper and mist muted, and the arrow slides; the whole card is the link target, focus ring drawn on the card.
- **Arrival:** service and plan grids rise in once in view (28px, 900ms ease-out-expo, 70-90ms stagger).
- **Internal Padding:** 22-24px; price line separated by a rule.

### Inputs / Fields
- **Calculator fields:** borderless numbers on a 1.5px ink underline, tabular, right-aligned; the result is a large orange-ink numeral.
- **Form fields:** minimum 16px text; focus is the global teal-ink 2px outline with 3px offset.

### Navigation
- **Header:** sticky, paper ground, wordmark lockup left, SQ/EN/DE and menu right. Hides on scroll down and returns on scroll up (420ms ease-out-expo); a rule appears under it once scrolled; focus inside brings it back. Current language and current page are marked with a 1.5px orange underline; on desktop the nav underline draws in from the left on hover (380ms) and stays drawn on the current page. Desktop (1024px+) shows inline links and a compact go button.
- **Mobile menu:** full-height dialog on paper, 1.75rem 600-weight links in 58px ruled rows, current page in orange-ink, two actions pinned at the bottom.
- **Footer:** deep-petrol field, large wordmark, four link columns from 900px, mist-muted secondary text.

### FAQ
Ink rule above, rule-grey between items. 64px summary rows, 600 weight 1.125rem; a 28px circle toggle with a plus that rotates to minus and fills orange when open. Answers open smoothly (height to auto, 420ms) where the browser supports interpolate-size.

### Post lists
Blog teaser and post list rows: on hover a raised-paper band sweeps in from the left behind the row (520ms ease-out-expo) and the title shifts; the teaser also reveals an orange-ink arrow. Post pages draw a 3px orange reading-progress line along the top edge.

### Source Note ("ticket")
Every claim carries its source and date: a rule-topped line of 0.8125rem muted text, bold ink for the fact, teal-ink link to the source.

### The Climb (signature)
A browser window (the one lifted object; recessed-paper chrome, 10px corners) showing a Google results page. On desktop a tab strip with three window dots and one white tab (G favicon, the query); on every size an address bar (back and reload from 1024px, lock, `google.com/search?q=...` in a paper pill). The white page carries the Google wordmark drawn as SVG text in Google's four colours; a search pill with its small shadow whose query types out and cycles through business types (each "enter" updates the tab and address bar and runs a 2px g-blue loading line); results tabs with the active tab in g-link; a map strip whose orange "you" pin grows with each state (desktop, 861px tall and up); then the local pack: a rank gutter (#1-#7) and seven absolutely positioned 6px rows that re-order through CSS transforms (900ms, cubic-bezier(0.2, 0.9, 0.25, 1)) across five scroll states. Each row shows the name, rating with orange stars and review count, category and a teal-ink "open" label, plus round website and directions buttons (dropped on the other rows below 420px).

"Biznesi juaj" is the apricot row with an orange border and the brand mark. It starts bare ("no reviews", "incomplete profile" in orange-ink) and gains features through cumulative s1..s4 classes on the section: s1 profile (category, open), s2 website button, s3 rating, s4 directions; each arrives with a 700ms rise. It pulses when it lands. Each state change fires a burst of five 10px customer dots (ink, orange for those landing on "you"), with a bigger share for "you" the higher it ranks. Under the window an ink annotation strip (ours, not Google's) holds the counter label, "Ilustrim" in mist muted and a tabular orange-soft counter that tweens (1100ms, cubic ease-out) with the rank. Beside the step numerals a rule-grey rail fills orange with scroll; the active step's numeral turns orange-ink and its title ink. Without JS the window shows the final state.

### Channels
Three stacking panels (raised paper, ink, recessed paper), each with a large title, text and a rule link beside a white illustration frame labelled "ilustrim" that plays one scene once in view. Maps: other pins pop in, the orange pin drops with a landing ring, the profile lines and actions arrive. Search: the query types into a Google-style pill, then your result arrives first with an apricot flash, the other result after it. AI: the question bubble, three typing dots, then the answer naming your business and an orange source chip. As the next panel slides over, the one beneath scales down up to 6% and takes a light ink overlay.

### Process
An ink field with four numbered steps. A rail runs through the numbers (vertical on phones, horizontal from 900px) and fills orange with scroll, lighting each number from dim to orange-soft in turn (CSS scroll-driven animation; elsewhere full and lit). From 900px each step packs its rows to the top, so the titles line up whatever the text length.

Desktop choreography (1024px wide and 700px tall and up): the field pins for 1.6 screens while the four steps travel sideways under the heading as one chapter track (it stops with the last two steps whole, the third on the content edge, so nothing of the second is left at the screen edge), a fixed 2px rail above them fills orange with the travel, and each number turns from dim (#4f7182) to orange-soft as its step reaches the reading line (500ms colour change). Steps fade in and out across the side margins (a mask over the gutter) instead of being cut at the screen edge. Numbers are larger here (5.5-9rem). Then the field holds for 0.8 screen while the proof sheet slides over it.

### Proof
The screenshot frame opens from an inset clip-path while the image settles from 1.12 scale, tied to its own view timeline. The before/after figures play once as a short sequence when they rise out of the bottom 38% of the screen: the "before" number rises in, the arrow draws (360ms), the "after" number rises (820ms), then the line about the AI answers (1350ms). The sequence only arms when the figures start below that point, so nothing already on screen is hidden; under reduced motion they are simply there. On the desktop choreography the section is a paper sheet with 28px top corners that slides over the receding process field.

### Expand and Statement
After the climb, the #1 row hands off to a full-bleed ink field by animating a clip-path inset (starting at the row's rect with a 4px round) to the full viewport; the statement then reveals word by word (dim petrol to paper, marked words to soft orange) as the reader scrolls. The ground below the climb is ink-deep from 8px above the climb's bottom edge, so no paper line shows where the two meet. On the desktop choreography the finished statement holds for 0.8 screen while the channels section, a paper sheet with 28px top corners, slides over it.

### Close
A drenched orange field opening with an 80s linear marquee of city names (deep-petrol, 2.6-7rem, dot separators), then the display heading and the action pair. Text selection inverts to deep petrol with orange text. On the desktop choreography the close stays put (sticky to the bottom of the screen) while the FAQ above it lifts away like a curtain with 28px bottom corners. This happens only where the whole close fits on the screen; otherwise it scrolls in normally.

### Motion
Easings: ease-out-expo cubic-bezier(0.16, 1, 0.3, 1) for almost every arrival, sweep and reveal; ease-out-quart cubic-bezier(0.25, 1, 0.5, 1) for button state colours (200ms) and the page-exit fade; ease-in-out cubic-bezier(0.65, 0, 0.35, 1) for symmetric moves; cubic-bezier(0.2, 0.9, 0.25, 1) for the climb reorder. One module (scripts/motion.ts) runs on every page:
- **Rise** ([data-rise], section headings): plain-text headings only (a heading with links or chips is left alone). Each word rises from a mask (translateY 108% to 0, 900ms ease-out-expo, 55ms stagger capped at 10 words) when it enters view (bottom margin -12%). The heading keeps its full text as aria-label, and the split is undone if the page is machine-translated.
- **Play** ([data-play], illustration scenes and arriving lists): gets .play once in view (threshold 0, bottom margin -15%); anything already on screen plays at once and is never left invisible; stagger delays drop after 2.6s so hovers answer immediately.
- **Stack** ([data-stack]): sets --cover (0-1) on each panel as the next covers it, driving a 6% scale-down and up to a 12% ink-deep overlay.
- **Smart header:** hides on scroll down, returns on scroll up and near the top; stays hidden inside the climb on phones and short screens (below 1024px wide or 760px tall) and during the pinned statement. It is field-aware: while the section under its middle is marked `data-head="ink"` (climb, statement, process, footer) the bar turns ink-deep with paper text (260ms), over `data-head="paper"` and unmarked sections it stays paper.
- **Ledger rules** (.rule-head, all sizes): a 1px ink rule above the heads of channels, services, calculator, pricing, blog and FAQ draws left to right (scaleX 0 to 1, 1300ms ease-out-expo) when the heading rises; where the heading does not animate, the rule is simply drawn.
- **Marquee:** the 80s linear city marquee follows scroll velocity through playbackRate (up to 8x, backwards when scrolling up), easing back to 1.

Elsewhere: the climb window arrives once on load (650ms, 28px rise); CSS scroll-driven timelines fill the process rail, open the proof frame and draw the blog reading-progress line; cross-document view transitions fade pages (out 200ms, in 420ms with a 14px rise). Lenis smooth wheel only for fine pointers at 1024px and up.

**Desktop choreography** (home page only, scripts/choreo.ts). An inline head script sets `html.fx` before first paint when the pointer is fine, the screen is 1024px wide and up, and motion is allowed. All the geometry (section overlaps, sticky stages, the extra scroll length of each hold) lives in CSS under `html.fx`, so nothing jumps when the script arrives, and #main clips sideways overflow (clip, not hidden, so sticky keeps working). The module is loaded on demand: GSAP ScrollTrigger with Lenis driven by the GSAP ticker; it writes only transform, opacity, clip-path and border-radius (plus the lit class on process steps and the no-lift class on the curtain), scrubbed 1:1 to the scroll with no snapping, pinning tricks or wheel capture. Sequence, in page order:
- **Hero to climb:** the climb field opens from an inset frame to full width (28px top corners, from 1100px) while the hero sinks back (up to 3.5% smaller, scrolling 30% slower than the page, fading to 40%).
- **Statement to channels, process to proof (deck peel):** the pinned field holds for 0.8 screen while the next section, a paper sheet with 28px top corners, slides over it; the field beneath recedes (scale to 0.925, up 2.5%, corners to 28px, ink-deep shade to 62%).
- **Pricing to process (hinge):** pricing tips back from its bottom edge (rotateX up to 3deg in 1600px perspective, scale to 0.97, opacity to 0.6) as the process field arrives.
- **Process chapter track** and **FAQ curtain**: see Process and Close.
On phones, under reduced motion, without JS, or when the module fails to load, the class is absent or removed and the page is the plain page described above.

Under prefers-reduced-motion: rise, play, the marquee, the window entrance and view transitions are off; every transition and animation collapses to 0.01ms; the climb's typing, dots and counter tween and the expand script do not run (the climb still steps through states and its rail still follows the scroll); scroll timelines are not attached; the desktop choreography never loads; ledger rules are drawn from the start; the proof figures are shown complete. The stacked-panel --cover scale and the header behaviour stay, because they only follow the scroll position and move nothing on their own.

## Do's and Don'ts

### Do:
- **Do** use orange fill with deep-petrol text for the one primary action per view (WhatsApp), and orange-ink or orange-soft when orange must be text.
- **Do** keep every rectangle at 4px corners; use pills only for search bars and chips that are pills in the interface they depict. Inside illustrations, copy the depicted interface (10px window, 6px result rows).
- **Do** separate content with 1px rules: an ink rule to open a list, rule-grey between rows.
- **Do** set ranks, prices and counts in tabular numerals at 600-650 with tight negative tracking.
- **Do** attach a source note (source and date) to every claim, and label illustrative numbers "ilustrim".
- **Do** keep tap targets at least 44px and buttons at 52px.
- **Do** make every motion optional: static and complete under prefers-reduced-motion, and never leave content invisible waiting for a scene to play.
- **Do** tie motion to scroll position or arrival in view (rise, play, stack, rails).

### Don't:
- **Don't** add shadows to cards, buttons or panels; the climb's browser window is the only lifted object (search pills inside illustrations keep their small interface shadow).
- **Don't** use orange for decoration, headings, or section bands other than the single close field.
- **Don't** introduce a second typeface or an expanded width of Archivo.
- **Don't** put uppercase, letter-spaced labels (kickers, eyebrows) above headings.
- **Don't** use icon tiles or icon-card rows; icons are inline SVG at text size inside buttons, chips and illustrations.
- **Don't** use rule-grey for text; it fails contrast and is for hairlines only.
- **Don't** use the tertiary illustration colours (Google colours, results-page white, map tones) outside an illustration frame.
- **Don't** build new code on the deprecated aliases (film, brass, hair, ink-2).
