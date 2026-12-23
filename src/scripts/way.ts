// Draws the road through the four steps, wherever the layout has put them (a wave across the page, or down the left side
// on phones), and drives the pin along it with the scroll. The road behind the pin is orange.
import { track } from './scroll';

type P = [number, number];
/** N + 1 points at even distances along a chain of curves. The browser can do this too, but takes a hundred times as long. */
function walk(q: P[], legs: [P, P][], N: number): [Float32Array, number] {
  const S = 160, raw: number[] = [q[0][0], q[0][1]], at = [0]; let n = 0;
  legs.forEach(([a, b], i) => { const [x0, y0] = q[i], [x1, y1] = q[i + 1]; for (let k = 1; k <= S; k++) { const t = k / S, u = 1 - t, A = u * u * u, B = 3 * u * u * t, C = 3 * u * t * t, D = t * t * t, x = A * x0 + B * a[0] + C * b[0] + D * x1, y = A * y0 + B * a[1] + C * b[1] + D * y1; at.push(at[n] + Math.hypot(x - raw[n * 2], y - raw[n * 2 + 1])); raw.push(x, y); n++; } });
  const len = at[n], out = new Float32Array((N + 1) * 2); for (let i = 0, j = 0; i <= N; i++) { const s = (i / N) * len; while (j < n - 1 && at[j + 1] < s) j++; const f = (s - at[j]) / (at[j + 1] - at[j] || 1); out[i * 2] = raw[j * 2] + (raw[j * 2 + 2] - raw[j * 2]) * f; out[i * 2 + 1] = raw[j * 2 + 1] + (raw[j * 2 + 3] - raw[j * 2 + 1]) * f; }
  return [out, len];
}

export function startWay(root: HTMLElement) {
  const way = root.querySelector<HTMLElement>('.way')!, me = way.querySelector<HTMLElement>('.me')!, li = [...way.querySelectorAll('li')], [road, gone, dash] = [...way.querySelectorAll('svg path')].filter((p) => !me.contains(p)) as unknown as SVGPathElement[], still = document.documentElement.classList.contains('still');
  let len = 1, stops: number[] = [], pts: Float32Array = new Float32Array(0), from = 0, p = still ? 1 : 0; const N = 600; root.classList.add('drawn'); way.classList.add('drawn');
  function build() {
    const b = way.getBoundingClientRect(), W = innerWidth, tall = W < 900, at = li.map((l) => { const r = l.getBoundingClientRect(); return { x: r.left - b.left, y: r.top - b.top, w: r.width }; }); let q: P[];
    if (tall) { const x = [26, 58], g = parseFloat(getComputedStyle(way).paddingLeft); q = [[g + 36, 14], ...at.map((a, i): P => [g + x[i % 2] - 8, a.y + 22]), [g + 30, at[3].y + 118]]; }
    else { const top = at[0].y, hi = top * 0.34, lo = top * 0.74; q = [[-b.left - 60, lo], ...at.map((a, i): P => [a.x + 60, i % 2 ? lo : hi]), [W - b.left + 60, hi * 1.1]]; }
    const k = tall ? 0.52 : 0.62, legs = q.slice(1).map(([x, y], i): [P, P] => { const [px, py] = q[i]; return tall ? [[px, py + (y - py) * k], [x, y - (y - py) * k]] : [[px + (x - px) * k, py], [x - (x - px) * k, y]]; }), d = `M${q[0].join(' ')}` + legs.map(([a, b], i) => `C${a.join(' ')} ${b.join(' ')} ${q[i + 1].join(' ')}`).join('');
    [road, gone, dash].forEach((e) => e.setAttribute('d', d)); [pts, len] = walk(q, legs, N); gone.style.strokeDasharray = `${len} ${len}`; from = 0; if (tall) while (from < 0.2 && pts[Math.round(from * N) * 2 + 1] < me.offsetHeight + 8) from += 1 / N; // the pin stands on its tip: it starts where it no longer covers the heading
    stops = q.slice(1, -1).map(([x, y]) => { let best = 0, m = 1e9; for (let i = 0; i <= N; i++) { const e = Math.hypot(pts[i * 2] - x, pts[i * 2 + 1] - y); if (e < m) { m = e; best = i / N; } } return best; }); draw();
  }
  function draw() {
    if (!pts.length) return; const end = stops[stops.length - 1] ?? 1, u = Math.min(end, from + p * (end - from)), f = u * N, i = Math.min(N - 1, Math.floor(f)), k = f - i, x = pts[i * 2] + (pts[i * 2 + 2] - pts[i * 2]) * k, y = pts[i * 2 + 1] + (pts[i * 2 + 3] - pts[i * 2 + 1]) * k;
    me.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`; gone.style.strokeDashoffset = String(len * (1 - u)); li.forEach((l, j) => l.classList.toggle('on', u >= stops[j] - 0.03));
  }
  new ResizeObserver(build).observe(way); document.fonts?.ready.then(build); // the first call comes by itself, once the page is laid out
  if (!still) track(way, 'pass', (v) => { const H = innerHeight, y = v * (way.offsetHeight + H), tall = innerWidth < 900; p = Math.min(1, Math.max(0, tall ? (y - H * 0.42) / (way.offsetHeight - 60) : (y - H * 0.34) / Math.max(1, Math.min(way.offsetHeight, H) * 0.78))); draw(); });
}
