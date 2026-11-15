// Rafuna SEO logo kit generator (concept C, "Rruga").
// - Bakes the route cut into a real compound path (paper.js boolean in headless Chrome), no masks or strokes.
// - Outlines the wordmark from Archivo (variable: wght, wdth) with HarfBuzz; no live text in any master.
// Run: node brand/build-logo.mjs   (writes brand/logo/*.svg)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';
import * as hb from 'harfbuzzjs';
import wawoff2 from 'wawoff2';

const require = createRequire(import.meta.url);
const OUT = path.resolve('brand/logo');
fs.mkdirSync(OUT, { recursive: true });

// Rafuna Consulting family palette (2026-11-15): petrol ink, paper, signal orange.
export const INK = '#0A2E40';
export const FILM = '#EEF2EF';
export const ORANGE = '#F07022';
export const MUTED = '#4A6573';
export const MUTED_ON_INK = '#A9BEC7';

// Geometry (256 grid). Head: circle r72 at (128,92). Tip at (128,236): tangents meet at exactly 30° from vertical.
const PIN = 'M128 236 L65.65 128 A72 72 0 1 1 190.35 128 Z';
// The route: enters through the top of the head, swings left then right, and stops above the point.
const ROUTE = 'M128 4 C128 30 106 36 106 54 C106 72 150 70 150 90 C150 110 128 114 128 132 L128 196';
// Small-size cut for 16-32 px: one wider, calmer bend.
const ROUTE_SMALL = 'M128 2 C128 40 104 48 104 74 C104 100 128 106 128 126 L128 168';

const round = (d) => d.replace(/-?\d+\.\d+/g, (n) => String(+(+n).toFixed(2)));

// ---------- 1. bake the cuts ----------
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
await page.setContent('<!doctype html><canvas id="c" width="256" height="256"></canvas>');
await page.addScriptTag({ path: require.resolve('paper/dist/paper-core.min.js') });
await page.addScriptTag({ path: require.resolve('paperjs-offset/dist/index.umd.min.js') });
const baked = await page.evaluate(({ PIN, ROUTE, ROUTE_SMALL }) => {
  paper.setup(document.getElementById('c'));
  const bake = (pinD, routeD, w) => {
    const pin = new paper.CompoundPath(pinD);
    const route = new paper.Path(routeD);
    route.strokeWidth = w; route.strokeCap = 'round'; route.strokeJoin = 'round';
    const cut = PaperOffset.offsetStroke(route, w / 2, { cap: 'round', join: 'round' });
    const r = pin.subtract(cut);
    return r.pathData;
  };
  return {
    master: bake(PIN, ROUTE, 10),
    reversed: bake(PIN, ROUTE, 11), // light-on-dark: widen the cut ~1 unit against irradiation
    small: bake(PIN, ROUTE_SMALL, 22),
  };
}, { PIN, ROUTE, ROUTE_SMALL });
await browser.close();
for (const k of Object.keys(baked)) baked[k] = round(baked[k]);

// ---------- 2. outline the wordmark ----------
const fontFile = require.resolve('@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2');
const ttf = Buffer.from(await wawoff2.decompress(fs.readFileSync(fontFile)));
const face = new hb.Face(new hb.Blob(ttf.buffer.slice(ttf.byteOffset, ttf.byteOffset + ttf.byteLength)), 0);
const upem = face.upem;

function shapeText(text, vars, trackEm = 0) {
  const font = new hb.Font(face);
  font.setVariations(Object.entries(vars).map(([t, v]) => new hb.Variation(t, v)));
  const buf = new hb.Buffer();
  buf.addText(text); buf.guessSegmentProperties();
  hb.shape(font, buf);
  const infos = buf.getGlyphInfos(), pos = buf.getGlyphPositions();
  let x = 0; const glyphs = [];
  infos.forEach((g, i) => {
    glyphs.push({ d: font.glyphToPath(g.codepoint), x: x + pos[i].xOffset, y: pos[i].yOffset, ext: font.glyphExtents(g.codepoint) });
    x += pos[i].xAdvance + (i < infos.length - 1 ? trackEm * upem : 0);
  });
  const H = font.glyphExtents(font.glyphFromName('H') ?? 0);
  const xg = font.glyphExtents(font.glyphFromName('x') ?? 0);
  return { glyphs, width: x, capH: H ? H.yBearing : 0.7 * upem, xH: xg ? xg.yBearing : 0.53 * upem };
}

// Transform HarfBuzz y-up glyph paths into absolute SVG coordinates (no nested transforms in masters).
function place(shaped, x0, baseline, k) {
  let out = '';
  for (const g of shaped.glyphs) {
    out += g.d.replace(/([MLQCZ])([^MLQCZ]*)/g, (_, cmd, args) => {
      const n = args.trim() ? args.trim().split(/[\s,]+/).map(Number) : [];
      const pts = [];
      for (let i = 0; i < n.length; i += 2) pts.push(`${+(x0 + (n[i] + g.x) * k).toFixed(2)} ${+(baseline - (n[i + 1] + g.y) * k).toFixed(2)}`);
      return cmd + pts.join(' ');
    });
  }
  return out;
}

