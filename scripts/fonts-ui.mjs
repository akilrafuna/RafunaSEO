// Subsets the two "device" fonts used only inside the climb's laptop and phone mockups:
// Inter (stand-in for Apple's system font in the macOS / iOS chrome) and Roboto (Google Maps).
// Output: src/assets/fonts/*-ui.woff2  (run: node scripts/fonts-ui.mjs)
import fs from 'node:fs';
import { createRequire } from 'node:module';
import subsetFont from 'subset-font';

const require = createRequire(import.meta.url);
const out = new URL('../src/assets/fonts/', import.meta.url);

// ASCII + Latin-1 (ë ç ä ö ü ß …) + quotes, dashes, bullet, ellipsis, euro, middle dot is in Latin-1.
const ranges = [[0x20, 0x7e], [0xa0, 0xff], [0x2013, 0x2014], [0x2018, 0x201e], [0x2022, 0x2022], [0x2026, 0x2026], [0x20ac, 0x20ac], [0x2191, 0x2191]];
let text = '';
for (const [a, b] of ranges) for (let c = a; c <= b; c++) text += String.fromCodePoint(c);

const jobs = [
  { src: '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', out: 'inter-ui.woff2', axes: { wght: { min: 400, max: 700 } } },
  { src: '@fontsource-variable/roboto/files/roboto-latin-wght-normal.woff2', out: 'roboto-ui.woff2', axes: { wght: { min: 400, max: 500 } } },
];

for (const j of jobs) {
  const input = fs.readFileSync(require.resolve(j.src));
  const sub = await subsetFont(input, text, { targetFormat: 'woff2', variationAxes: j.axes });
  fs.writeFileSync(new URL(j.out, out), sub);
  console.log(`${j.out}: ${(input.length / 1024).toFixed(1)} KB -> ${(sub.length / 1024).toFixed(1)} KB`);
}
