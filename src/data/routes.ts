import { LANGS, type Lang } from './site';
import { services, type Service } from './services';

// Every URL on the site, with its native-language slug. Albanian lives at the root (x-default),
// English under /en/, German under /de/. Pages, hreflang, sitemap and llms.txt all read this table.
export type PageType = 'home' | 'services' | 'service' | 'pricing' | 'case' | 'guide' | 'blog' | 'about' | 'contact' | 'check' | 'privacy';
export type PageId = string; // 'home' | 'service:local' | ...

type Def = { id: PageId; type: PageType; path: Record<Lang, string>; updated: string; serviceId?: Service['id'] };

const base: Def[] = [
  { id: 'home', type: 'home', path: { sq: '/', en: '/en/', de: '/de/' }, updated: '2026-11-02' },
  { id: 'services', type: 'services', path: { sq: '/sherbimet/', en: '/en/services/', de: '/de/leistungen/' }, updated: '2026-11-02' },
  ...services.map((s): Def => ({
    id: `service:${s.id}`,
    type: 'service',
    serviceId: s.id,
    path: { sq: `/sherbimet/${s.slug.sq}/`, en: `/en/services/${s.slug.en}/`, de: `/de/leistungen/${s.slug.de}/` },
    updated: s.updated,
  })),
  { id: 'pricing', type: 'pricing', path: { sq: '/cmimet/', en: '/en/pricing/', de: '/de/preise/' }, updated: '2026-11-02' },
  { id: 'case:rafuna-consulting', type: 'case', path: { sq: '/punet/rafuna-consulting/', en: '/en/work/rafuna-consulting/', de: '/de/referenzen/rafuna-consulting/' }, updated: '2026-11-02' },
  { id: 'guide', type: 'guide', path: { sq: '/udhezues/google-maps-dhe-chatgpt/', en: '/en/guide/google-maps-and-chatgpt/', de: '/de/ratgeber/google-maps-und-chatgpt/' }, updated: '2026-11-02' },
  { id: 'blog', type: 'blog', path: { sq: '/blog/', en: '/en/blog/', de: '/de/blog/' }, updated: '2026-11-15' },
  { id: 'about', type: 'about', path: { sq: '/rreth-nesh/', en: '/en/about/', de: '/de/ueber-uns/' }, updated: '2026-11-02' },
  { id: 'contact', type: 'contact', path: { sq: '/kontakt/', en: '/en/contact/', de: '/de/kontakt/' }, updated: '2026-11-02' },
  { id: 'check', type: 'check', path: { sq: '/kontroll-falas/', en: '/en/free-check/', de: '/de/kostenloser-check/' }, updated: '2026-11-02' },
  { id: 'privacy', type: 'privacy', path: { sq: '/privatesia/', en: '/en/privacy/', de: '/de/datenschutz/' }, updated: '2026-11-02' },
];

export const pages = base;
export const pageById = (id: PageId) => {
  const p = base.find((b) => b.id === id);
  if (!p) throw new Error(`Unknown page id ${id}`);
  return p;
};
export const pathFor = (id: PageId, lang: Lang) => pageById(id).path[lang];
export const alternatesFor = (id: PageId) => LANGS.map((l) => ({ lang: l, path: pathFor(id, l) }));

/** Every concrete route, for getStaticPaths, the sitemap and the verification script. */
export const allRoutes = base.flatMap((p) => LANGS.map((lang) => ({ ...p, lang, href: p.path[lang] })));
