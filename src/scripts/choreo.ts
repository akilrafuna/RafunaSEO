// Desktop scroll choreography for the home page: mouse or trackpad, 1024px and up, motion allowed.
// Loaded only where <html> carries .fx (set before the first paint by Base.astro). Phones, touch screens,
// reduced motion and no-JS never download it and keep the page exactly as it is without it.
//
// The layout it needs (overlaps, sticky stages, tails) is plain CSS in each section, under html.fx, so nothing
// jumps when this module arrives. Here we only write transform, opacity and clip-path from the scroll position,
// through ScrollTrigger. Lenis smooths the wheel and runs on GSAP's ticker, so every effect reads the same
// scroll position in the same frame. No snapping, no wheel capture: the page always scrolls at the reader's pace.
//
//   hero → climb            the climb arrives as a framed pane and opens to full bleed; the hero recedes under it
//   statement → channels    the ink field holds and recedes (scale, corners, shade) while channels slides over it
//   pricing → process       pricing tilts back on its bottom edge while the ink process field rises and locks in
//   process                 the four steps travel sideways under the pinned heading; the orange rail tracks them
//   process → proof         the process field recedes while proof slides over it
//   faq → close             the close waits under the FAQ (CSS sticky); here we only check that it fits the screen

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Undo = () => void;
const noop: Undo = () => {};
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (k: number) => k * k * (3 - 2 * k);
const inOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const $ = <T extends HTMLElement = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);

// A ScrollTrigger that hands its progress to a function, also right after every refresh (resize, fonts).
function scrub(vars: ScrollTrigger.StaticVars, apply: (p: number, st: ScrollTrigger) => void, measure?: () => void) {
  const st = ScrollTrigger.create({
    ...vars,
    onUpdate: (self) => apply(self.progress, self),
    onRefresh: (self) => { measure?.(); apply(self.progress, self); },
  });
  measure?.();
  apply(st.progress, st);
  return st;
}

// opener → statement: nothing pins. As the first screen scrolls away the photo rises faster than the page and
// grows a little, while the headline lags behind and fades, so the two drift apart.
function openerOut(): Undo {
  const root = $('[data-opener]');
  const copy = root && $('[data-op-copy]', root);
  const shot = root && $('[data-op-shot]', root);
  if (!root || !copy || !shot) return noop;
  const st = scrub({ trigger: root, start: 'top top', end: 'bottom top' }, (p) => {
    copy.style.transform = `translate3d(0, ${(p * 160).toFixed(1)}px, 0)`;
    copy.style.opacity = (1 - 0.85 * p).toFixed(3);
    // the photo keeps its place: the statement's ink field grows out of its #1 row (scripts/expand.ts)
    shot.style.transform = `scale(${(1 + 0.05 * p).toFixed(4)})`;
  });
  return () => { st.kill(); copy.style.transform = ''; copy.style.opacity = ''; shot.style.transform = ''; };
}

// A pinned field holds while the next section slides over it: it settles back (scale, a small rise),
// takes rounded corners and goes into shade. `tail` is the share of a screen the next section overlaps
// while the field is still pinned (the CSS --tail of the field's section).
function recede(stage: HTMLElement, shade: HTMLElement | null, next: HTMLElement, tail: number): Undo {
  const set = (p: number) => {
    if (p <= 0) { stage.style.transform = ''; stage.style.borderRadius = ''; if (shade) shade.style.opacity = ''; return; }
    const k = smooth(p);
    stage.style.transform = `translate3d(0, ${(-2.5 * k).toFixed(3)}%, 0) scale(${(1 - 0.075 * k).toFixed(4)})`;
    stage.style.borderRadius = `${(28 * clamp(k * 3)).toFixed(2)}px`;
    if (shade) shade.style.opacity = (0.62 * k).toFixed(3);
  };
  const st = scrub({ trigger: next, start: 'top bottom', end: `top ${Math.round((1 - tail) * 100)}%` }, (p) => set(p));
  return () => { st.kill(); set(0); };
}

// statement → channels
function statementToChannels(): Undo {
  const field = $('[data-expand].armed');
  const pin = field && $('.pin', field);
  const next = $('.channels');
  if (!field || !pin || !next) return noop;
  return recede(pin, $('.shade', field), next, 0.8);
}

