// The climb card's #1 row grows into a full-bleed ink field, then the statement lights up word by word.
// The section overlaps the end of the climb (CSS, armed only), so when its pin engages the card is
// still on screen: the ink starts exactly on the "you" row's box and grows from there.
// Scrubbed by native scroll (works with or without Lenis). Reduced motion: nothing armed.

export function initExpand() {
  const root = document.querySelector<HTMLElement>('[data-expand]');
  if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const field = root.querySelector<HTMLElement>('[data-field]');
  const words = [...root.querySelectorAll<HTMLElement>('.w')];
  // the visible "you" row (the laptop's list or the phone's, depending on the screen)
  const youRow = [...document.querySelectorAll<HTMLElement>('[data-climb] [data-you], [data-opener] [data-you]')].find((el) => el.offsetParent !== null) ?? null;
  if (!field) return;
  root.classList.add('armed');
  // The pinned box is 100svh tall. A phone's innerHeight changes as its browser bars hide and show; measuring
  // against the box keeps the field and the word timing still. Re-measured only when the width changes.
  const pin = root.querySelector<HTMLElement>('.pin') ?? root;
  let vh = pin.clientHeight || innerHeight;
  let vw = innerWidth;

  const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (k: number) => 1 - Math.pow(1 - k, 3);
  let start: { t: number; r: number; b: number; l: number; h: number; fs: string } | null = null;
  let lit = -1;
  let ticking = false;
  // the desktop choreography adds a tail (in screens) where the field holds while the next section slides
  // over it; the tail is not part of this scene's own progress
  let tail = 0;
  const readTail = () => { tail = (parseFloat(getComputedStyle(root).getPropertyValue('--tail')) || 0) * vh; };
  readTail();

  const fallback = () => {
    const w = innerWidth, h = vh, bw = Math.min(520, w * 0.9), bh = 56;
    return { t: (h - bh) / 2, r: (w - bw) / 2, b: (h - bh) / 2, l: (w - bw) / 2, h: bh, fs: '1rem' };
  };

  const frame = () => {
    ticking = false;
    const rr = root.getBoundingClientRect();
    const span = Math.max(1, rr.height - vh - tail);
    const pinned = rr.top <= 0;
    const p = clamp(-rr.top / span);
    if (!pinned) {
      start = null;
      field.style.setProperty('--vis', 'hidden');
      return;
    }
    if (!start) {
      const b = youRow?.getBoundingClientRect();
      start = b && b.width > 0 && b.bottom > 0 && b.top < vh
        ? { t: b.top, r: innerWidth - b.right, b: vh - b.bottom, l: b.left, h: b.height, fs: getComputedStyle(youRow!.querySelector('.nm') ?? youRow!).fontSize }
        : fallback();
    }
    const a = ease(clamp(p / 0.3));
    const k = 1 - a;
    field.style.setProperty('--vis', 'visible');
    field.style.setProperty('--ct', `${(start.t * k).toFixed(1)}px`);
    field.style.setProperty('--cr', `${(start.r * k).toFixed(1)}px`);
    field.style.setProperty('--cb', `${(start.b * k).toFixed(1)}px`);
    field.style.setProperty('--cl', `${(start.l * k).toFixed(1)}px`);
    field.style.setProperty('--ir', `${(4 * k).toFixed(1)}px`);
    field.style.setProperty('--tl', `${start.l}px`);
    field.style.setProperty('--tt', `${start.t}px`);
    field.style.setProperty('--th', `${start.h}px`);
    field.style.setProperty('--tf', start.fs);
    field.style.setProperty('--tag', `${clamp(1 - a * 3).toFixed(3)}`);
    field.style.setProperty('--st', `${clamp((p - 0.3) / 0.06).toFixed(3)}`);
    const n = Math.round(clamp((p - 0.3) / 0.55) * words.length);
    if (n !== lit) {
      lit = n;
      words.forEach((w, i) => w.classList.toggle('lit', i < n));
    }
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => {
    if (innerWidth === vw) return; // only the bars moved
    vw = innerWidth; vh = pin.clientHeight || innerHeight; start = null; readTail(); onScroll();
  }, { passive: true });
  frame();

  // Dim the unread words only while the section is on screen (keeps the text fully legible otherwise).
  new IntersectionObserver((es) => {
    root.classList.toggle('dim', es.some((e) => e.isIntersecting));
  }).observe(root);
}
