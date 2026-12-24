// The plan tower. It goes up floor by floor with the scroll, stands for a moment, and then its floors fly out and become
// the rows of the three plan cards. The cut-outs are flat (orthographic) renders, so all of it is plain 2D: transforms
// and opacity only. Times are in screens of scroll after the section has filled the screen.
import { camera, ME, sat, ss, type V3 } from '../lib/maketa';
import { glide, track } from './scroll';

const VIEW = camera([16, -26, 300, 0, 0, 0, 30], 2), PX = 32; // same view as the kit renders, pixels per metre in the files
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; const X = (p: V3) => dot(VIEW.r, p), Y = (p: V3) => -dot(VIEW.u, p); // metres on the screen, y down
const part = (t: number, a: number, b: number) => sat((t - a) / (b - a)), out = (k: number) => 1 - (1 - k) ** 3, both = (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2), mix = (a: number, b: number, k: number) => a + (b - a) * k;
type Box = { x: number; y: number; w: number; h: number; W: number; H: number }; type Rect = { x: number; y: number; w: number; h: number };
// the build, the moment it stands, the flight
const FROM = -0.62, STEP = 0.115, FALL = 0.17, ROOF = FROM + 14 * STEP + 0.04, LAND = 0.13, OPEN = ROOF + LAND + 0.26, FLY = OPEN + 0.06, TIME = 0.42, LAG = 0.022, STAND = ROOF + LAND + 0.1;

