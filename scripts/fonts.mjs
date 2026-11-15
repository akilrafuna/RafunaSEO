// Subsets the two variable fonts for sq/en/de and limits their axes to what the design uses.
// Output: src/assets/fonts/*.woff2  (run: node scripts/fonts.mjs)
import fs from 'node:fs';
import { createRequire } from 'node:module';
import subsetFont from 'subset-font';

const require = createRequire(import.meta.url);
const out = new URL('../src/assets/fonts/', import.meta.url);
fs.mkdirSync(out, { recursive: true });

// Latin-1 (covers ë Ë ç Ç ä ö ü Ä Ö Ü ß and Western punctuation) + typographic extras + euro.
const ranges = [[0x20, 0x7e], [0xa0, 0xff], [0x152, 0x153], [0x2013, 0x2014], [0x2018, 0x201e], [0x2022, 0x2022], [0x2026, 0x2026], [0x2039, 0x203a], [0x2009, 0x2009], [0x202f, 0x202f], [0x20ac, 0x20ac], [0x2212, 0x2212], [0x2032, 0x2033]];
let text = '';
for (const [a, b] of ranges) for (let c = a; c <= b; c++) text += String.fromCodePoint(c);

const jobs = [
  {
    src: '@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2',
    out: 'archivo-rafuna.woff2',
    axes: { wght: { min: 400, max: 700 }, wdth: { min: 100, max: 125 } },
  },
  {
    src: '@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-normal.woff2',
    out: 'source-serif-rafuna.woff2',
    axes: { wght: { min: 400, max: 600 }, opsz: 18 },
  },
];

for (const j of jobs) {
  const input = fs.readFileSync(require.resolve(j.src));
  const sub = await subsetFont(input, text, { targetFormat: 'woff2', variationAxes: j.axes });
  fs.writeFileSync(new URL(j.out, out), sub);
  console.log(`${j.out}: ${(input.length / 1024).toFixed(1)} KB -> ${(sub.length / 1024).toFixed(1)} KB`);
}
