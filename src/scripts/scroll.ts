// One clock for the whole page. On a mouse or trackpad Lenis smooths the scroll, and everything that follows the scroll
// is drawn in the very same tick, so the page and the pictures in it always move together. Fingers keep the phone's own
// scrolling, and with reduced motion nothing is smoothed at all.
// A track is a tall element; its progress is handed to a callback once per frame, only while it is near the screen.
import type Lenis from 'lenis';
import { ready } from './loader';
export type Mode = 'pin' | 'pass'; // pin: 0 when its top reaches the top, 1 when its bottom reaches the bottom. pass: 0 on entering, 1 on leaving
type Track = { el: HTMLElement; mode: Mode; fn: (p: number, el: HTMLElement) => void; top: number; h: number; last: number };
const tracks: Track[] = [];
let raf = 0, dirty = true, lenis: Lenis | undefined;

export const scrollTop = () => (lenis ? lenis.animatedScroll : scrollY);
const measure = () => { const y = scrollY; tracks.forEach((t) => { const r = t.el.getBoundingClientRect(); t.top = r.top + y; t.h = r.height; t.last = NaN; }); dirty = false; };
function frame() {
  raf = 0; if (dirty) measure();
  const y = scrollTop(), vh = innerHeight;
  for (const t of tracks) {
    if (t.top > y + vh * 1.5 || t.top + t.h < y - vh * 0.5) { if (t.last === t.last && (t.last <= 0 || t.last >= 1)) continue; }
    const p = t.mode === 'pin' ? (y - t.top) / Math.max(1, t.h - vh) : (y + vh - t.top) / (t.h + vh);
    const k = p < 0 ? 0 : p > 1 ? 1 : p; if (k === t.last) continue; t.last = k; t.fn(k, t.el);
  }
}
export const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
export function track(el: HTMLElement, mode: Mode, fn: Track['fn']) { tracks.push({ el, mode, fn, top: 0, h: 0, last: NaN }); dirty = true; kick(); }

addEventListener('scroll', () => { if (!lenis) kick(); }, { passive: true });
const again = () => { dirty = true; kick(); };
addEventListener('resize', again, { passive: true }); addEventListener('load', again);
if ('ResizeObserver' in window) new ResizeObserver(again).observe(document.body);

/** Smooth scrolling for mouse and trackpad. */
export async function smooth() {
  if (document.documentElement.classList.contains('still') || !matchMedia('(pointer: fine)').matches) return;
  const { default: L } = await import('lenis'); lenis = new L({ lerp: 0.1, smoothWheel: true, syncTouch: false, anchors: true });
  lenis.on('scroll', frame); lenis.stop(); ready.then(() => lenis!.start()); // nothing moves behind the loading screen
  const loop = (t: number) => { lenis!.raf(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  const dlg = document.getElementById('menu'); // the open menu scrolls by itself
  if (dlg) new MutationObserver(() => (dlg.hasAttribute('open') ? lenis!.stop() : lenis!.start())).observe(dlg, { attributes: true, attributeFilter: ['open'] });
}
/** Takes the visitor to a place on the page. */
export function glide(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: 1.5, easing: (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2) });
  else scrollTo({ top: y, behavior: document.documentElement.classList.contains('still') ? 'auto' : 'smooth' });
}
