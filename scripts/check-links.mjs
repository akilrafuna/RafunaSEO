// Checks every internal link in dist/: each href="/..." must resolve to a built file.
// Run after a build. With the publishing queue, build with BLOG_NOW=<date> to test a given day.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(import.meta.dirname, '..', 'dist');
const files = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') && files.push(path.join(d, e.name))));
walk(dist);
const exists = (href) => {
  const p = decodeURI(href.split('#')[0].split('?')[0]);
  if (!p || p === '/') return fs.existsSync(path.join(dist, 'index.html'));
  const f = path.join(dist, p);
  return fs.existsSync(f) && fs.statSync(f).isFile() ? true : fs.existsSync(path.join(f, 'index.html'));
};
const broken = new Map();
let count = 0;
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  for (const m of html.matchAll(/href="(\/[^"/][^"]*|\/)"/g)) {
    count++;
    if (!exists(m[1])) {
      const from = '/' + path.relative(dist, f).split(path.sep).join('/').replace(/index\.html$/, '');
      broken.set(`${m[1]}  <-  ${from}`, true);
    }
  }
}
console.log(`${files.length} pages, ${count} internal links, ${broken.size} broken`);
[...broken.keys()].slice(0, 40).forEach((b) => console.log('  ' + b));
process.exitCode = broken.size ? 1 : 0;
