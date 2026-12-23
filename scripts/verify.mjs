// Acceptance checks on every built page in dist/:
// one H1, canonical, hreflang sq/en/de + x-default (reciprocal), valid JSON-LD @graph, title <= 65 and
// description <= 160 characters, absolute og:image under 300 KB, and no horizontal overflow at 320, 360 and 390 px.
// Usage: node scripts/verify.mjs   (after a build)
import fs from 'node:fs';
import { chromium } from 'playwright-core';
import { serve, pool } from './serve.mjs';

const { base, close } = await serve('dist');
const SITE = 'https://rafunaseo.com';
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const rows = [];
const fail = [];
const hreflangMap = new Map();

const browser = await chromium.launch({ channel: 'chrome' });
const contexts = Object.fromEntries(
  await Promise.all([320, 360, 390].map(async (w) => [w, await browser.newContext({ viewport: { width: w, height: 800 }, isMobile: true, hasTouch: true })])),
);

await pool(urls, 6, async (abs) => {
  const local = abs.replace(SITE, base);
  const html = await (await fetch(local)).text();
  const problems = [];
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const alts = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]);
  const og = html.match(/property="og:image" content="([^"]+)"/)?.[1] ?? '';
  const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
  const tLen = [...decode(title)].length, dLen = [...decode(desc)].length;

  if (h1s !== 1) problems.push(`h1 count ${h1s}`);
  if (canonical !== abs) problems.push(`canonical ${canonical}`);
  if (tLen > 65 || tLen < 10) problems.push(`title length ${tLen}`);
  if (dLen > 160 || dLen < 70) problems.push(`description length ${dLen}`);
  // Single-language pages (most blog articles) carry no hreflang. Pages with language versions need self + x-default.
  const selfLang = html.match(/<html lang="([a-z]+)"/)?.[1];
  if (alts.length) {
    if (!alts.some(([h]) => h === selfLang)) problems.push(`missing self hreflang ${selfLang}`);
    if (!alts.some(([h]) => h === 'x-default') && alts.some(([h]) => h === 'sq')) problems.push('missing hreflang x-default');
  } else {
    // Only blog articles may be single-language; every other page exists in sq, en and de.
    const isArticle = /\/blog\/[^/]+\/$/.test(new URL(abs).pathname);
    if (!isArticle) problems.push('missing hreflang');
  }
  hreflangMap.set(abs, alts);
  if (!og.startsWith('https://')) problems.push('og:image not absolute');
  else {
    const file = 'dist' + og.replace(SITE, '');
    if (!fs.existsSync(file)) problems.push(`og:image missing ${file}`);
    else if (fs.statSync(file).size > 300 * 1024) problems.push('og:image over 300 KB');
  }
  // JSON-LD: parses, has @graph, every @id reference resolves inside the graph or to a known site node
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (ld.length !== 1) problems.push(`json-ld blocks ${ld.length}`);
  try {
    const g = JSON.parse(ld[0][1]);
    if (!Array.isArray(g['@graph'])) problems.push('json-ld without @graph');
    const ids = new Set(g['@graph'].map((n) => n['@id']).filter(Boolean));
    const walk = (o) => { if (!o || typeof o !== 'object') return; for (const [k, v] of Object.entries(o)) { if (k === '@id' && typeof v === 'string' && Object.keys(o).length === 1 && !ids.has(v)) problems.push(`dangling @id ${v}`); walk(v); } };
    g['@graph'].forEach((n) => Object.values(n).forEach(walk));
  } catch (e) { problems.push('json-ld invalid: ' + e.message); }

  // overflow at 320, 360 and 390
  for (const w of [320, 360, 390]) {
    const p = await contexts[w].newPage();
    await p.goto(local, { waitUntil: 'load' });
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (ov > 0) problems.push(`overflow ${ov}px at ${w}`);
    await p.close();
  }
  rows.push({ url: abs.replace(SITE, ''), title: tLen, desc: dLen, h1: h1s, ok: problems.length === 0 });
  if (problems.length) fail.push(`${abs.replace(SITE, '')}: ${problems.join('; ')}`);
});

// hreflang reciprocity: every alternate must point back
for (const [url, alts] of hreflangMap) {
  for (const [lang, href] of alts) {
    if (lang === 'x-default') continue;
    const back = hreflangMap.get(href);
    if (!back) fail.push(`${url}: hreflang ${lang} -> ${href} not in sitemap`);
    else if (!back.some(([, h]) => h === url)) fail.push(`${href}: does not link back to ${url}`);
  }
}
await browser.close(); close();

rows.sort((x, y) => x.url.localeCompare(y.url)); if (process.argv.includes('--table')) console.table(rows);
console.log(`\n${urls.length} pages checked, ${fail.length} problem(s)`);
fail.forEach((f) => console.log(' x ' + f));
fs.mkdirSync('_research', { recursive: true });
fs.writeFileSync('_research/verify-report.json', JSON.stringify({ date: new Date().toISOString(), pages: rows, problems: fail }, null, 2));
process.exit(fail.length ? 1 : 0);
