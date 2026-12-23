// How fast the picture moves along the camera's path, and frame times spaced so every step moves it by the same amount.
import { cameraAt, project, riseAt, roofY, ME, signPlane } from '../src/lib/maketa.ts';
const pts = (t) => { const g = []; for (let x = -60; x <= 110; x += 17) for (let z = -110; z <= 70; z += 18) for (const y of [0, 14]) g.push([x, y, z]); const y = roofY(riseAt(t)); for (const x of [-1, 1]) for (const z of [-1, 1]) for (let k = 0; k < 6; k++) g.push([ME.x + (x * ME.w) / 2, y + 6 * (k % 2), ME.z + (z * ME.d) / 2]); return g; };
export function speed(v, aspect, N = 400) { // mean on-screen displacement (in picture heights) per unit of t
  const out = []; for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N, A = cameraAt(a, v, aspect), B = cameraAt(b, v, aspect), pa = pts(a), pb = pts(b); const d = []; pa.forEach((p, k) => { const [x, y] = project(A, p), [X, Y] = project(B, pb[k]); if (x < 0 || x > 1 || y < 0 || y > 1) return; d.push(Math.hypot((X - x) * aspect, Y - y)); }); d.sort((p, q) => p - q); out.push((d[Math.floor(d.length * 0.8)] ?? 0) * N); } return out; }
export function times(v, aspect, n, floor = 0.35) { // n frame times; `floor` keeps frames where only the light changes
  const s = speed(v, aspect), m = s.reduce((a, b) => a + b) / s.length, w = s.map((x) => x + floor * m), c = [0]; w.forEach((x) => c.push(c.at(-1) + x)); const T = c.at(-1);
  return Array.from({ length: n }, (_, i) => { const g = (i / (n - 1)) * T; let k = 0; while (k < w.length - 1 && c[k + 1] < g) k++; return +((k + (g - c[k]) / w[k]) / w.length).toFixed(5); });
}
if (process.argv[1].endsWith('pace.mjs')) for (const [v, a] of [['wide', 2], ['tall', 0.54]]) { const s = speed(v, a); console.log(v, 'speed at t=0..1:', Array.from({ length: 21 }, (_, i) => s[Math.min(399, i * 20)].toFixed(1)).join(' ')); console.log('  12 even times:', times(v, a, 12).join(' ')); }
