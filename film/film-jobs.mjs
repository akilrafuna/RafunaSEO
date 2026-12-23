// Writes jobs/film.json: the two scroll films. Frames are spaced by how much the picture moves, so one step is about
// two pixels on the screen; coarse passes come first, plus two short runs of neighbours to try the encoder on.
import fs from 'node:fs'; import { times } from './pace.mjs';
export const reels = [{ name: 'w2', variant: 'wide', W: 1920, H: 960, n: 721 }, { name: 't2', variant: 'tall', W: 1080, H: 2000, n: 481 }]; const jobs = [];
for (const r of reels) { const ts = times(r.variant, r.W / r.H, r.n), seen = new Set(), tall = r.name === 't2';
  const add = (prio, list) => { const frames = list.filter((i) => i < r.n && !seen.has(i) && seen.add(i)).map((i) => ({ n: String(i).padStart(3, '0'), t: ts[i] })); if (frames.length) jobs.push({ name: r.name, prio, min: 30000, init: { variant: r.variant, W: r.W, H: r.H, scene: 'film', v: 10 }, frame: { spp: 48, lens: 0.5 }, frames }); };
  const every = (s) => Array.from({ length: Math.ceil(r.n / s) }, (_, k) => k * s), run = (a, n) => Array.from({ length: n }, (_, k) => a + k), b = tall ? 1 : 0;
  add(30 + b, every(48)); add(32 + b, [...run(tall ? 240 : 360, 25), ...run(tall ? 432 : 648, 13)]); add(34 + b, every(12)); add(36 + b, every(6)); add(38 + b, every(3)); add(40 + b, every(1)); fs.writeFileSync(`jobs/ts-${r.name}.txt`, ts.join(',')); }
fs.writeFileSync('jobs/film.json', JSON.stringify(jobs)); console.log(jobs.map((j) => `${j.prio} ${j.name} ${j.frames.length}`).join(' | '));
