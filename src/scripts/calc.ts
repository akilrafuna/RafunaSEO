// The calculator: on-screen keys, typed digits and the four ready amounts all end in one number, and that number tells
// how many customers a month pay for each plan. The customers are drawn as small figures, one for each.
import { onName, waHref } from './name';

const INK = '#f07022';
export function startCalc(root: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)!, all = <T extends Element = HTMLElement>(s: string) => [...root.querySelectorAll<T>(s)];
  const box = q('[data-box]'), input = q<HTMLInputElement>('#worth'), said = q('[data-s]'), more = q('[data-more]'), link = q<HTMLAnchorElement>('a[data-ask]'), eq = q('[data-eq]'), still = document.documentElement.classList.contains('still');
  const text = JSON.parse(box.dataset.sum!) as string[], fmt = new Intl.NumberFormat('de-DE');
  const outs = all('.out').map((el) => ({ el, price: +el.dataset.price!, num: el.querySelector<HTMLElement>('[data-n]')!, word: el.querySelector<HTMLElement>('[data-w]')!, cv: el.querySelector('canvas')!, n: 0, shown: 0, at: [] as number[] }));
  let v = 50, fresh = true, raf = 0, prev = 0; // fresh: the next digit starts a new number, as on any calculator

  const man = (c: CanvasRenderingContext2D, x: number, y: number, s: number) => { c.beginPath(); c.arc(x, y - s * 0.7, s * 0.2, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - s * 0.34, y); c.lineTo(x - s * 0.34, y - s * 0.17); c.bezierCurveTo(x - s * 0.34, y - s * 0.36, x - s * 0.2, y - s * 0.43, x, y - s * 0.43); c.bezierCurveTo(x + s * 0.2, y - s * 0.43, x + s * 0.34, y - s * 0.36, x + s * 0.34, y - s * 0.17); c.lineTo(x + s * 0.34, y); c.closePath(); c.fill(); };
  const grid = (w: number, h: number, n: number) => { let best = { s: 0, per: 1, rows: 1 }; for (let rows = 1; rows <= 7; rows++) { const per = Math.max(1, Math.ceil(n / rows)), s = Math.min(h / rows, w / (per * 0.8), h * 0.92); if (s > best.s * 1.02) best = { s, per, rows }; } return best; };
  function draw(now = 0) {
    raf = 0; const dt = Math.min(40, now - prev || 16); prev = now; let busy = false; const most = Math.min(600, Math.max(6, ...outs.map((o) => o.n))); // one size for all three, so the rows can be compared
    for (const o of outs) {
      const w = o.cv.clientWidth, h = o.cv.clientHeight, d = Math.min(3, devicePixelRatio || 1); if (!w) continue; if (o.cv.width !== Math.round(w * d) || o.cv.height !== Math.round(h * d)) { o.cv.width = Math.round(w * d); o.cv.height = Math.round(h * d); }
      const c = o.cv.getContext('2d')!; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); c.fillStyle = INK; const n = Math.min(600, o.n), g = grid(w, h, most), step = Math.min(26, 520 / Math.max(1, n));
      while (o.at.length < n) o.at.push(-o.at.length * step); if (o.at.length > n) o.at.length = n; // figures come in one after the other
      for (let i = 0; i < n; i++) { if (still) o.at[i] = 1e4; const t = (o.at[i] += dt) / 260; if (t <= 0) { busy = true; continue; } const e = 1 - (1 - Math.min(1, t)) ** 3; if (t < 1) busy = true; const s = g.s, x = (i % g.per) * s * 0.8 + s * 0.4, y = h - (Math.ceil(n / g.per) - 1 - Math.floor(i / g.per)) * s - s * 0.04; c.globalAlpha = Math.min(1, t * 3); man(c, x, y + (1 - e) * s * 0.35, s * (0.55 + 0.45 * e)); } c.globalAlpha = 1;
      if (o.shown !== o.n) { const by = Math.max(1, Math.ceil(Math.abs(o.n - o.shown) * (still ? 1 : 0.16))); o.shown += Math.sign(o.n - o.shown) * by; o.num.textContent = o.shown ? fmt.format(o.shown) : '–'; if (o.shown !== o.n) busy = true; }
    }
    if (busy) kick();
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
  function show(again = false) {
    for (const o of outs) { o.n = v ? Math.ceil(o.price / v) : 0; if (again) { o.at = []; o.shown = 0; } o.word.textContent = (o.n === 1 ? o.word.dataset.one : o.word.dataset.per)!; if (!o.n) { o.shown = 0; o.num.textContent = '–'; } }
    const n = outs[0].n; said.textContent = v ? text[n === 1 ? 0 : 1].replace('{k}', fmt.format(n)).replace('{p}', box.dataset.plan!) : box.dataset.none!; more.textContent = v ? text[2] : '';
    if (v) { link.dataset.ask = link.dataset.tpl!.replace('{v}', fmt.format(v)); link.href = waHref(link.dataset.ask); } prev = performance.now(); kick();
  }
  const put = (x: number, again = false) => { v = Math.min(99999, x); input.value = fmt.format(v); show(again); };
  const digit = (d: string) => { const now = fresh || !v ? '' : String(v); fresh = false; if ((now + d).length <= 5) put(parseInt(now + d, 10) || 0); };
  const press = (k: Element) => { k.classList.add('dn'); setTimeout(() => k.classList.remove('dn'), 130); };

  let demo = 0; const stop = () => { demo++; };
  root.querySelector('.keys')!.addEventListener('click', (e) => {
    const k = (e.target as Element).closest<HTMLElement>('.k'); if (!k) return; stop(); press(k); const { d, set } = k.dataset;
    if (d) digit(d); else if (set) { fresh = true; put(+set, true); } else if ('c' in k.dataset) { fresh = true; put(0); } else if ('b' in k.dataset) { fresh = false; put(Math.floor(v / 10)); } else { fresh = true; show(true); }
  });
  input.addEventListener('focus', () => { stop(); input.select(); });
  input.addEventListener('input', () => { stop(); fresh = false; put(parseInt(input.value.replace(/\D/g, '').slice(0, 5), 10) || 0); });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { press(eq); show(true); } });
  if (matchMedia('(pointer: coarse)').matches) input.inputMode = 'none'; // the keys are right there: no second keyboard on top of them
  onName(() => { if (v) link.href = waHref(link.dataset.ask!); });
  new ResizeObserver(() => { outs.forEach((o) => o.at.fill(1e4)); kick(); }).observe(box);

  // it introduces itself once: 5, 0, =
  if (still || box.getBoundingClientRect().top < innerHeight * 0.5) { show(); return; }
  put(0); const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
  new IntersectionObserver(async (es, io) => {
    if (!es.some((e) => e.isIntersecting)) return; io.disconnect(); if (demo) return; const run = demo, ok = () => demo === run; fresh = true;
    for (const [sel, ms] of [['.k5', 420], ['.k0', 330], ['.eq', 420]] as const) { await wait(ms); if (!ok()) return; const k = q(sel); press(k); if (k.dataset.d) digit(k.dataset.d); else { fresh = true; show(true); } }
  }, { threshold: 0, rootMargin: '0px 0px -34% 0px' }).observe(q('.keys'));
}
