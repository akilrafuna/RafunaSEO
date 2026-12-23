// The carousel. Fingers use the browser's own scrolling and snapping; this adds the mouse drag, the arrows, the counter,
// and the cards sliding in from the side while the section arrives.
import { track } from './scroll';

export function startWork(root: HTMLElement) {
  const strip = root.querySelector<HTMLElement>('.strip')!, ul = strip.querySelector('ul')!, li = [...ul.children] as HTMLElement[], num = root.querySelector('[data-at]')!, line = root.querySelector<HTMLElement>('.line')!, go = [...root.querySelectorAll<HTMLButtonElement>('[data-go]')], still = document.documentElement.classList.contains('still');
  const max = () => strip.scrollWidth - strip.clientWidth, spot = (i: number) => Math.min(max(), li[i].offsetLeft - li[0].offsetLeft);
  const at = () => { const x = strip.scrollLeft; if (x >= max() - 2) return li.length - 1; let best = 0; li.forEach((_, i) => { if (Math.abs(spot(i) - x) < Math.abs(spot(best) - x)) best = i; }); return best; };
  let raf = 0, aim = 0; const paint = () => { raf = 0; const i = at(); num.textContent = String(i + 1); line.style.setProperty('--p', (strip.scrollLeft / Math.max(1, max())).toFixed(4)); go[0].disabled = strip.scrollLeft < 2; go[1].disabled = i === li.length - 1; };
  strip.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(paint); }, { passive: true }); addEventListener('resize', paint, { passive: true }); paint();

  // one soft move to a card; the browser's snapping is off while it runs
  let run = 0; const free = () => { cancelAnimationFrame(run); run = 0; strip.classList.remove('held'); };
  function to(i: number, v = 0) {
    cancelAnimationFrame(run); aim = Math.min(li.length - 1, Math.max(0, i)); const end = spot(aim); if (still) { strip.scrollLeft = end; return; } strip.classList.add('held'); let x = strip.scrollLeft, s = v, t0 = performance.now();
    const step = (now: number) => { const dt = Math.min(32, now - t0) / 1000; t0 = now; for (let k = 0; k < 4; k++) { const h = dt / 4; s += ((end - x) * 150 - s * 24.5) * h; x += s * h; } strip.scrollLeft = x; if (Math.abs(end - x) < 0.4 && Math.abs(s) < 8) { strip.scrollLeft = end; free(); } else run = requestAnimationFrame(step); }; run = requestAnimationFrame(step);
  }
  go.forEach((b) => b.addEventListener('click', () => to((run ? aim : at()) + Number(b.dataset.go))));
  strip.addEventListener('keydown', (e) => { if (e.target !== strip || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return; e.preventDefault(); to((run ? aim : at()) + (e.key === 'ArrowRight' ? 1 : -1)); });
  strip.addEventListener('wheel', free, { passive: true }); strip.addEventListener('touchstart', free, { passive: true });

  let down: { x: number; left: number; px: number; pt: number; v: number; moved: boolean } | null = null, dragged = false;
  strip.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button) return; dragged = false; cancelAnimationFrame(run); run = 0; down = { x: e.clientX, left: strip.scrollLeft, px: e.clientX, pt: e.timeStamp, v: 0, moved: false }; });
  addEventListener('pointermove', (e) => { if (!down) return; const d = e.clientX - down.x; if (!down.moved) { if (Math.abs(d) < 5) return; down.moved = true; strip.classList.add('held'); } const dt = e.timeStamp - down.pt; if (dt > 0) { down.v = down.v * 0.7 + ((down.px - e.clientX) / dt) * 1000 * 0.3; down.px = e.clientX; down.pt = e.timeStamp; } strip.scrollLeft = down.left - d; });
  const up = (e: PointerEvent) => { if (!down) return; const { moved, v, left, pt } = down; down = null; if (!moved) { if (strip.classList.contains('held')) to(at()); return; } dragged = true; setTimeout(() => (dragged = false), 60); const speed = e.timeStamp - pt > 90 ? 0 : Math.max(-5200, Math.min(5200, v)), goal = strip.scrollLeft + speed * 0.16; let best = 0; li.forEach((_, i) => { if (Math.abs(spot(i) - goal) < Math.abs(spot(best) - goal)) best = i; }); const from = li.reduce((a, _, i) => (Math.abs(spot(i) - left) < Math.abs(spot(a) - left) ? i : a), 0); if (best === from && Math.abs(strip.scrollLeft - left) > 60) best = from + Math.sign(strip.scrollLeft - left); to(best, speed); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up); strip.addEventListener('dragstart', (e) => e.preventDefault());
  strip.addEventListener('click', (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); } }, true); // letting go over the last card is not a click on it

  if (!still) track(strip, 'pass', (p) => { const k = Math.min(1, Math.max(0, (p - 0.02) / 0.4)); ul.style.setProperty('--go', (1 - (1 - k) ** 3).toFixed(4)); });
}
