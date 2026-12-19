// Single source of truth for firm facts. Pages, JSON-LD, sitemap and llms.txt read from here.
// Every value is either confirmed by the owner (2026-11-02) or deliberately null until confirmed.

export type Lang = 'sq' | 'en' | 'de';
export const LANGS: Lang[] = ['sq', 'en', 'de'];
export const DEFAULT_LANG: Lang = 'sq';

export const site = {
  name: 'Rafuna SEO',
  url: 'https://rafunaseo.com',
  founder: {
    name: 'Akil Rafuna',
    role: { sq: 'Themelues', en: 'Founder', de: 'Gründer' } as Record<Lang, string>,
  },
  phone: '+38344114055',
  phoneDisplay: '+383 44 114 055',
  whatsappNumber: '38344114055',
  email: 'rafunaseo@gmail.com',
  instagram: 'https://www.instagram.com/rafunaseo/',
  instagramHandle: '@rafunaseo',
  tiktok: 'https://www.tiktok.com/@rafunaseo',
  tiktokHandle: '@rafunaseo',
  // Real profiles only. Google Business Profile and Bing Places do not exist yet; add them here when they do.
  sameAs: ['https://www.instagram.com/rafunaseo/', 'https://www.tiktok.com/@rafunaseo'],
  // Service-area business with no public office: country only, no street, no map pin.
  addressCountry: 'XK',
  // Not confirmed yet: kept null so nothing invents them. Fill in and the footer, contact page and schema update.
  openingHours: null as null | { days: string[]; opens: string; closes: string }[],
  foundingYear: null as null | number,
  vatRegistered: null as null | boolean,
  languagesSpoken: ['sq', 'en', 'de'],
  logo: '/brand/rafuna-seo-symbol.svg',
  logoPng: '/icon-512.png',
};

// Where we work. Cities are the larger Kosovo municipalities; diaspora = German-speaking countries.
export const areaServed = {
  country: { sq: 'Kosovë', en: 'Kosovo', de: 'Kosovo' } as Record<Lang, string>,
  cities: ['Prishtinë', 'Prizren', 'Pejë', 'Gjakovë', 'Ferizaj', 'Gjilan', 'Mitrovicë'],
  diaspora: [
    { code: 'DE', sq: 'Gjermani', en: 'Germany', de: 'Deutschland' },
    { code: 'CH', sq: 'Zvicër', en: 'Switzerland', de: 'Schweiz' },
    { code: 'AT', sq: 'Austri', en: 'Austria', de: 'Österreich' },
  ],
};

export const whatsappText: Record<Lang, string> = {
  sq: 'Përshëndetje Rafuna SEO, dua të di si mund të më gjejnë më shumë klientë në Google Maps.',
  en: 'Hello Rafuna SEO, I would like to know how more customers can find my business on Google Maps.',
  de: 'Hallo Rafuna SEO, ich möchte wissen, wie mehr Kunden mein Unternehmen auf Google Maps finden.',
};

export const waLink = (lang: Lang, text = whatsappText[lang]) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
export const telLink = `tel:${site.phone}`;
export const mailLink = `mailto:${site.email}`;

// Lab measurements of this site, recorded by our own Lighthouse runs on the production build.
// Filled in by scripts/measure.mjs; shown with date and a link so anyone can re-run them.
export { measured } from './measured';