// channels: each card holds the screen; as the next arrives it shrinks into a ball with its icon and rises above
// it. Maps waits in the middle, moves left for Google (half and half), then both move left for the AI ball.
// With all three in a row the balls open into three tall cards and their content appears.
// All in scroll pixels from the list's top; the margins that give the scroll room are in Channels.astro.
const ORB_ICONS = [
  // map pin
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/></svg>',
  // search
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
  // robot
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 20v-0M2 13v3M22 13v3"/><circle cx="12" cy="3.5" r="1"/><circle cx="9" cy="13.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="13.5" r="1.3" fill="currentColor" stroke="none"/><path d="M9.5 17h5"/></svg>',
];
function channelsTrio(): Undo {
  const section = $('.channels');
  const rows = $('.channels [data-stack]');
  const items = [...document.querySelectorAll<HTMLElement>('.channels [data-stack-item]')];
  if (!section || !rows || items.length !== 3) return noop;
  section.classList.add('trio-on');
  const cid = (el: HTMLElement, from: HTMLElement) => { for (const k of from.getAttributeNames()) if (k.startsWith('data-astro-cid')) el.setAttribute(k, ''); return el; };
  const parts = items.map((it, i) => {
    const full = [...it.querySelectorAll<HTMLElement>(':scope > .txt, :scope > .ui')];
    const mini = cid(document.createElement('div'), it);
    mini.className = 'mini'; mini.setAttribute('aria-hidden', 'true');
    const n = cid(document.createElement('p'), it); n.className = 'tn'; n.textContent = String(i + 1).padStart(2, '0');
    mini.append(n);
    const t = it.querySelector('.t'); if (t) mini.append(t.cloneNode(true));
    const ui = it.querySelector('.ui')?.cloneNode(true) as HTMLElement | undefined;
    if (ui) { ui.classList.remove('play'); ui.classList.add('will-play'); ui.removeAttribute('data-play'); mini.append(ui); }
    const orb = cid(document.createElement('span'), it); orb.className = 'orb'; orb.setAttribute('aria-hidden', 'true'); orb.innerHTML = ORB_ICONS[i];
    it.append(mini, orb);
    return { it, full, mini, orb, kids: [...mini.children] as HTMLElement[], ui, played: false };
  });
  const D = 84, R = D / 2, band = 120, gap = 20;
  let top = 0, H = 0, vh = 0, W = 0, cw = 0;
  // where each card's own content sits inside it, to shrink it as one piece (read once per layout)
  let offs: { el: HTMLElement; x: number; y: number }[][] = [];
  const measure = () => {
    vh = innerHeight; H = items[0].offsetHeight; W = items[0].offsetWidth; cw = (W - 2 * gap) / 3;
    top = rows.getBoundingClientRect().top + scrollY;
    parts.forEach((x, i) => { x.mini.style.left = `${i * (cw + gap)}px`; x.mini.style.width = `${cw}px`; x.mini.style.top = `${band}px`; });
    offs = parts.map((x) => x.full.map((el) => ({ el, x: el.offsetLeft, y: el.offsetTop })));
  };
  const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
  const soft = (k: number) => k * k * k * (k * (k * 6 - 15) + 10); // smootherstep: no sudden starts or stops
  type Box = { l: number; t: number; w: number; h: number };
  const mixBox = (a: Box, b: Box, k: number): Box => ({ l: lerp(a.l, b.l, k), t: lerp(a.t, b.t, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });
  // the corners round as the box closes in: from 4px to half its shortest side, which is a circle at the end
  const clip = (b: Box, round: number) => {
    const r = lerp(4, Math.min(b.w, b.h) / 2, round);
    return `inset(${b.t.toFixed(1)}px ${(W - b.l - b.w).toFixed(1)}px ${(H - b.t - b.h).toFixed(1)}px ${b.l.toFixed(1)}px round ${r.toFixed(1)}px)`;
  };
  const render = (local: number) => {
    const U = H + 0.7 * vh, len = 0.55 * vh;
    const at = (n: number) => clamp((local - (n * U - vh - 80)) / len);
    const k1 = soft(at(1)), k2 = soft(at(2)), k3 = soft(at(3));
    const e4 = soft(clamp((local - (3 * U - 0.35 * vh - 80)) / (0.5 * vh)));
    const colL = [0, 1, 2].map((i) => i * (cw + gap));
    const cols = colL.map((l) => l + cw / 2);
    // where each ball's centre is, phase by phase: Maps waits in the middle, then half and half, then three columns
    const cx = [lerp(lerp(W / 2, W / 4, k2), cols[0], k3), lerp(W * 3 / 4, cols[1], k3), cols[2]];
    const shrink = [k1, k2, k3];
    const cy = band / 2;
    const card: Box = { l: 0, t: band, w: W, h: H - band };
    parts.forEach((x, i) => {
      const ball: Box = { l: cx[i] - R, t: cy - R, w: D, h: D };
      const col: Box = { l: colL[i], t: band, w: cw, h: H - band };
      const k = shrink[i];
      let box: Box;
      if (e4 > 0) { box = mixBox(ball, col, e4); x.it.style.clipPath = clip(box, 1 - e4); }
      else { box = mixBox(card, ball, k); x.it.style.clipPath = k > 0 ? clip(box, k) : clip(card, 0); }
      // the card's content shrinks with its box, as one piece, then gives way to the icon
      const s = box.w / W, fo = (1 - clamp((k - 0.5) / 0.3)).toFixed(3);
      offs[i]?.forEach(({ el, x: ox, y: oy }) => {
        el.style.opacity = e4 > 0 ? '0' : fo;
        el.style.transformOrigin = '0 0';
        el.style.transform = k > 0 && e4 === 0 ? `translate3d(${(box.l + ox * s - ox).toFixed(1)}px, ${(box.t + (oy - band) * s - oy).toFixed(1)}px, 0) scale(${s.toFixed(4)})` : '';
      });
      const ok = clamp((k - 0.6) / 0.3) * (1 - clamp(e4 * 4));
      x.orb.style.opacity = ok.toFixed(3);
      x.orb.style.transform = `translate3d(${(cx[i] - R).toFixed(1)}px, ${(cy - R).toFixed(1)}px, 0) scale(${(0.7 + 0.3 * clamp((k - 0.6) / 0.4)).toFixed(3)})`;
      // the three cards grow back out of the balls, content included (the opposite of the shrink)
      if (e4 > 0) {
        const sm = box.w / cw;
        x.mini.style.opacity = '1';
        x.mini.style.transformOrigin = '0 0';
        x.mini.style.transform = `translate3d(${(box.l - colL[i]).toFixed(1)}px, ${(box.t - band).toFixed(1)}px, 0) scale(${sm.toFixed(4)})`;
        const co = clamp((e4 - 0.2) / 0.45).toFixed(3);
        x.kids.forEach((el) => { el.style.opacity = co; });
      } else {
        x.mini.style.opacity = '0';
      }
      if (x.ui && !x.played && e4 > 0.75) { x.played = true; x.ui.classList.add('play'); }
    });
  };
  // the scene trails the scroll a little and settles, like the rest of the page under Lenis, so it never snaps
  let target = 0, cur = NaN;
  const st = scrub({ trigger: rows, start: 'top bottom', end: 'bottom top' }, (_p, self) => {
    target = self.scroll() - top;
    if (Number.isNaN(cur)) { cur = target; render(cur); }
  }, () => { measure(); if (!Number.isNaN(cur)) render(cur); });
  const tick = () => {
    if (Number.isNaN(cur)) return;
    const d = target - cur;
    if (Math.abs(d) < 0.25) { if (d !== 0) { cur = target; render(cur); } return; }
    cur += d * (1 - Math.pow(1 - 0.14, gsap.ticker.deltaRatio()));
    render(cur);
  };
  gsap.ticker.add(tick);
  return () => {
    st.kill(); gsap.ticker.remove(tick); section.classList.remove('trio-on');
    parts.forEach((x) => {
      x.mini.remove(); x.orb.remove(); x.it.style.clipPath = '';
      x.full.forEach((el) => { el.style.opacity = ''; el.style.transform = ''; el.style.transformOrigin = ''; });
    });
  };
}

// pricing → process: the hinge is pricing's bottom edge
function pricingToProcess(): Undo {
  const pricing = $('.pricing');
  const proc = $('.process');
  if (!pricing || !proc) return noop;
  const set = (p: number) => {
    if (p <= 0) { pricing.style.transform = ''; pricing.style.transformOrigin = ''; pricing.style.opacity = ''; return; }
    const k = inOut(p);
    pricing.style.transformOrigin = '50% 100%';
    pricing.style.transform = `perspective(1600px) rotateX(${(3 * k).toFixed(3)}deg) scale(${(1 - 0.03 * k).toFixed(4)})`;
    pricing.style.opacity = (1 - 0.4 * k).toFixed(3);
  };
  const st = scrub({ trigger: proc, start: 'top bottom', end: 'top 25%' }, (p) => set(p));
  return () => { st.kill(); set(0); };
}

// process: nothing pins; the four steps rise at staggered speeds while the section passes (later steps travel
// further), so they line up in the middle of the pass and fan out above and below it
function processDrift(): Undo {
  const steps = [...document.querySelectorAll<HTMLElement>('.process ol > li')];
  const proc = $('.process');
  if (!proc || !steps.length) return noop;
  const st = scrub({ trigger: proc, start: 'top bottom', end: 'bottom top' }, (p) => {
    steps.forEach((li, i) => { li.style.transform = `translate3d(0, ${((0.5 - p) * (36 + i * 34)).toFixed(1)}px, 0)`; });
  });
  return () => { st.kill(); steps.forEach((li) => { li.style.transform = ''; }); };
}

// process → proof: the proof arrives as a paper dot at the bottom edge of the ink field, rides up with the
// page, then opens into the whole section (Proof.astro draws the paper as a circle of radius --r)
function proofDot(): Undo {
  const proof = $('.proof');
  if (!proof) return noop;
  let rMax = 0;
  const measure = () => { rMax = Math.hypot(innerWidth / 2, proof.offsetHeight + 160); };
  // the content waits under the ink and fades in as the paper reaches it (a few direct children, no reflow)
  const kids = [...proof.children] as HTMLElement[];
  const st = scrub({ trigger: proof, start: 'top bottom', end: 'top 8%' }, (p) => {
    const k = smooth(clamp((p - 0.1) / 0.6));
    proof.style.setProperty('--r', `${(7 + (rMax - 7) * k).toFixed(1)}px`);
    const o = clamp((p - 0.45) / 0.35).toFixed(3);
    kids.forEach((el) => { el.style.opacity = o; });
  }, measure);
  return () => { st.kill(); proof.style.removeProperty('--r'); kids.forEach((el) => { el.style.opacity = ''; }); };
}

// faq → close: the curtain only makes sense when the whole close fits on the screen
function closeCurtain(): Undo {
  const wrap = $('.curtain');
  const close = wrap && $('.close', wrap);
  if (!wrap || !close) return noop;
  const check = () => wrap.classList.toggle('no-lift', close.offsetHeight > innerHeight - 24);
  check();
  ScrollTrigger.addEventListener('refreshInit', check);
  return () => { ScrollTrigger.removeEventListener('refreshInit', check); wrap.classList.remove('no-lift'); };
}

export function startChoreo() {
  gsap.registerPlugin(ScrollTrigger);

  // smooth wheel on GSAP's clock: one frame, one scroll position for every effect
  const lenis = new Lenis({ smoothWheel: true, syncTouch: false, lerp: 0.12, autoRaf: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  const mm = gsap.matchMedia();
  // effects are created top to bottom, so ScrollTrigger refreshes them in page order
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const undo = [openerOut(), statementToChannels(), channelsTrio(), pricingToProcess(), processDrift(), proofDot()];
    return () => undo.forEach((f) => f());
  });
  mm.add('(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)', () => {
    const undo = [closeCurtain()];
    return () => undo.forEach((f) => f());
  });

  // the page changes height after load (web fonts, FAQ answers opening): measure again, once it settles
  let t = 0;
  const later = () => { clearTimeout(t); t = window.setTimeout(() => ScrollTrigger.refresh(), 160); };
  new ResizeObserver(later).observe(document.body);
  document.fonts?.ready.then(later);
}