const RAF = shapeText('Rafuna', { wght: 650, wdth: 100 }, -0.025);
const SEO = shapeText('SEO', { wght: 450, wdth: 100 }, -0.012);

// ---------- 3. lockups ----------
// The wordmark matches the site header: "Rafuna" 650, "SEO" 450 in a quieter colour, same size, normal width.
const svg = (title, w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="title"><title id="title">${title}</title>${body}</svg>\n`;
const symG = (d, fill, dx, dy, s = 1) => `<g id="symbol" transform="translate(${+dx.toFixed(2)} ${+dy.toFixed(2)})${s !== 1 ? ` scale(${s})` : ""}"><path fill="${fill}" fill-rule="evenodd" d="${d}"/></g>`;

function horizontal(symbolD, ink, symbolFill, seoFill) {
  const sx = -40;
  const capPx = 104;
  const k = capPx / RAF.capH;
  const baseline = 182;
  const wordX = 16 + 144 + 40;
  const seoX = wordX + RAF.width * k + 0.26 * capPx;
  const w = Math.ceil(seoX + SEO.width * k + 16);
  return {
    w,
    body: `${symG(symbolD, symbolFill, sx, 0)}<g id="wordmark"><path fill="${ink}" d="${place(RAF, wordX, baseline, k)}"/><path fill="${seoFill}" d="${place(SEO, seoX, baseline, k)}"/></g>`,
  };
}

function stacked(symbolD, ink, symbolFill, seoFill) {
  const capPx = 72;
  const k = capPx / RAF.capH;
  const gap = 0.26 * capPx;
  const lineW = RAF.width * k + gap + SEO.width * k;
  const w = Math.ceil(lineW + 64);
  const symScale = 0.9;
  const symX = w / 2 - 128 * symScale, symY = 4;
  const baseline = Math.round(symY + 236 * symScale + 26 + capPx);
  const h = Math.ceil(baseline + 22);
  const x0 = (w - lineW) / 2;
  return {
    w, h,
    body: `${symG(symbolD, symbolFill, symX, symY, symScale)}<g id="wordmark"><path fill="${ink}" d="${place(RAF, x0, baseline, k)}"/><path fill="${seoFill}" d="${place(SEO, x0 + RAF.width * k + gap, baseline, k)}"/></g>`,
  };
}

const files = {};
files['rafuna-seo-symbol.svg'] = svg('Rafuna SEO', 256, 256, `<path fill="${ORANGE}" fill-rule="evenodd" d="${baked.master}"/>`);
files['rafuna-seo-symbol-ink.svg'] = svg('Rafuna SEO', 256, 256, `<path fill="${INK}" fill-rule="evenodd" d="${baked.master}"/>`);
files['rafuna-seo-symbol-reversed.svg'] = svg('Rafuna SEO', 256, 256, `<path fill="${FILM}" fill-rule="evenodd" d="${baked.reversed}"/>`);
files['rafuna-seo-symbol-small.svg'] = svg('Rafuna SEO', 256, 256, `<path fill="${ORANGE}" fill-rule="evenodd" d="${baked.small}"/>`);
const hz = horizontal(baked.master, INK, ORANGE, MUTED);
const hzi = horizontal(baked.master, INK, INK, INK);
const hzr = horizontal(baked.master, FILM, ORANGE, MUTED_ON_INK);
files['rafuna-seo-horizontal.svg'] = svg('Rafuna SEO', hz.w, 256, hz.body);
files['rafuna-seo-horizontal-one-colour.svg'] = svg('Rafuna SEO', hzi.w, 256, hzi.body);
files['rafuna-seo-horizontal-reversed.svg'] = svg('Rafuna SEO', hzr.w, 256, hzr.body);
const st = stacked(baked.master, INK, ORANGE, MUTED), str = stacked(baked.master, FILM, ORANGE, MUTED_ON_INK);
files['rafuna-seo-stacked.svg'] = svg('Rafuna SEO', st.w, st.h, st.body);
files['rafuna-seo-stacked-reversed.svg'] = svg('Rafuna SEO', str.w, str.h, str.body);
files['favicon.svg'] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><title>Rafuna SEO</title><style>path{fill:${ORANGE}}</style><path fill-rule="evenodd" d="${baked.small}"/></svg>\n`;

for (const f of fs.readdirSync(OUT)) if (f.endsWith('.svg') && /brass/.test(f)) fs.rmSync(path.join(OUT, f));
for (const [name, content] of Object.entries(files)) fs.writeFileSync(path.join(OUT, name), content);
fs.writeFileSync(path.join(OUT, 'geometry.json'), JSON.stringify({ INK, FILM, ORANGE, MUTED, PIN, ROUTE, ROUTE_SMALL, baked }, null, 2));
console.log('wrote', Object.keys(files).join(', '));
