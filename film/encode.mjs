// Finished renders -> web files. node encode.mjs [kit|film [wide|tall]|net]   (no argument: everything; THREADS=14 when nothing else runs)
//   public/maketa/  the cut-outs of the plan tower (webp with alpha)
//   public/film/    the two scroll films, in packs
//   src/data/maketa.json  where the cut-outs sit, and which film frames exist
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { execFile } from 'node:child_process';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..'), nm = path.join(root, 'node_modules/.pnpm');
const sharp = createRequire(import.meta.url)(path.join(nm, fs.readdirSync(nm).find((d) => d.startsWith('sharp@')), 'node_modules/sharp')); sharp.concurrency(4);
const FF = path.join(root, '../../Videos Claude/remotion/node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'); // any ffmpeg with libx264 will do
const OUT = path.join(here, 'out'), PUB = path.join(root, 'public/maketa'), DATA = path.join(root, 'src/data/maketa.json'); fs.mkdirSync(PUB, { recursive: true });
const data = fs.existsSync(DATA) ? JSON.parse(fs.readFileSync(DATA, 'utf8')) : { kit: {}, film: {} }; const want = process.argv.slice(2), on = (k) => !want.length || want.includes(k);
const meta = (d) => { try { return JSON.parse(fs.readFileSync(path.join(OUT, d, 'meta.json'), 'utf8')); } catch { return {}; } }; const kb = (n) => `${Math.round(n / 1024)} KB`;
const newer = (src, dst) => !fs.existsSync(dst) || fs.statSync(src).mtimeMs > fs.statSync(dst).mtimeMs; const pool = async (list, n, fn) => { const q = [...list]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await fn(q.shift()); })); };

if (on('kit')) {
  const file = (n) => path.join(OUT, 'kit', n + '.png'), has = (n) => fs.existsSync(file(n));
  for (const n of ['pod', 'floor', 'crown']) if (has(n)) { // cut-outs, trimmed; the box is kept in pixels of the full picture
    const { data: b, info } = await sharp(file(n)).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 1 }).webp({ quality: 90, alphaQuality: 95, effort: 6 }).toBuffer({ resolveWithObject: true }); fs.writeFileSync(path.join(PUB, n + '.webp'), b);
    const f = await sharp(file(n)).metadata(); data.kit[n] = { x: -info.trimOffsetLeft, y: -info.trimOffsetTop, w: info.width, h: info.height, W: f.width, H: f.height }; }
  if (has('pod-ao')) { const { b, w, h } = await raw('pod-ao'), P = [0, 1, 2].map((c) => b[(4 * w + 4) * 3 + c]); const T = [10, 46, 64], L = (c) => c[0] * 0.3 + c[1] * 0.55 + c[2] * 0.15, o = Buffer.alloc(w * h * 4); for (let i = 0; i < w * h; i++) { const l = L([b[i * 3], b[i * 3 + 1], b[i * 3 + 2]]), x = i % w, y = (i / w) | 0, near = Math.min(1, Math.min(x, w - 1 - x) / (w * 0.16), Math.min(y, h - 1 - y) / (h * 0.16)), a = Math.min(0.62, Math.max(0, (L(P) - l) / (L(P) - L(T)) - 0.012)) * near * near * (3 - 2 * near); o[i * 4] = T[0]; o[i * 4 + 1] = T[1]; o[i * 4 + 2] = T[2]; o[i * 4 + 3] = Math.round(a * 255); } fs.writeFileSync(path.join(PUB, 'pod-ao.webp'), await sharp(o, { raw: { width: w, height: h, channels: 4 } }).blur(1.2).webp({ quality: 84, alphaQuality: 90 }).toBuffer()); /* the ground's own soft shadow, as ink with alpha; it fades out before the picture ends */ data.kit['pod-ao'] = { x: 0, y: 0, w, h, W: w, H: h }; }
  console.log('kit:', Object.keys(data.kit).join(' '));
}

