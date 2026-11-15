// Renders one 1200x630 Open Graph PNG per og:image path found in the built site (run against `astro preview`).
// Each page already declares its og:image path; this script draws that file from the page's own H1.
// To include every scheduled article, build with BLOG_NOW set past the last publish date first.
// Usage: node scripts/og.mjs [baseUrl=http://127.0.0.1:4322] [--only=blog]
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const base = process.argv.find((a) => a.startsWith('http')) || 'http://127.0.0.1:4322';
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
const outDirs = ['public', 'dist'];

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace('https://rafunaseo.com', base));

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

// Borrow the font faces and the mark from the built home page.
await page.goto(`${base}/`, { waitUntil: 'networkidle' });
const kit = await page.evaluate(() => ({
  fonts: [...document.querySelectorAll('style')].map((s) => s.textContent).filter((t) => t.includes('@font-face') || t.includes('--font-display')).join('\n'),
  mark: document.querySelector('.lockup svg')?.outerHTML ?? '',
}));

const copy = {
  sq: { tag: 'Agjenci SEO lokale në Kosovë', you: 'Biznesi juaj', q: 'dentist në Prishtinë', others: ['Klinika A', 'Klinika B', 'Klinika C'], blog: 'Blog' },
  en: { tag: 'Local SEO agency in Kosovo', you: 'Your business', q: 'dentist in Prishtina', others: ['Clinic A', 'Clinic B', 'Clinic C'], blog: 'Blog' },
  de: { tag: 'Agentur für lokales SEO im Kosovo', you: 'Ihr Unternehmen', q: 'Zahnarzt Prishtina', others: ['Praxis A', 'Praxis B', 'Praxis C'], blog: 'Blog' },
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const seen = new Set();
let n = 0;
for (const url of urls) {
  const html = await (await fetch(url)).text();
  const og = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  if (!og || seen.has(og)) continue;
  seen.add(og);
  const rel = new URL(og).pathname;
  if (only === 'blog' && !rel.includes('/og/blog')) continue;
  const lang = html.match(/<html lang="([a-z]+)"/)?.[1] ?? 'sq';
  const c = copy[lang] ?? copy.sq;
  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '')
    .replace(/<span class="sub[^"]*"[^>]*>[\s\S]*?<\/span>/, '')
    .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const isPost = rel.includes('/og/blog/');
  const topic = isPost ? (html.match(/<nav class="crumbs"[\s\S]*?<\/nav>/)?.[0].match(/<a [^>]*>([^<]+)<\/a>/g)?.at(-1)?.replace(/<[^>]+>/g, '') ?? '') : '';
  const size = h1.length > 78 ? 50 : h1.length > 56 ? 58 : h1.length > 34 ? 68 : 80;
  const rows = [c.you, ...c.others].map((name, i) => `<div class="row${i === 0 ? ' you' : ''}"><span class="n">${i + 1}</span><span class="nm">${esc(name)}</span></div>`).join('');
  const doc = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><base href="${base}/"><style>${kit.fonts}</style>
  <style>
    html,body{margin:0;width:1200px;height:630px;overflow:hidden;background:#EEF2EF;color:#0A2E40;font-family:var(--font-display),Arial,sans-serif}
    .og{width:1200px;height:630px;display:grid;grid-template-columns:744px 456px}
    .l{padding:52px 48px 46px 60px;display:flex;flex-direction:column}
    .brand{display:flex;align-items:center;gap:10px;font-weight:650;font-size:28px;letter-spacing:-0.025em}
    .brand span span{font-weight:450;color:#4A6573}
    .brand svg{height:38px;width:auto}
    .brand svg path{fill:#F07022}
    .kick{margin-top:auto;font-size:20px;font-weight:550;color:#A64A0E}
    h1{margin:14px 0 0;font-size:${size}px;line-height:1.0;font-weight:620;letter-spacing:-0.035em;text-wrap:balance}
    .foot{display:flex;justify-content:space-between;margin-top:30px;padding-top:16px;border-top:1.5px solid #0A2E40;font-size:19px;font-weight:550}
    .foot span:last-child{color:#4A6573;font-weight:500}
    .r{background:#0A2E40;display:grid;place-items:center}
    .card{width:356px;background:#F7F9F7;border-radius:14px;padding:12px 12px 16px;box-shadow:0 24px 50px -20px rgba(0,0,0,.5)}
    .q{height:44px;border-radius:999px;background:#EEF2EF;display:flex;align-items:center;padding:0 16px;font-size:17px;font-weight:500;color:#0A2E40}
    .row{display:flex;align-items:center;gap:12px;height:52px;margin-top:8px;padding:0 14px;border-radius:8px;border:1.5px solid transparent;font-size:19px;font-weight:600}
    .row .n{width:16px;color:#4A6573;font-size:16px}
    .row.you{background:#FCE3D2;border-color:#F07022}
    .row.you .n{color:#A64A0E}
  </style></head><body>
  <div class="og"><div class="l">
    <div class="brand">${kit.mark}<span>Rafuna <span>SEO</span></span></div>
    ${isPost && topic ? `<div class="kick">${esc(c.blog)} · ${esc(topic)}</div>` : '<div class="kick" style="visibility:hidden">.</div>'}
    <h1>${esc(h1)}</h1>
    <div class="foot"><span>rafunaseo.com</span><span>${esc(c.tag)}</span></div>
  </div><div class="r"><div class="card"><div class="q">${esc(c.q)}</div>${rows}</div></div></div></body></html>`;
  await page.setContent(doc, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.screenshot({ type: 'png' });
  for (const d of outDirs) {
    const f = path.join(d, rel);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, buf);
  }
  n++;
}
await browser.close();
console.log(`${n} OG images written to public/og and dist/og`);
