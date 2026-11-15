// Splits a batch file of drafted articles into src/content/blog/<lang>/<slug>.md, adding key, topic and date from the plan.
// A batch holds blocks that start with a line "@@@ <lang> <slug>", then YAML lines (title, description, faq, sources),
// then a line "---", then the Markdown body.
import fs from 'node:fs';
import path from 'node:path';
import { plan } from './blog-plan.mjs';
import { dateFor } from './blog-dates.mjs';

const root = path.resolve(import.meta.dirname, '..');
let written = 0;
for (const batch of process.argv.slice(2)) {
  const src = fs.readFileSync(batch, 'utf8').replace(/\r\n/g, '\n');
  const blocks = src.split(/^@@@ /m).slice(1);
  for (const block of blocks) {
    const nl = block.indexOf('\n');
    const [lang, slug] = block.slice(0, nl).trim().split(/\s+/);
    const rest = block.slice(nl + 1);
    const cut = rest.search(/^---\s*$/m);
    if (cut < 0) throw new Error(`No --- in ${lang}/${slug}`);
    // Quote every scalar value as JSON (valid YAML), so colons and quotes in titles never break the front matter.
    const yaml = rest.slice(0, cut).trimEnd().split('\n').map((l) => {
      const m = l.match(/^(\s*(?:- )?)(title|seoTitle|description|q|a|url): (.*)$/);
      if (!m || /^".*"$/.test(m[3].trim())) return l;
      return `${m[1]}${m[2]}: ${JSON.stringify(m[3].trim())}`;
    }).join('\n');
    const body = rest.slice(cut).replace(/^---\s*\n/, '').trim();
    const p = plan.find((x) => x[lang] === slug);
    if (!p) throw new Error(`Not in plan: ${lang} ${slug}`);
    const fm = `---\n${yaml}\ndate: ${dateFor(p.key)}\nkey: ${p.key}\ntopic: ${p.topic}\n---\n\n`;
    const dir = path.join(root, 'src', 'content', 'blog', lang);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, `${slug}.md`), fm + body + '\n');
    written++;
  }
}
console.log(`${written} article file(s) written.`);

// Length check over every article: <title> at most 62 characters (seoTitle when the headline is longer),
// description at most 160.
for (const lang of ['sq', 'en', 'de']) {
  const dir = path.join(root, 'src', 'content', 'blog', lang);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) {
    const s = fs.readFileSync(path.join(dir, f), 'utf8');
    const get = (k) => { const m = s.match(new RegExp(`^${k}: (.*)$`, 'm')); return m ? JSON.parse(m[1]) : null; };
    const title = get('title'), seoTitle = get('seoTitle'), description = get('description');
    const shown = seoTitle ?? title;
    if (shown.length > 62) console.log(`  title too long (${shown.length}): ${lang}/${f}`);
    if (description.length > 160) console.log(`  description too long (${description.length}): ${lang}/${f}`);
  }
}
