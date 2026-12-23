// node sheet.mjs out.jpg <cell width> <columns> files...   a contact sheet
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const nm = path.join(path.dirname(fileURLToPath(import.meta.url)), '../node_modules/.pnpm'); const sharp = createRequire(import.meta.url)(path.join(nm, fs.readdirSync(nm).find((d) => d.startsWith('sharp@')), 'node_modules/sharp'));
const [out, cw, cols, ...files] = process.argv.slice(2); const w = +cw, n = +cols, g = 8;
const im = await Promise.all(files.map((f) => sharp(f).flatten({ background: process.env.BG || '#eef2ef' }).resize(w).toBuffer({ resolveWithObject: true })));
const rows = []; for (let i = 0; i < im.length; i += n) rows.push(im.slice(i, i + n)); const hs = rows.map((r) => Math.max(...r.map((x) => x.info.height)));
const comp = []; let y = 0; rows.forEach((r, k) => { r.forEach((x, i) => comp.push({ input: x.data, left: i * (w + g), top: y })); y += hs[k] + g; });
await sharp({ create: { width: n * (w + g) - g, height: y - g, channels: 3, background: '#888' } }).composite(comp).jpeg({ quality: 88 }).toFile(out); console.log(out, files.length);
