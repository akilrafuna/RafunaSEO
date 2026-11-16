// Runs after `astro build`. Only does something when BASE_PATH is set (e.g. "/RafunaSEO"), which the deploy
// workflow does while the site is served from https://akilrafuna.github.io/RafunaSEO/ instead of its own domain.
// Astro already prefixes its own assets (scripts, CSS, fonts, images) with the base; this script fixes the rest:
// root-relative links written in the source and the articles ("/cmimet/", "/blog/x/", "/favicon.svg"), and absolute
// URLs on the real domain (canonical, hreflang, sitemap, JSON-LD, llms.txt), so the copy on github.io is complete
// and consistent. When the domain is connected: remove SITE_URL and BASE_PATH from the workflow, nothing else.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = (process.env.BASE_PATH || '/').replace(/\/+$/, '');
if (!BASE) process.exit(0);
const SITE = (process.env.SITE_URL || 'https://rafunaseo.com').replace(/\/+$/, '');
const REAL = 'https://rafunaseo.com';
const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
const notYet = `(?!\\/|${esc(BASE.slice(1))}\\/)`; // not protocol-relative, not already prefixed

const enc = (u) => encodeURIComponent(u);
const absolute = (s) => s.replaceAll(enc(REAL + '/'), enc(SITE + BASE + '/')).replace(new RegExp(esc(REAL) + '(?=[/"\'\\s<)\\],.;:]|$)', 'g'), SITE + BASE);
const attrs = (s) => s
  .replace(new RegExp(`(\\s(?:href|src|action|poster|component-url|renderer-url|data-href)=["'])\\/${notYet}`, 'g'), `$1${BASE}/`)
  .replace(/(\ssrcset=["'])([^"']+)/g, (_, a, list) => a + list.replace(new RegExp(`(^|,\\s*)\\/${notYet}`, 'g'), `$1${BASE}/`))
  .replace(new RegExp(`(url\\(\\s*["']?)\\/${notYet}`, 'g'), `$1${BASE}/`);
const markdown = (s) => s.replace(new RegExp(`(\\]\\()\\/${notYet}`, 'g'), `$1${BASE}/`);

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

let changed = 0;
for (const file of walk(DIST)) {
  const ext = extname(file);
  if (!['.html', '.xml', '.txt', '.json', '.webmanifest', '.css'].includes(ext)) continue;
  const before = readFileSync(file, 'utf8');
  let s = absolute(before);
  if (ext === '.html' || ext === '.css') s = attrs(s);
  if (ext === '.txt') s = markdown(s);
  if (ext === '.webmanifest') s = s.replace(new RegExp(`("(?:src|start_url|scope)":\\s*")\\/${notYet}`, 'g'), `$1${BASE}/`);
  if (s !== before) { writeFileSync(file, s); changed++; }
}
console.log(`rebase: ${changed} files now point at ${SITE}${BASE}/`);
