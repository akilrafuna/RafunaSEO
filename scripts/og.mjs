// Draws the 1200x630 share image (WhatsApp, Instagram, Facebook) of every page: its title beside its own drawing, on the
// homepage the first frame of the film. Pages without a drawing (articles, blog lists, prices) stand on the orange street map.
// Reads dist/, writes public/og/*.jpg and dist/og/*.jpg. To include every scheduled article, build with BLOG_NOW set
// past the last publish date first. Usage: node scripts/og.mjs [--only=home] [--dist=folder]   (part of a file name; another build)
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { serve, pool } from './serve.mjs';

const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
const DIST = process.argv.find((a) => a.startsWith('--dist='))?.slice(7) ?? 'dist', { base, close } = await serve(DIST);
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const local = (u) => u.replace(/^https?:\/\/[^/]+/, base), urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => local(m[1]));
const MAP = { sq: '/kontakt/', en: '/en/contact/', de: '/de/kontakt/' };
const text = (s) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const CSS = `
  * { transition: none !important }
  html { scrollbar-width: none }
  .site-header { position: absolute !important; translate: none !important; background: none !important }
  .desk-nav, .site-header .right, .skip, .action-bar, .crumbs, .un, .lede, .film form, .film .ask-hint, .haze, .spot b, astro-dev-toolbar { display: none !important }
  .site-header .bar { height: 104px !important; padding: 0 56px !important }
  .site-header .lockup { zoom: 1.5 }
  .film .stage, .film { height: 630px !important } .film .lay { left: 56px !important; bottom: 44px !important } .film h1 { font-size: 92px !important }
  .page-head { height: 630px !important; min-height: 0 !important; padding: 0 !important; display: grid !important; grid-template: 1fr / minmax(0, 1fr) !important }
  .page-head .ti { align-self: end; width: auto !important; max-width: none !important; margin: 0 !important; padding: 0 0 50px 56px !important }
  .page-head h1 { font-size: var(--og, 70px) !important; line-height: 0.99 !important; max-width: none !important }
  .page-head.has { grid-template-columns: minmax(0, 1fr) 560px !important; column-gap: 36px !important }
  .page-head.has .art { grid-area: 1 / 2 !important; height: 630px !important; margin: 0 !important }
  .page-head.map { --x: 985px !important; --y: 418px !important; --mw: 168px !important } .page-head.map .ti { max-width: 800px !important }`;
const jobs = new Map();
await pool(urls, 8, async (url) => {
  const html = await (await fetch(url)).text(), og = html.match(/property="og:image" content="([^"]+)"/)?.[1]; if (!og) return;
  const rel = decodeURI(new URL(og).pathname).replace(/^.*(?=\/og\/)/, ''); if ((jobs.has(rel) && !/class="film/.test(html)) || (only && !rel.includes(only))) return; // the privacy page shares the homepage's picture
  const lang = html.match(/<html[^>]* lang="([a-z]+)"/)?.[1] ?? 'sq', scene = /class="(?:page-head[^"]* (?:has|map)\b|film)/.test(html);
  jobs.set(rel, { url: scene ? url : base + MAP[lang], h1: scene ? null : text(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '') });
});
const browser = await chromium.launch({ channel: 'chrome' }), N = 4, pages = await Promise.all([...Array(N)].map(async () => { const p = await (await browser.newContext({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' })).newPage(); return { p, at: '' }; }));
// pages that share a backdrop go one after another, so it is loaded once
const list = [...jobs].sort((a, b) => a[1].url.localeCompare(b[1].url)); let n = 0, big = 0;
await pool(list, N, async ([rel, j], k) => {
  const s = pages[k]; if (s.at !== j.url) { await s.p.goto(j.url, { waitUntil: 'networkidle' }); await s.p.addStyleTag({ content: CSS }); s.at = j.url; }
  await s.p.evaluate(async ({ h1 }) => {
    const h = document.querySelector('h1'); if (h1) h.textContent = h1; const len = h.textContent.length;
    if (!document.querySelector('.film')) { const box = document.querySelector('.page-head .ti'); let px = document.querySelector('.page-head.map') ? 92 : 78; h.style.textWrap = 'balance'; h.style.overflowWrap = 'normal'; h.style.hyphens = 'manual'; do { document.documentElement.style.setProperty('--og', `${px -= 2}px`); } while (px > 40 && (h.offsetHeight > (len > 60 ? 400 : 340) || h.scrollWidth > box.clientWidth - 53)); }
    await document.fonts.ready; await Promise.all([...document.querySelectorAll('.page-head img, .film .poster img')].map((i) => i.decode().catch(() => {}))); dispatchEvent(new Event('resize')); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  }, j);
  const buf = await s.p.screenshot({ type: 'jpeg', quality: 84 }); big = Math.max(big, buf.length);
  for (const d of ['public', DIST]) { const f = path.join(d, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, buf); } n++;
});
await browser.close(); close();
console.log(`${n} share images, largest ${Math.round(big / 1024)} KB`);
