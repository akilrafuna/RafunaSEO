// Site-wide motion, one small module on every page. Everything here is an enhancement: the page is complete and
// visible without it, and with reduced motion only the header behaviour stays on.
//  - [data-rise]   headings come up word by word when they first come into view
//  - [data-in]     gets .in once it is in view (things that arrive once: figures, rows, captions)
//  - header        hides while scrolling down, returns on scroll up; takes the tone of the section under it

const still = document.documentElement.classList.contains('still');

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


function arrive() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-in]')]; if (!els.length) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  els.forEach((el) => { el.classList.add('will-in'); io.observe(el); });
}

function header() {
  const head = document.querySelector<HTMLElement>('.site-header'); if (!head) return;
  // sections say what passes under the header: data-head="ink" is night, "paper" is day; data-clear keeps it see-through
  const fields = [...document.querySelectorAll<HTMLElement>('[data-head]')], root = document.documentElement;
  let lastY = scrollY, ticking = false;
  const frame = () => {
    ticking = false; const y = scrollY, h = head.offsetHeight;
    if (document.querySelector('dialog[open]')) return;
    let tone = '', clear = false; // the last section in page order that covers the header's middle wins
    fields.forEach((el) => { const r = el.getBoundingClientRect(); if (r.top <= h / 2 && r.bottom > h / 2) { tone = el.dataset.head!; clear = 'clear' in el.dataset; } });
    root.classList.toggle('head-ink', tone === 'ink'); root.classList.toggle('head-orange', tone === 'orange' && clear); root.classList.toggle('head-solid', !clear && y > 8);
    if (y <= h) root.classList.remove('head-hidden'); else if (y > lastY + 2) root.classList.add('head-hidden'); else if (y < lastY - 2) root.classList.remove('head-hidden');
    lastY = y;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  new MutationObserver(frame).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['data-head'] }); // the film changes from day to night under the header
  head.addEventListener('focusin', () => root.classList.remove('head-hidden')); // keyboard: anything focused in the header brings it back
  frame();
}

header();
if (!still) { rise(); arrive(); }
