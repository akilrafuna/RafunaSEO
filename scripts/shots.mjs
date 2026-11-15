// Full-page review captures. Usage: node scripts/shots.mjs <baseUrl> <outDir> [paths...]
// Writes <name>-390.png, <name>-390-reduced.png (storyboard), <name>-1440.png.
import fs from 'node:fs';
import { chromium } from 'playwright-core';

const [base = 'http://127.0.0.1:4322', out = '_research/shots', ...paths] = process.argv.slice(2);
const list = paths.length ? paths : ['/'];
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });

async function shoot(path, label, opts) {
  const ctx = await browser.newContext(opts.ctx);
  const page = await ctx.newPage();
  await page.goto(base + path, { waitUntil: 'networkidle' });
  // walk the page so lazy islands hydrate and scroll scenes settle, then return to the top
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 600));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
  const name = (path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replace(/\//g, '_')) + `-${label}.png`;
  await page.screenshot({ path: `${out}/${name}`, fullPage: true });
  await ctx.close();
  console.log('shot', name);
}

for (const p of list) {
  await shoot(p, '390', { ctx: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true } });
  await shoot(p, '390-reduced', { ctx: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: 'reduce' } });
  await shoot(p, '1440', { ctx: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } });
}
await browser.close();