// The two scroll films: packs of twelve frames of H.264 (scripts/reel.ts unpacks them), a poster, and every sixth frame
// as a still for browsers without a video decoder. While the renderer is still busy it uses the finest pass that is
// complete, so there is always a whole film to look at.
if (on('film')) for (const [v, d, dir, W, H, crf] of [['wide', 'w2', 'w', 1920, 960, 22], ['tall', 't2', 't', 1080, 2000, 23]]) {
  if (want.length > 1 && !want.includes(v)) continue;
  const from = path.join(OUT, d); if (!fs.existsSync(from)) continue; const m = meta(d), ts = fs.readFileSync(path.join(here, 'jobs', `ts-${d}.txt`), 'utf8').split(',').map(Number), pad = (i, n = 3) => String(i).padStart(n, '0'); const real = (i) => m[pad(i)] && JSON.parse(m[pad(i)].key)[2].t === ts[i] && fs.existsSync(path.join(from, pad(i) + '.png')), file = (i) => (real(i) ? path.join(from, pad(i) + '.png') : path.join(from + '-b', pad(i) + '.png')), has = (i) => real(i) || fs.existsSync(file(i)); // rendered, or computed from its neighbours (between.mjs)
  const step = [1, 2, 3, 4, 6, 12, 24, 48].find((s) => ts.every((_, i) => i % s || has(i))); if (!step) { console.log(`film ${v}: no complete pass yet`); continue; } const ids = ts.map((_, i) => i).filter((i) => i % step === 0), GOP = 12, S = Math.max(1, Math.round(6 / step));
  const tmp = path.join(OUT, 'enc', dir), pub = path.join(root, 'public/film', dir); fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true }); fs.rmSync(pub, { recursive: true, force: true }); fs.mkdirSync(pub, { recursive: true });
  ids.forEach((i, k) => fs.linkSync(file(i), path.join(tmp, pad(k, 4) + '.png')));
  await new Promise((ok, no) => execFile(FF, ['-y', '-v', 'error', '-framerate', '60', '-i', path.join(tmp, '%04d.png'), '-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p', '-c:v', 'libx264', '-threads', process.env.THREADS ?? '8', '-preset', 'veryslow', '-crf', String(crf), '-g', String(GOP), '-keyint_min', String(GOP), '-sc_threshold', '0', '-bf', '0', '-refs', '4', '-x264-params', 'aud=1:repeat-headers=1:aq-mode=3:stitchable=1', '-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-colorspace', 'bt709', '-color_range', 'tv', '-f', 'h264', path.join(tmp, 'all.h264')], (e, o, err) => (e ? no(new Error(err || e)) : ok())));
  // cut the stream into frames at its access unit delimiters, and put twelve of them into one file: count, sizes, frames
  const h = fs.readFileSync(path.join(tmp, 'all.h264')), cut = []; let codec = ''; for (let i = 0; i + 4 < h.length; i++) if (h[i] === 0 && h[i + 1] === 0 && h[i + 2] === 1) { const t = h[i + 3] & 31; if (t === 9) cut.push(i && h[i - 1] === 0 ? i - 1 : i); if (t === 7 && !codec) codec = 'avc1.' + [4, 5, 6].map((k) => h[i + k].toString(16).padStart(2, '0')).join(''); i += 3; }
  if (cut.length !== ids.length) throw new Error(`film ${v}: ${cut.length} frames in the stream, ${ids.length} expected`); cut.push(h.length); let sum = 0;
  for (let g = 0; g * GOP < ids.length; g++) { const l = []; for (let k = g * GOP; k < Math.min(ids.length, (g + 1) * GOP); k++) l.push(h.subarray(cut[k], cut[k + 1])); const head = Buffer.alloc(1 + l.length * 4); head[0] = l.length; l.forEach((x, k) => head.writeUInt32LE(x.length, 1 + k * 4)); const f = Buffer.concat([head, ...l]); sum += f.length; fs.writeFileSync(path.join(pub, pad(g, 2) + '.bin'), f); }
  let st = 0; await pool(ids.map((_, k) => k).filter((k) => k % S === 0), 4, async (k) => { const b = await sharp(path.join(tmp, pad(k, 4) + '.png')).flatten({ background: '#fff' }).avif({ quality: k ? 46 : 56, effort: 4 }).toBuffer(); st += b.length; fs.writeFileSync(path.join(pub, pad(k) + '.avif'), b); });
  fs.writeFileSync(path.join(pub, '000.webp'), await sharp(path.join(tmp, '0000.png')).flatten({ background: '#fff' }).webp({ quality: 76, effort: 6 }).toBuffer());
  const t5 = ids.map((i) => Math.round(ts[i] * 1e5)); data.film[v] = { w: W, h: H, n: ids.length, gop: GOP, stills: S, codec, d: t5.slice(1).map((x, k) => x - t5[k]) }; fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`film ${v}: every ${step === 1 ? 'frame' : step + '. frame'} (${ids.length}, ${ids.filter(real).length} of them rendered), ${codec}, ${kb(sum)}, ${kb(sum / ids.length)} each; stills ${kb(st)}`);
}

// The whole film once more, tiny: every twelfth frame side by side in one picture, made from the stills. It is the first thing
// to arrive, so on a slow line the film moves from the start and turns sharp when the packs are there (scripts/film.ts).
if (on('net') || on('film')) await Promise.all([['wide', 'w', 5, 8], ['tall', 't', 4, 7]].map(async ([v, dir, by, cols]) => {
  const f = data.film[v], pub = path.join(root, 'public/film', dir), EVERY = 12; if (!f || EVERY % f.stills) return; const w = Math.round(f.w / by), h = Math.round(f.h / by), ids = Array.from({ length: Math.floor((f.n - 1) / EVERY) + 1 }, (_, i) => i * EVERY);
  const tiles = await Promise.all(ids.map(async (i, k) => ({ input: await sharp(fs.readFileSync(path.join(pub, String(i).padStart(3, '0') + '.avif'))).resize(w, h, { fit: 'fill' }).removeAlpha().png({ compressionLevel: 1 }).toBuffer(), left: (k % cols) * w, top: Math.floor(k / cols) * h })));
  const sheet = await sharp({ create: { width: cols * w, height: Math.ceil(ids.length / cols) * h, channels: 3, background: '#fff' } }).composite(tiles).png({ compressionLevel: 1 }).toBuffer(), b = await sharp(sheet).avif({ quality: 36, effort: 4 }).toBuffer();
  fs.writeFileSync(path.join(pub, 'net.avif'), b); f.net = [EVERY, cols, w, h]; console.log(`net ${v}: ${ids.length} small pictures, ${kb(b.length)}`);
}));
fs.writeFileSync(DATA, JSON.stringify(data));
