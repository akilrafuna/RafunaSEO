import type { APIRoute } from 'astro';
import { pages } from '../data/routes';
import { LANGS, type Lang } from '../data/site';
import { absolute } from '../lib/seo';
import { allPosts, topicOrder, topicPath, dateIso } from '../lib/blog';

// Every URL, with its language alternates and the real date its content last changed.
// Blog articles list only the language versions that are live.
type Entry = { loc: string; lastmod: string; alts: { lang: Lang; path: string }[] };

const render = (e: Entry) => {
  const alts = e.alts.length > 1
    ? [...e.alts.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${absolute(a.path)}"/>`),
       ...(e.alts.some((a) => a.lang === 'sq') ? [`    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(e.alts.find((a) => a.lang === 'sq')!.path)}"/>`] : [])].join('\n') + '\n'
    : '';
  return `  <url>\n    <loc>${absolute(e.loc)}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n${alts}  </url>`;
};

export const GET: APIRoute = async () => {
  const posts = await allPosts();
  const live = posts.filter((p) => !p.scheduled);
  const newest = (lang: Lang) => live.filter((p) => p.lang === lang).map((p) => dateIso(p.data.updated ?? p.data.date)).sort().at(-1);

  const entries: Entry[] = pages.flatMap((p) =>
    LANGS.map((lang) => ({
      loc: p.path[lang],
      lastmod: p.id === 'blog' ? (newest(lang) ?? p.updated) : p.updated,
      alts: LANGS.map((l) => ({ lang: l, path: p.path[l] })),
    })),
  );
  for (const lang of LANGS) {
    for (const t of topicOrder) {
      const inTopic = live.filter((p) => p.lang === lang && p.data.topic === t);
      if (!inTopic.length) continue;
      const alts = LANGS.filter((l) => live.some((p) => p.lang === l && p.data.topic === t)).map((l) => ({ lang: l, path: topicPath(l, t) }));
      entries.push({ loc: topicPath(lang, t), lastmod: inTopic.map((p) => dateIso(p.data.updated ?? p.data.date)).sort().at(-1)!, alts });
    }
  }
  for (const p of live) {
    const alts = live.filter((o) => o.data.key === p.data.key).map((o) => ({ lang: o.lang, path: o.path }));
    entries.push({ loc: p.path, lastmod: dateIso(p.data.updated ?? p.data.date), alts });
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.map(render).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
