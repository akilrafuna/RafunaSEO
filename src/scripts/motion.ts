// Site-wide motion, one small module on every page. Everything here is an enhancement: the page is complete
// and visible without it, and under prefers-reduced-motion only the header behaviour and the stacked-panel
// scale (which follows the scroll position and moves nothing on its own) stay on.
//  - [data-rise]   headings rise word by word from a mask when they first come into view
//  - [data-play]   gets .play once it is in view (illustrations, lists that arrive as lists)
//  - [data-stack]  sticky panels: a panel recedes a little as the next one slides over it
//  - header        hides while scrolling down, returns on scroll up, stays out of the pinned climb
//  - [data-marquee] the city marquee speeds up with the scroll and runs backwards when you scroll up

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

function rise() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-rise]')];
  if (!els.length) return;
  const originals = new Map<HTMLElement, string>();
  els.forEach((el) => {
    // only plain-text headings; a heading with links or chips keeps its markup untouched
    if (el.children.length) return;
    originals.set(el, el.innerHTML);
    el.setAttribute('aria-label', (el.textContent ?? '').replace(/\s+/g, ' ').trim());
    let i = 0;
    const walk = (node: Node) => {
      [...node.childNodes].forEach((ch) => {
        if (ch.nodeType === Node.TEXT_NODE) {
          const parts = (ch.textContent ?? '').split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(part); return; }
            const outer = document.createElement('span');
            outer.className = 'rw';
            outer.setAttribute('aria-hidden', 'true');
            const inner = document.createElement('span');
            inner.textContent = part;
            inner.style.setProperty('--i', String(Math.min(i++, 10)));
            outer.append(inner);
            frag.append(outer);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === Node.ELEMENT_NODE && !(ch as HTMLElement).matches('svg, .chip, .sr')) {
          walk(ch);
        }
      });
    };
    walk(el);
    el.classList.add('rise-ready');
  });
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -12% 0px' });
  originals.forEach((_, el) => io.observe(el));
  // browser page translation (Chrome marks <html> with translated-*) works on whole sentences: give them back
  new MutationObserver((_, mo) => {
    if (!/translated-/.test(document.documentElement.className)) return;
    originals.forEach((html, el) => { el.innerHTML = html; el.removeAttribute('aria-label'); el.classList.remove('rise-ready', 'in'); });
    mo.disconnect();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
}

function play() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-play]')];
  if (!els.length) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target as HTMLElement;
    el.classList.add('play');
    io.unobserve(el);
    // once the arrival is over, drop the stagger delays so hover states answer at once
    setTimeout(() => el.classList.add('played'), 2600);
  }), { threshold: 0, rootMargin: '0px 0px 8% 0px' });
  els.forEach((el) => {
    // anything already on screen when the script runs plays at once (never left invisible)
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) { el.classList.add('will-play'); requestAnimationFrame(() => el.classList.add('play')); setTimeout(() => el.classList.add('played'), 2600); return; }
    el.classList.add('will-play');
    io.observe(el);
  });
}

function stack() {
  const groups = [...document.querySelectorAll<HTMLElement>('[data-stack]')];
  if (!groups.length) return;
  const items = groups.map((g) => [...g.querySelectorAll<HTMLElement>('[data-stack-item]')]);
  let ticking = false;
  const frame = () => {
    ticking = false;
    items.forEach((list) => list.forEach((el, i) => {
      const next = list[i + 1];
      if (!next) return;
      const a = el.getBoundingClientRect(), b = next.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, 1 - (b.top - a.top) / Math.max(1, a.height)));
      el.style.setProperty('--cover', p.toFixed(3));
    }));
  };
  const on = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', on, { passive: true });
  addEventListener('resize', on, { passive: true });
  frame();
}

function header() {
  const head = document.querySelector<HTMLElement>('.site-header');
  if (!head) return;
  const quiet = [...document.querySelectorAll<HTMLElement>('[data-quiet-head]')];
  // sections that say what colour passes under the header: data-head="ink" turns it ink, "paper" back to paper
  const fields = [...document.querySelectorAll<HTMLElement>('[data-head]')];
  const root = document.documentElement;
  let lastY = scrollY, ticking = false;
  const frame = () => {
    ticking = false;
    const y = scrollY, h = head.offsetHeight;
    if (document.querySelector('dialog[open]')) return;
    // the last field in page order that covers the header's middle wins (the sheets that slide over a pinned
    // field come later in the page, so they win over the field they cover)
    let ink = false;
    fields.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top <= h / 2 && r.bottom > h / 2) ink = el.dataset.head === 'ink';
    });
    root.classList.toggle('head-ink', ink);
    // the climb only needs the header out of the way where its card sticks to the top (phones, short screens);
    // the pinned statement needs it out of the way everywhere
    const climbQuiet = innerWidth < 1024 || innerHeight < 760;
    const inQuiet = quiet.some((el) => {
      if (el.dataset.quietHead === 'climb' && !climbQuiet) return false;
      const r = el.getBoundingClientRect();
      return r.top < h && r.bottom > h;
    });
    const down = y > lastY + 2, up = y < lastY - 2;
    if (y <= h) root.classList.remove('head-hidden');
    else if (inQuiet || down) root.classList.add('head-hidden');
    else if (up) root.classList.remove('head-hidden');
    root.classList.toggle('head-scrolled', y > h);
    lastY = y;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  // keyboard users: anything focused inside the header brings it back
  head.addEventListener('focusin', () => root.classList.remove('head-hidden'));
  frame();
}

function marquee() {
  const tracks = [...document.querySelectorAll<HTMLElement>('[data-marquee]')];
  if (!tracks.length) return;
  let lastY = scrollY, rate = 1, raf = 0, visible = false;
  const anims = () => tracks.flatMap((t) => t.getAnimations());
  const io = new IntersectionObserver((es) => { visible = es.some((e) => e.isIntersecting); });
  tracks.forEach((t) => io.observe(t));
  const tick = () => {
    const dy = scrollY - lastY;
    lastY = scrollY;
    const target = Math.max(-8, Math.min(8, 1 + dy * 0.35));
    rate += (target - rate) * 0.12;
    if (Math.abs(rate - 1) < 0.01 && Math.abs(dy) < 1) rate = 1;
    anims().forEach((a) => { a.playbackRate = rate; });
    raf = rate === 1 ? 0 : requestAnimationFrame(tick);
  };
  addEventListener('scroll', () => { if (visible && !raf) { lastY = scrollY - 1; raf = requestAnimationFrame(tick); } }, { passive: true });
}

header();
stack();
if (!still) {
  rise();
  play();
  marquee();
}
