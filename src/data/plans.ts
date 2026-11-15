import type { Lang } from './site';

// Prices chosen with the owner ("you pick best for Kosovo", 2026-11-02). Monthly, in EUR, shown as final prices.
export type Plan = {
  id: 'baza' | 'rritja' | 'kudo' | 'atelier';
  nr: string;
  name: Record<Lang, string>;
  price: number | null; // null = on quote
  featured?: boolean;
  summary: Record<Lang, string>;
  includes: Record<Lang, string[]>;
};

export const plans: Plan[] = [
  {
    id: 'baza',
    nr: '01',
    name: { sq: 'Baza', en: 'Base', de: 'Basis' },
    price: 300,
    summary: {
      sq: 'Profili juaj në Google, i rregulluar dhe i mbajtur gjallë.',
      en: 'Your Google profile, fixed and kept alive.',
      de: 'Ihr Google-Profil, korrigiert und lebendig gehalten.',
    },
    includes: {
      sq: [
        'Kontroll dhe optimizim i plotë i Google Business Profile: kategoritë, shërbimet, përshkrimi, orari, fotot',
        'Postime në profil çdo muaj',
        'Emri, adresa dhe telefoni të njëjtë në faqe, Instagram dhe Facebook',
        'Raport mujor me pamje ekrani: çka bëmë dhe çka ndryshoi',
        'Komunikim i drejtpërdrejtë në WhatsApp',
      ],
      en: [
        'Full Google Business Profile check and optimisation: categories, services, description, hours, photos',
        'Monthly posts on your profile',
        'Name, address and phone made identical on your site, Instagram and Facebook',
        'Monthly report with screenshots: what we did and what changed',
        'Direct contact on WhatsApp',
      ],
      de: [
        'Vollständige Prüfung und Optimierung Ihres Google-Unternehmensprofils: Kategorien, Leistungen, Beschreibung, Öffnungszeiten, Fotos',
        'Monatliche Beiträge in Ihrem Profil',
        'Name, Adresse und Telefonnummer einheitlich auf Website, Instagram und Facebook',
        'Monatlicher Bericht mit Screenshots: was wir getan haben und was sich verändert hat',
        'Direkter Kontakt per WhatsApp',
      ],
    },
  },
  {
    id: 'rritja',
    nr: '02',
    name: { sq: 'Rritja', en: 'Growth', de: 'Wachstum' },
    price: 600,
    featured: true,
    summary: {
      sq: 'Profili, faqja dhe vlerësimet, që të fitoni lagjen tuaj.',
      en: 'Profile, website and reviews, to win your neighbourhood.',
      de: 'Profil, Website und Bewertungen, um Ihr Viertel zu gewinnen.',
    },
    includes: {
      sq: [
        'Gjithçka nga Baza',
        'SEO on-page: tituj, tekste dhe schema për çdo shërbim që ofroni',
        'SEO teknik: shpejtësia në telefon, indeksimi, gabimet',
        'Off-page: lidhje dhe përmendje nga faqe lokale',
        'Strategji vlerësimesh: kartela me kod QR dhe mesazhe gati për klientët',
        'Citime lokale: listime të sakta në drejtori, Bing Places dhe Apple Maps',
      ],
      en: [
        'Everything in Base',
        'On-page SEO: titles, copy and schema for every service you offer',
        'Technical SEO: mobile speed, indexing, errors',
        'Off-page: links and mentions from local websites',
        'Review strategy: QR cards and ready-to-send messages for your customers',
        'Local citations: accurate listings in directories, Bing Places and Apple Maps',
      ],
      de: [
        'Alles aus Basis',
        'On-Page-SEO: Titel, Texte und Schema für jede Ihrer Leistungen',
        'Technisches SEO: Ladezeit auf dem Handy, Indexierung, Fehler',
        'Off-Page: Links und Erwähnungen auf lokalen Websites',
        'Bewertungsstrategie: QR-Karten und fertige Nachrichten für Ihre Kunden',
        'Lokale Einträge: korrekte Angaben in Verzeichnissen, Bing Places und Apple Maps',
      ],
    },
  },
  {
    id: 'kudo',
    nr: '03',
    name: { sq: 'Kudo', en: 'Everywhere', de: 'Überall' },
    price: 1000,
    summary: {
      sq: 'Në Maps, në Google dhe në përgjigjet e AI-së.',
      en: 'On Maps, on Google and in AI answers.',
      de: 'Auf Maps, bei Google und in KI-Antworten.',
    },
    includes: {
      sq: [
        'Gjithçka nga Rritja',
        'Optimizim për ChatGPT, Gemini, Perplexity dhe AI Overviews',
        'Fakte të qarta dhe të njëjta kudo ku AI lexon për ju',
        'Përgjigje të shkurtra në faqen tuaj, që AI mund t’i citojë',
        'Test mujor: pyesim mjetet e AI-së dhe ju dërgojmë përgjigjet me datë',
      ],
      en: [
        'Everything in Growth',
        'Optimisation for ChatGPT, Gemini, Perplexity and AI Overviews',
        'Clear facts, identical everywhere AI reads about you',
        'Short answers on your site that AI can quote',
        'Monthly test: we ask the AI tools and send you the dated answers',
      ],
      de: [
        'Alles aus Wachstum',
        'Optimierung für ChatGPT, Gemini, Perplexity und AI Overviews',
        'Klare Fakten, überall gleich, wo KI über Sie liest',
        'Kurze Antworten auf Ihrer Website, die KI zitieren kann',
        'Monatlicher Test: Wir fragen die KI-Tools und schicken Ihnen die Antworten mit Datum',
      ],
    },
  },
  {
    id: 'atelier',
    nr: '04',
    name: { sq: 'Atelier', en: 'Atelier', de: 'Atelier' },
    price: null,
    summary: {
      sq: 'Plan i ndërtuar sipas jush.',
      en: 'A plan built around you.',
      de: 'Ein Plan nach Maß.',
    },
    includes: {
      sq: ['Për biznese me disa lokacione, klinika që synojnë diasporën ose projekte në tri gjuhë'],
      en: ['For businesses with several locations, clinics that serve the diaspora, or projects in three languages'],
      de: ['Für Unternehmen mit mehreren Standorten, Praxen mit Patienten aus der Diaspora oder Projekte in drei Sprachen'],
    },
  },
];

export const terms = {
  minimumMonths: 3,
  setupFee: 150,
  websiteFrom: 500,
  text: {
    minimum: {
      sq: 'Minimumi 3 muaj, pastaj muaj pas muaji. SEO lokal ka nevojë për kohë që të duket.',
      en: 'Minimum 3 months, then month to month. Local SEO needs time to show.',
      de: 'Mindestens 3 Monate, danach monatlich kündbar. Lokales SEO braucht Zeit, bis es wirkt.',
    },
    setup: {
      sq: 'Nëse nuk keni ende profil në Google: një pagesë e vetme për krijimin dhe verifikimin.',
      en: 'No Google profile yet: a one-time fee to create and verify it.',
      de: 'Noch kein Google-Profil: einmalige Gebühr für Erstellung und Verifizierung.',
    },
    website: {
      sq: 'Faqe interneti e re ose e rindërtuar: me ofertë të veçantë, nga',
      en: 'New or rebuilt website: quoted separately, from',
      de: 'Neue oder neu gebaute Website: separates Angebot, ab',
    },
    onQuote: { sq: 'Me ofertë', en: 'On quote', de: 'Auf Anfrage' },
    oneTime: { sq: 'një herë', en: 'one-time', de: 'einmalig' },
  } as Record<string, Record<Lang, string>>,
} as const;
