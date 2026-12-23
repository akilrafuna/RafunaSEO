// Lighthouse (mobile, simulated slow 4G and 4x slower processor) on the built site in dist/.
// Writes _research/lighthouse/*.json and a summary table. One page at a time: parallel runs would disturb each other.
// Usage: node scripts/measure.mjs [paths...]
import fs from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createRequire } from 'node:module';
import { serve } from './serve.mjs';

const run = promisify(execFile), require = createRequire(import.meta.url), rest = process.argv.slice(2);
const paths = rest.length ? rest : ['/', '/sherbimet/seo-lokal/', '/cmimet/', '/kontroll-falas/'];
const out = '_research/lighthouse'; fs.mkdirSync(out, { recursive: true });
const cli = require.resolve('lighthouse/cli/index.js'), chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const { base, close } = await serve('dist'), rows = [];
for (const p of paths) {
  const file = `${out}/${p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '_')}.json`;
  await run('node', [cli, base + p, '--quiet', '--output=json', `--output-path=${file}`, `--chrome-path=${chrome}`, '--chrome-flags=--headless=new', '--only-categories=performance,accessibility,best-practices,seo'], { timeout: 120000 }).catch((e) => { if (!fs.existsSync(file)) throw e; });
  const lh = JSON.parse(fs.readFileSync(file, 'utf8')), a = lh.audits, s = Object.fromEntries(Object.entries(lh.categories).map(([k, v]) => [k, Math.round(v.score * 100)]));
  rows.push({ page: p, perf: s.performance, a11y: s.accessibility, bp: s['best-practices'], seo: s.seo, LCP: a['largest-contentful-paint'].displayValue, CLS: a['cumulative-layout-shift'].numericValue.toFixed(3), TBT: a['total-blocking-time'].displayValue, FCP: a['first-contentful-paint'].displayValue, bytes: a['total-byte-weight'].displayValue });
  const failing = Object.values(a).filter((x) => x.score !== null && x.score < 1 && x.scoreDisplayMode === 'binary').map((x) => x.id); if (failing.length) console.log(p, 'failing:', failing.join(', '));
}
close(); console.table(rows); fs.writeFileSync(`${out}/summary.json`, JSON.stringify(rows, null, 2));
