// Lighthouse (mobile, simulated slow 4G + 4x CPU) on the production build served by `astro preview`.
// Writes _research/lighthouse/*.json, a summary table, and src/data/measured.ts from the home page run.
// Usage: node scripts/measure.mjs [baseUrl=http://127.0.0.1:4322] [paths...]
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const [base = 'http://127.0.0.1:4322', ...rest] = process.argv.slice(2);
const paths = rest.length ? rest : ['/', '/en/', '/de/', '/sherbimet/seo-lokal/', '/kontroll-falas/', '/udhezues/google-maps-dhe-chatgpt/', '/punet/rafuna-consulting/'];
const out = '_research/lighthouse';
fs.mkdirSync(out, { recursive: true });
const cli = require.resolve('lighthouse/cli/index.js');
const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const rows = [];
let home = null;

for (const p of paths) {
  const name = p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '_');
  const file = `${out}/${name}.json`;
  execFileSync('node', [cli, base + p, '--quiet', '--output=json', `--output-path=${file}`, `--chrome-path=${chrome}`, '--chrome-flags=--headless=new', '--only-categories=performance,accessibility,best-practices,seo'], { stdio: 'ignore', timeout: 300000 });
  const lh = JSON.parse(fs.readFileSync(file, 'utf8'));
  const s = Object.fromEntries(Object.entries(lh.categories).map(([k, v]) => [k, Math.round(v.score * 100)]));
  const a = lh.audits;
  const row = { page: p, perf: s.performance, a11y: s.accessibility, bp: s['best-practices'], seo: s.seo, LCP: a['largest-contentful-paint'].displayValue, CLS: a['cumulative-layout-shift'].numericValue.toFixed(3), TBT: a['total-blocking-time'].displayValue, FCP: a['first-contentful-paint'].displayValue, bytes: a['total-byte-weight'].displayValue };
  rows.push(row);
  const failing = Object.values(a).filter((x) => x.score !== null && x.score < 1 && x.scoreDisplayMode === 'binary').map((x) => x.id);
  if (failing.length) console.log(p, 'failing binary audits:', failing.join(', '));
  if (p === '/') home = { lh, s, a };
}
console.table(rows);
fs.writeFileSync(`${out}/summary.json`, JSON.stringify(rows, null, 2));

if (home) {
  const m = {
    date: home.lh.fetchTime.slice(0, 10),
    tool: `Lighthouse ${home.lh.lighthouseVersion}, mobile, simulated slow 4G`,
    performance: home.s.performance,
    accessibility: home.s.accessibility,
    bestPractices: home.s['best-practices'],
    seo: home.s.seo,
    lcpMs: Math.round(home.a['largest-contentful-paint'].numericValue),
    cls: Number(home.a['cumulative-layout-shift'].numericValue.toFixed(3)),
  };
  fs.writeFileSync('src/data/measured.ts', `// Written by scripts/measure.mjs after a Lighthouse mobile run on the production build (astro preview).
// null = not measured yet; the UI then hides the lab figures instead of guessing.
export const measured = ${JSON.stringify(m, null, 2)} as null | {
  date: string;
  tool: string;
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  lcpMs: number;
  cls: number;
};
`);
  console.log('measured.ts updated', m);
}
