import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../data/site';

export type Post = CollectionEntry<'blog'> & { lang: Lang; slug: string; minutes: number; path: string; scheduled: boolean };
export type Topic = CollectionEntry<'blog'>['data']['topic'];

// Topic hubs: every article belongs to one; each hub is its own page.
export const topics: Record<Topic, { slug: Record<Lang, string>; name: Record<Lang, string>; intro: Record<Lang, string> }> = {
  seo: {
    slug: { sq: 'si-funksionon-seo', en: 'how-seo-works', de: 'wie-seo-funktioniert' },
    name: { sq: 'Si funksionon SEO', en: 'How SEO works', de: 'Wie SEO funktioniert' },
    intro: {
      sq: 'Çka është SEO lokal, sa kushton, sa zgjat dhe si të zgjidhni kë ta punësoni.',
      en: 'What local SEO is, what it costs, how long it takes and how to choose who to hire.',
      de: 'Was lokales SEO ist, was es kostet, wie lange es dauert und wen Sie beauftragen sollten.',
    },
  },
  maps: {
    slug: { sq: 'google-maps', en: 'google-maps', de: 'google-maps' },
    name: { sq: 'Google Maps dhe profili', en: 'Google Maps and your profile', de: 'Google Maps und Ihr Profil' },
    intro: {
      sq: 'Google Business Profile hap pas hapi: krijimi, verifikimi, kategoritë, fotot dhe renditja në hartë.',
      en: 'Google Business Profile step by step: setup, verification, categories, photos and ranking on the map.',
      de: 'Das Google-Unternehmensprofil Schritt für Schritt: Einrichtung, Bestätigung, Kategorien, Fotos und Ranking.',
    },
  },
  reviews: {
    slug: { sq: 'vleresime', en: 'reviews', de: 'bewertungen' },
    name: { sq: 'Vlerësimet', en: 'Reviews', de: 'Bewertungen' },
    intro: {
      sq: 'Si të merrni vlerësime të vërteta në Google, si t’u përgjigjeni dhe çka nuk lejohet.',
      en: 'How to get real Google reviews from your customers, how to reply to them and what Google does not allow.',
      de: 'Wie Sie echte Google-Bewertungen erhalten, wie Sie antworten und was nicht erlaubt ist.',
    },
  },
  local: {
    slug: { sq: 'seo-lokal', en: 'local-seo', de: 'lokales-seo' },
    name: { sq: 'SEO lokal në praktikë', en: 'Local SEO in practice', de: 'Lokales SEO in der Praxis' },
    intro: {
      sq: 'Emri, adresa dhe telefoni kudo njësoj, citimet, faqet e shërbimeve dhe lidhjet lokale.',
      en: 'Consistent name, address and phone, citations, service pages and local links.',
      de: 'Einheitlicher Name, Adresse und Telefon, Einträge, Leistungsseiten und lokale Links.',
    },
  },
  web: {
    slug: { sq: 'faqja-e-internetit', en: 'websites', de: 'websites' },
    name: { sq: 'Faqja e internetit', en: 'Your website', de: 'Ihre Website' },
    intro: {
      sq: 'Shpejtësia, indeksimi, sitemap, fotot dhe faqja e kontaktit: pjesa teknike, me fjalë të thjeshta.',
      en: 'Speed, indexing, sitemaps, images and the contact page: the technical part, in plain words.',
      de: 'Geschwindigkeit, Indexierung, Sitemap, Bilder und Kontaktseite: das Technische, einfach erklärt.',
    },
  },
  ai: {
    slug: { sq: 'kerkimi-me-ai', en: 'ai-search', de: 'ki-suche' },
    name: { sq: 'Kërkimi me AI', en: 'AI search', de: 'KI-Suche' },
    intro: {
      sq: 'ChatGPT, Gemini, Perplexity dhe Google AI Overviews: si i zgjedhin bizneset që përmendin.',
      en: 'ChatGPT, Gemini, Perplexity and Google AI Overviews: how they choose the businesses they mention.',
      de: 'ChatGPT, Gemini, Perplexity und Google AI Overviews: wie sie die genannten Unternehmen auswählen.',
    },
  },
  industry: {
    slug: { sq: 'sipas-biznesit', en: 'by-industry', de: 'nach-branche' },
    name: { sq: 'Sipas llojit të biznesit', en: 'By type of business', de: 'Nach Branche' },
    intro: {
      sq: 'Udhëzime të veçanta për dentistë, restorante, avokatë, auto shkolla, sallone dhe të tjerë.',
      en: 'Specific guides for dentists, restaurants, lawyers, driving schools, salons and more.',
      de: 'Eigene Leitfäden für Zahnärzte, Restaurants, Anwälte, Fahrschulen, Salons und mehr.',
    },
  },
};
export const topicOrder: Topic[] = ['seo', 'maps', 'reviews', 'local', 'ai', 'web', 'industry'];

const base: Record<Lang, string> = { sq: '/blog/', en: '/en/blog/', de: '/de/blog/' };
const topicWord: Record<Lang, string> = { sq: 'tema', en: 'topic', de: 'thema' };
export const blogPath = (lang: Lang) => base[lang];
export const postPath = (lang: Lang, slug: string) => `${base[lang]}${slug}/`;
export const topicPath = (lang: Lang, t: Topic) => `${base[lang]}${topicWord[lang]}/${topics[t].slug[lang]}/`;

// Drip publishing: production builds show only articles whose date has passed.
// `astro dev` and BLOG_ALL=1 builds show everything (scheduled ones are marked) for review.
const showAll = import.meta.env.DEV || process.env.BLOG_ALL === '1';
// BLOG_NOW=YYYY-MM-DD simulates a build on that day (used to test the publishing queue).
const now = process.env.BLOG_NOW ? new Date(`${process.env.BLOG_NOW}T23:59:59Z`) : new Date();
export const isLive = (d: Date) => d.getTime() <= now.getTime();

const words = (s: string) => (s.match(/[\p{L}\p{N}’'-]+/gu) ?? []).length;

let cache: Post[] | null = null;
export async function allPosts(): Promise<Post[]> {
  if (cache) return cache;
  const entries = await getCollection('blog');
  cache = entries
    .map((e) => {
      const [lang, ...rest] = e.id.split('/');
      const slug = rest.join('/');
      return {
        ...e,
        lang: lang as Lang,
        slug,
        minutes: Math.max(2, Math.round(words(e.body ?? '') / 200)),
        path: postPath(lang as Lang, slug),
        scheduled: !isLive(e.data.date),
      };
    })
    .filter((p) => showAll || !p.scheduled)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.data.title.localeCompare(b.data.title));
  return cache;
}

export async function postsIn(lang: Lang) {
  return (await allPosts()).filter((p) => p.lang === lang);
}

/** Language versions of one article that are live (for hreflang and the language switcher). */
export async function versionsOf(key: string) {
  return (await allPosts()).filter((p) => p.data.key === key).map((p) => ({ lang: p.lang, path: p.path }));
}

export const dateIso = (d: Date) => d.toISOString().slice(0, 10);
