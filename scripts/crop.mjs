// Split a tall screenshot into viewable segments. Usage: node scripts/crop.mjs <png> <outPrefix> [segH=1600] [cols=1]
// cols>1 lays several segments side by side in one image (for phone-width captures).
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const [src, prefix, segArg = '1600', colsArg = '1'] = process.argv.slice(2);
const segH = +segArg, cols = +colsArg;
const buf = fs.readFileSync(src);
const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
const url = 'data:image/png;base64,' + buf.toString('base64');
const n = Math.ceil(h / segH);
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: w * cols + (cols - 1) * 16, height: segH } });
for (let i = 0; i < n; i += cols) {
  const tiles = [];
  for (let c = 0; c < cols && i + c < n; c++) tiles.push(`<div style="width:${w}px;height:${segH}px;overflow:hidden;background:#fff"><img src="${url}" style="display:block;margin-top:${-(i + c) * segH}px"></div>`);
  await page.setContent(`<body style="margin:0;display:flex;gap:16px;background:#777">${tiles.join('')}</body>`);
  await page.waitForTimeout(150);
  const out = `${prefix}-${String(i / cols + 1).padStart(2, '0')}.png`;
  await page.screenshot({ path: out });
  console.log(path.basename(out));
}
await browser.close();