export function startFloors(root: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)!, all = <T extends Element = HTMLElement>(s: string) => [...root.querySelectorAll<T>(s)];
  const stick = q('.stick'), scene = q('.scene'), trackEl = q('.track'), say = q('.say'), fl = all('.fl'), lb = all('.lb'), crown = q('.crown'), pod = q('.pod'), ao = q('.ao'), nm = q('.crown .nm'), poly = q<SVGPolygonElement>('.cast polygon'), lines = all('.lines li'), cards = all('.card'), rows = all('[data-row]'), head = q('.deal-h'), rest = q('.rest');
  const N = fl.length, still = document.documentElement.classList.contains('still'), ends = [0, 5, 10, 14]; // which floors carry which line; the roof carries the last one
  lines.forEach((l) => { const b = l.querySelector('b')!; b.innerHTML = `<i>${b.innerHTML}</i>`; });
  // a phone held sideways is too low for the drawing: lines and cards stay plain content there
  const roomy = () => { const ok = innerHeight > 520 || innerWidth < innerHeight; if (ok !== root.classList.contains('live')) { root.classList.toggle('live', ok); if (!ok) [...cards, ...rows, head, rest, say, scene].forEach((e) => e.removeAttribute('style')); } return ok; }; roomy();

  let ppm = 10, X0 = 0, Y0 = 0, H = 1, tall = false, last = NaN, base: Rect[] = [], goal: Rect[] = [];
  const put = (img: HTMLElement, at: V3): Rect => { const b = JSON.parse(img.dataset.kit!) as Box, k = ppm / PX, r = { w: b.w * k, h: b.h * k, x: X0 + X(at) * ppm + (b.x - b.W / 2) * k, y: Y0 + Y(at) * ppm + (b.y - b.H / 2) * k }; img.style.width = `${r.w.toFixed(2)}px`; img.style.height = `${r.h.toFixed(2)}px`; img.style.left = `${r.x.toFixed(2)}px`; img.style.top = `${r.y.toFixed(2)}px`; return r; };
  function size() {
    const W = scene.clientWidth; H = scene.clientHeight; tall = W < H;
    const low = Y([10.5, 0, 8]), high = -Y([10, ME.pod + N * ME.fh + 6, 7]), top = tall ? say.offsetTop + say.offsetHeight + 30 : 26, foot = tall ? 26 : 34; // metres below and above the middle of the ground
    ppm = Math.min((H - top - foot) / (low + high), W / (tall ? 27 : 78)); Y0 = H - foot - low * ppm; const arm = Math.round(Math.min(72, W * 0.04)); root.style.setProperty('--row', `${(ME.fh * VIEW.u[1] * ppm).toFixed(1)}px`); root.style.setProperty('--arm', `${arm}px`);
    const side = (d: number) => Math.max(...[-10.4, 10.4].flatMap((x) => [-8, 8].map((q3) => d * X([x, 0, q3])))) * ppm; // how far the tower reaches to the right (1) and to the left (-1)
    root.classList.remove('slim'); say.style.removeProperty('--fit'); say.style.removeProperty('--tw');
    if (tall) X0 = Math.round(W * 0.5);
    else { // lines on the left, tower, labels: the longest label ends before the window does, the longest line before the tower begins. Where that would make the lines small, the labels go
      const text = lines.map((l) => { const b = l.querySelector('b')!, r = document.createRange(), px = parseFloat(getComputedStyle(b).fontSize); r.selectNodeContents(b); return [r.getBoundingClientRect().width / px, px]; }), em = Math.max(...text.map(([w]) => w)), left = say.offsetLeft, room = () => X0 - side(-1) - left - 28;
      X0 = Math.round(Math.min(W * 0.655, W - 20 - X([10, 0, 7.6]) * ppm - Math.max(...lb.map((l) => (l.firstElementChild as HTMLElement).offsetWidth)) - arm)); if (room() / em < text[0][1] * 0.86) { root.classList.add('slim'); X0 = Math.round(W - left - side(1)); }
      say.style.setProperty('--tw', `${room().toFixed(0)}px`); say.style.setProperty('--fit', `${(room() / em).toFixed(1)}px`);
    }
    put(ao, [0, 0, 0]); put(pod, [0, 2.45, 0]); base = fl.map((i) => put(i, [0, 1.65, 0])); put(crown.querySelector('img')!, [0, 3, 0]);
    const o: V3 = [-9.6, 6, 7.05], a: V3 = [19.2, 0, 0], d: V3 = [0, -4.5, 0]; nm.style.transform = `matrix(${(X(a) * ppm) / 960},${(Y(a) * ppm) / 960},${(X(d) * ppm) / 225},${(Y(d) * ppm) / 225},${X0 + X(o) * ppm},${Y0 + Y(o) * ppm})`;
    [...cards, ...rows].forEach((e) => (e.style.transform = '')); const s = stick.getBoundingClientRect(); goal = rows.map((r) => { const b = r.getBoundingClientRect(); return { x: b.left - s.left - 8, y: b.top - s.top, w: b.width + 16, h: b.height }; });
    last = NaN;
  }
  const hull = (pts: number[][]) => { const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]), c = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); const half = (l: number[][]) => { const h: number[][] = []; for (const x of l) { while (h.length > 1 && c(h[h.length - 2], h[h.length - 1], x) <= 0) h.pop(); h.push(x); } h.pop(); return h; }; return [...half(p), ...half(p.reverse())]; };
  const SUN = [-0.41, -1.07]; // where a metre of height throws its shadow (x, z), from the light of the renders
  const show = (e: HTMLElement | SVGElement, o: number) => { e.style.opacity = o.toFixed(3); e.style.visibility = o > 0.004 ? 'visible' : 'hidden'; };
  const fade = (e: HTMLElement, o: number) => { e.style.opacity = o.toFixed(3); e.style.pointerEvents = o > 0.5 ? '' : 'none'; }; // real content: it stays there for the keyboard and for screen readers
  const flight = (i: number) => FLY + (N - 1 - i) * LAG; // the top floor leaves first

  function draw(t: number) {
    if (!root.classList.contains('live') || Math.abs(t - last) < 0.0004) return; last = t; const up = VIEW.u[1] * ppm, drop = tall ? 0.6 : 2.5 /* floors; less than the roof hovers, so a floor never shows above it */, open = still ? 0 : part(t, OPEN, OPEN + 0.34); let set = 0;
    fl.forEach((el, i) => {
      const k = part(t, FROM + i * STEP, FROM + i * STEP + FALL), e = out(k), y = -(ME.pod + i * ME.fh) * up - (1 - e) * drop * ME.fh * up; set += e;
      const f = still ? 0 : part(t, flight(i), flight(i) + TIME), g = both(f), b = base[i], r = goal[i], fly = f > 0, stay = !tall || i < 5; let x = 0, dy = y, sx = 1, sy = 1;
      if (fly) { if (stay) { sx = mix(1, r.w / b.w, g); sy = mix(1, r.h / b.h, g ** 1.4); x = mix(0, r.x - b.x, g); dy = mix(y, r.y - b.y, g) - Math.sin(Math.PI * g) * 0.07 * H; } else { x = Math.sin(g * 2 + i) * 0.03 * H; dy = y + g * (H * 1.25) - Math.sin(Math.PI * Math.min(1, f * 1.6)) * 0.1 * H; } }
      el.style.transform = `translate3d(${x.toFixed(2)}px,${dy.toFixed(2)}px,0)${fly && stay ? ` scale(${sx.toFixed(4)},${sy.toFixed(4)})` : ''}`; show(el, k > 0 ? sat(k * 4) * (stay ? 1 - part(f, 0.8, 1) : f < 1 ? 1 : 0) : 0);
      const l = lb[i], ly = Y0 + Y([10, ME.pod + (i + 0.5) * ME.fh, 7.6]) * ppm - (1 - e) * drop * ME.fh * up; l.style.transform = `translate3d(${(X0 + X([10, 0, 7.6]) * ppm).toFixed(1)}px,${ly.toFixed(2)}px,0)`; show(l, ss(0.25, 0.9, k) * (1 - part(open, 0, 0.3))); l.style.setProperty('--k', e.toFixed(3));
      const row = rows[i], w = still ? 1 : tall && i >= 5 ? 1 : part(f, 0.78, 1); fade(row, w); row.style.transform = w < 1 ? `translate3d(0,${((1 - w) * -7).toFixed(1)}px,0)` : '';
    });
    const h = ME.pod + set * ME.fh, land = out(part(t, ROOF, ROOF + LAND)), off = both(open); crown.style.transform = `translate3d(0,${(-h * up - (1 - land) * (tall ? 1.55 : 3.4) * ME.fh * up - off * H * 0.9).toFixed(2)}px,0)`; show(crown, off < 1 ? sat((t - FROM + 0.3) * 6) : 0);
    const sink = both(part(t, FLY + 0.16, FLY + 0.62)); if (!still) { pod.style.transform = `translate3d(0,${(sink * H * 0.5).toFixed(1)}px,0)`; show(pod, sink < 1 ? 1 : 0); show(ao, 1 - part(open, 0.2, 0.7)); poly.style.opacity = (0.86 * (1 - part(open, 0.1, 0.8))).toFixed(3); }
    const a = 10.4, b = 8, sq = [[-a, -b], [a, -b], [a, b], [-a, b]], pts = [...sq, ...sq.map(([x, z]) => [x * 0.96 + SUN[0] * h, z * 0.96 + SUN[1] * h])].map(([x, z]) => [X0 + X([x, 0, z]) * ppm, Y0 + Y([x, 0, z]) * ppm]); poly.setAttribute('points', hull(pts).map((q2) => q2.map((v) => v.toFixed(1)).join(',')).join(' '));
    // what it is for: the line of the stretch of floors that is going up, and "they call you" when the roof is on
    const at = [FROM - 0.06, FROM + ends[1] * STEP, FROM + ends[2] * STEP, ROOF + 0.02]; let now = 0; at.forEach((v, i) => { if (t >= v) now = i; });
    lines.forEach((l, i) => { l.classList.toggle('now', still || i === now); (l.firstElementChild as HTMLElement).style.setProperty('--in', still || t >= at[i] + 0.02 ? '1' : '0'); });
    if (still) return; const go = both(part(t, OPEN, OPEN + 0.4)); say.style.setProperty('--up', `${(-go * H * 0.62 + (tall ? 0 : (0.5 - part(t, FROM, OPEN)) * 0.06 * H)).toFixed(1)}px`); show(say, 1 - part(t, OPEN + (tall ? 0 : 0.12), OPEN + (tall ? 0.13 : 0.34)));
    // the cards come up under the floors that are on their way to them
    fade(head, part(t, OPEN + 0.3, OPEN + 0.44)); head.style.transform = `translate3d(0,${((1 - out(part(t, OPEN + 0.28, OPEN + 0.52))) * 44).toFixed(1)}px,0)`; fade(rest, part(t, flight(0) + TIME - 0.08, flight(0) + TIME + 0.04));
    cards.forEach((c, i) => { const k = part(t, OPEN + 0.2 + i * 0.05, OPEN + 0.52 + i * 0.05); fade(c, part(k, 0, 0.5)); c.style.transform = k < 1 ? `translate3d(0,${((1 - out(k)) * 0.16 * H).toFixed(1)}px,0)` : ''; });
  }
  let t = still ? STAND : -1; const redo = () => { if (!roomy() || !scene.clientHeight) return; size(); draw(t); }; redo(); let wide = innerWidth; new ResizeObserver(redo).observe(stick); addEventListener('resize', () => { if (still && wide === innerWidth) return; wide = innerWidth; redo(); }, { passive: true }); // on a phone the address bar sliding away is a resize too, in the middle of a scroll
  document.fonts?.ready.then(redo);
  // someone tabs into the cards: go to where they stand finished (two frames later, when the browser has made its own jump)
  q('.deal').addEventListener('focusin', (e) => {
    const to = e.target as Element; if (still || !root.classList.contains('live') || !to.matches(':focus-visible')) return;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const top = stick.getBoundingClientRect().top, y = trackEl.getBoundingClientRect().top + scrollY + trackEl.offsetHeight - stick.offsetHeight + Math.max(0, to.getBoundingClientRect().bottom - top - innerHeight + 90);
      if (Math.abs(y - scrollY) > 4) glide(y);
    }));
  });
  if (!still) track(trackEl, 'pass', (p) => { t = (p * (trackEl.offsetHeight + innerHeight) - innerHeight) / H; draw(t); });
}
