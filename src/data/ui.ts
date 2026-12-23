import type { Lang } from './site';

// Interface strings. Brand names stay untranslated (translate="no" in markup).
export const ui = {
  sq: {
    skip: 'Kalo te përmbajtja',
    nav: { services: 'Shërbimet', pricing: 'Çmimet', work: 'Puna', guide: 'Udhëzuesi', blog: 'Blog', about: 'Rreth nesh', contact: 'Kontakt' },
    menu: 'Menyja', close: 'Mbyll', language: 'Gjuha',
    whatsapp: 'WhatsApp', call: 'Telefononi', check: 'Kërkoni kontrollin falas', checkShort: 'Kontroll falas',
    updated: 'Përditësuar', from: 'nga', perMonth: 'në muaj', oneTime: 'një herë', onQuote: 'Me ofertë',
    included: 'Çka përfshihet', forWhom: 'Për kë është', timeline: 'Sa zgjat', price: 'Çmimi', faq: 'Pyetje të shpeshta',
    source: 'Burimi', checked: 'kontrolluar më', home: 'Kreu', sheet: 'Fleta', scale: 'Shkalla',
    planLabel: 'Plani', recommended: 'Rekomandimi ynë', allServices: 'Të gjitha shërbimet', readMore: 'Më shumë',
    footerTagline: 'SEO lokal për biznese në Kosovë dhe në diasporë.',
    foot: { local: 'SEO lokal dhe Google Maps', technical: 'SEO teknik', ai: 'ChatGPT dhe kërkimi me AI', reviews: 'Vlerësime në Google', websites: 'Faqe interneti', where: 'Ku punojmë', follow: 'Na ndiqni', diaspora: 'Diasporë', how: 'Vijmë te ju ose punojmë online.' },
    serviceArea: 'Zona e shërbimit', noOffice: 'Pa zyrë publike: vijmë te ju ose punojmë online.',
    languagesSpoken: 'Punojmë në shqip, anglisht dhe gjermanisht.',
    privacy: 'Privatësia', builtNote: 'Kjo faqe është ndërtuar nga ne, me Astro. Matni shpejtësinë e saj vetë.',
    externalNote: 'hapet në dritare të re',
    liveLoaded: 'Kjo faqe u shfaq', liveOn: 'në pajisjen tuaj', liveMeasured: 'matur tani',
    labScore: 'Lighthouse në celular',
  },
  en: {
    skip: 'Skip to content',
    nav: { services: 'Services', pricing: 'Pricing', work: 'Work', guide: 'Guide', blog: 'Blog', about: 'About', contact: 'Contact' },
    menu: 'Menu', close: 'Close', language: 'Language',
    whatsapp: 'WhatsApp', call: 'Call', check: 'Request the free check', checkShort: 'Free check',
    updated: 'Updated', from: 'from', perMonth: 'per month', oneTime: 'one-time', onQuote: 'On quote',
    included: 'What is included', forWhom: 'Who it is for', timeline: 'Timeline', price: 'Price', faq: 'Frequently asked questions',
    source: 'Source', checked: 'checked on', home: 'Home', sheet: 'Sheet', scale: 'Scale',
    planLabel: 'Plan', recommended: 'Our recommendation', allServices: 'All services', readMore: 'More',
    footerTagline: 'Local SEO for businesses in Kosovo and the diaspora.',
    foot: { local: 'Local SEO and Google Maps', technical: 'Technical SEO', ai: 'ChatGPT and AI search', reviews: 'Google reviews', websites: 'Websites', where: 'Where we work', follow: 'Follow us', diaspora: 'Diaspora', how: 'We come to you or work online.' },
    serviceArea: 'Service area', noOffice: 'No public office: we come to you or work online.',
    languagesSpoken: 'We work in Albanian, English and German.',
    privacy: 'Privacy', builtNote: 'We built this site ourselves, with Astro. Measure its speed yourself.',
    externalNote: 'opens in a new window',
    liveLoaded: 'This page appeared in', liveOn: 'on your device', liveMeasured: 'measured just now',
    labScore: 'Lighthouse, mobile',
  },
  de: {
    skip: 'Zum Inhalt springen',
    nav: { services: 'Leistungen', pricing: 'Preise', work: 'Referenzen', guide: 'Ratgeber', blog: 'Blog', about: 'Über uns', contact: 'Kontakt' },
    menu: 'Menü', close: 'Schließen', language: 'Sprache',
    whatsapp: 'WhatsApp', call: 'Anrufen', check: 'Kostenlosen Check anfragen', checkShort: 'Kostenloser Check',
    updated: 'Aktualisiert', from: 'ab', perMonth: 'pro Monat', oneTime: 'einmalig', onQuote: 'Auf Anfrage',
    included: 'Was enthalten ist', forWhom: 'Für wen', timeline: 'Zeitrahmen', price: 'Preis', faq: 'Häufige Fragen',
    source: 'Quelle', checked: 'geprüft am', home: 'Start', sheet: 'Blatt', scale: 'Maßstab',
    planLabel: 'Plan', recommended: 'Unsere Empfehlung', allServices: 'Alle Leistungen', readMore: 'Mehr',
    footerTagline: 'Lokales SEO für Unternehmen im Kosovo und in der Diaspora.',
    foot: { local: 'Lokales SEO und Google Maps', technical: 'Technisches SEO', ai: 'ChatGPT und KI-Suche', reviews: 'Google-Bewertungen', websites: 'Websites', where: 'Wo wir arbeiten', follow: 'Folgen Sie uns', diaspora: 'Diaspora', how: 'Wir kommen zu Ihnen oder arbeiten online.' },
    serviceArea: 'Einzugsgebiet', noOffice: 'Kein öffentliches Büro: Wir kommen zu Ihnen oder arbeiten online.',
    languagesSpoken: 'Wir arbeiten auf Albanisch, Englisch und Deutsch.',
    privacy: 'Datenschutz', builtNote: 'Diese Website haben wir selbst gebaut, mit Astro. Messen Sie ihre Geschwindigkeit selbst.',
    externalNote: 'öffnet in neuem Fenster',
    liveLoaded: 'Diese Seite erschien in', liveOn: 'auf Ihrem Gerät', liveMeasured: 'gerade gemessen',
    labScore: 'Lighthouse, mobil',
  },
} satisfies Record<Lang, unknown>;

export type UI = (typeof ui)['sq'];
export const t = (lang: Lang): UI => ui[lang] as UI;
export const langName: Record<Lang, string> = { sq: 'Shqip', en: 'English', de: 'Deutsch' };
export const htmlLang: Record<Lang, string> = { sq: 'sq', en: 'en', de: 'de' };
export const ogLocale: Record<Lang, string> = { sq: 'sq_AL', en: 'en_US', de: 'de_DE' };
