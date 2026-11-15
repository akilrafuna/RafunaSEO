# Copy to check with a native speaker

All copy lives in `src/data/` (`copy.ts`, `home.ts`, `services.ts`, `plans.ts`, `pages-content.ts`, `guide.ts`, `ui.ts`). Change a line there and every page, the schema and llms.txt follow.

## Albanian: lines I am least sure of

| Where | Line | Question |
|---|---|---|
| Hero H1 | "Vendi juaj, në hartë." | Does the comma read naturally, or is "Vendi juaj në hartë." better? |
| Plan plate label | "Kopja e planit · ilustrim" | Is "Kopja e planit" the term people know from the cadastre office? (I believe so.) |
| Services | "citime lokale" | Direct translation of "local citations". Is "listime lokale" or "regjistrime në drejtori" clearer for owners? |
| Services | "SEO teknik, on-page dhe off-page" | English terms kept on purpose (common in Kosovo marketing). OK? |
| Leak scene | "Klientët ecin." / "Ju dilni në hartë." | Natural enough as short scene captions? |
| Calculator | "Sa kërkime bëhen klientë" | Clear, or "Sa prej kërkimeve kthehen në klientë"? |
| Plans | "Baza", "Rritja", "Kudo", "Atelier" | Plan names. "Kudo" = everywhere (Maps, Google, AI). |
| About | "Flisni drejtpërdrejt me personin që e bën punën." | Tone OK? |
| Free check | "Përgatitni mesazhin" (submit button) | Clear that the next step is sending it on WhatsApp? |

## German: please have every line checked

German is new in this build. Points to look at first:
- "im Kosovo" vs "in Kosovo": I used "im Kosovo" (common in DE/CH/AT).
- Plan names: "Basis", "Wachstum", "Überall", "Atelier".
- "lokale Einträge" for local citations.
- "Kostenloser Local-SEO-Check" (title of the free-check page).
- Rafuna Consulting is described as "Buchhaltungs- und Steuerbüro".

## Facts I chose for you (change any in `src/data/plans.ts`)

- Premium plan €1,000 (not €1,200), 3-month minimum, then month to month.
- One-time setup €150 when a client has no Google Business Profile.
- Websites "from €500", one-time.
- Prices are shown without a VAT note. Add one if you are VAT-registered.
- Website delivery "usually 2 to 4 weeks" (services → websites → timeline).
- Plan "Kudo" includes a dated monthly test of what ChatGPT, Gemini and Perplexity answer about the client's service.

## New in the November 2026 redesign

| Where | Line | Question |
|---|---|---|
| Home H1 | "Më lart në Google. Më shumë klientë." | The owner's own phrase. Keep as is? |
| Home climb | "Sot: i shtati", "Një faqe që përgjigjet", "I njëjti emër kudo" | Natural as short step titles? |
| Home statement | "Puna jonë është që ai emër të jetë i juaji." | Reads well? |
| Close | "Le të shohim ku jeni sot." | Tone OK? |
| Blog | 100 Albanian articles in `src/content/blog/sq/` | Read a handful before launch, especially the industry guides (dentists, lawyers, clinics, pharmacies). |

The 20 German articles in `src/content/blog/de/` need a native check before launch, like the rest of the German pages.
