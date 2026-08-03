/* ═══════════════════════════════════════════════════════════
   RAFUNA SEO — v2 · main.js
   Scroll narrative engine: Lenis + GSAP ScrollTrigger.
   Every scroll-linked animation is a beat in the argument.
   ═══════════════════════════════════════════════════════════ */

(() => {
'use strict';

const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOUCH   = window.matchMedia('(hover: none), (pointer: coarse)').matches;

const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const hasGSAP = !!(gsap && ScrollTrigger);
if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

/* ──────────────────────────────────────────────────────────
   1 · SMOOTH SCROLL
   ────────────────────────────────────────────────────────── */
let lenis = null;

function initScroll() {
  if (REDUCED || !window.Lenis || !hasGSAP) return;

  lenis = new window.Lenis({
    lerp: 0.085,
    wheelMultiplier: 1,
    touchMultiplier: 1.6,
    smoothWheel: true,
    autoRaf: false
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

const scrollTo = (target, offset = 0) => {
  if (lenis) lenis.scrollTo(target, { offset, duration: 1.35 });
  else {
    const el = typeof target === 'string' ? $(target) : target;
    el && el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
  }
};

/* ──────────────────────────────────────────────────────────
   2 · i18n  (data-al / data-en)
   ────────────────────────────────────────────────────────── */
const I18N_NODES = () => $$('[data-al][data-en]');
let LANG = 'sq';

function applyLang(lang) {
  LANG = lang;
  document.documentElement.lang = lang === 'sq' ? 'sq' : 'en';
  document.body.dataset.lang = lang;

  I18N_NODES().forEach(el => {
    const val = lang === 'sq' ? el.dataset.al : el.dataset.en;
    if (val == null) return;
    el.innerHTML = val;
    delete el.dataset.raw;   // the split cache is now stale — force a re-split
  });

  $$('.lang__btn').forEach(b => b.classList.toggle('is-on', b.dataset.setlang === lang));

  initReveals();
  updateChapter(currentChapterEl);
  if (hasGSAP) ScrollTrigger.refresh();
}

function initLang() {
  const saved = localStorage.getItem('rafuna-lang');
  const guess = (navigator.language || '').toLowerCase().startsWith('sq') ? 'sq' : null;
  applyLang(saved || guess || 'sq');

  $$('.lang__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const l = btn.dataset.setlang;
      if (l === LANG) return;
      localStorage.setItem('rafuna-lang', l);
      applyLang(l);
    });
  });
}

/* ──────────────────────────────────────────────────────────
   3 · SPLIT-LINE REVEALS
   Splits on <br>, wraps each line in an overflow-hidden mask.
   Re-runnable (language switch rebuilds the DOM).
   ────────────────────────────────────────────────────────── */
let revealTriggers = [];
let introDone = false;   // hero is driven by the preloader hand-off, not by scroll

function splitEl(el) {
  if (el.dataset.raw == null) el.dataset.raw = el.innerHTML;
  const lines = el.dataset.raw.split(/<br\s*\/?>/i);
  el.innerHTML = lines
    .map(l => `<span class="sl"><span>${l.trim()}</span></span>`)
    .join('');
  return $$('.sl > span', el);
}

// Character-level split — borrowed from NIB. Each mask holds one word so wraps
// stay natural; inside a word each glyph is a `.ch` we can stagger individually.
function splitEl_Chars(el) {
  if (el.dataset.raw == null) el.dataset.raw = el.innerHTML;
  const lines = el.dataset.raw.split(/<br\s*\/?>/i);
  el.innerHTML = lines.map(line => {
    const words = line.trim().split(/(\s+)/).map(tok => {
      if (/^\s+$/.test(tok)) return `<span class="sp">&nbsp;</span>`;
      const chars = [...tok].map(c => `<span class="ch">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
      return `<span class="w">${chars}</span>`;
    }).join('');
    // The default `.sl > span` mask (translateY 105%) would hide everything even
    // though we're animating .ch individually — cancel it here and drive the .ch.
    return `<span class="sl"><span style="transform:none">${words}</span></span>`;
  }).join('');
  const chars = $$('.ch', el);
  chars.forEach(c => { c.style.transform = 'translateY(105%)'; });
  return { lines: $$('.sl > span', el), chars };
}

function initReveals() {
  revealTriggers.forEach(t => t.kill());
  revealTriggers = [];

  // Hero title uses character-level splits (per-glyph stagger reads richer);
  // section h2s use line splits (per-line is cleaner at scan-density).
  $$('.hero__title .line').forEach(el => {
    const { chars } = splitEl_Chars(el);
    if (REDUCED || !hasGSAP) { chars.forEach(c => (c.style.transform = 'none')); return; }
    if (introDone) gsap.set(chars, { y: '0%' });
  });

  const targets = $$('.h2').filter(h => !h.closest('.method__track'));

  targets.forEach(el => {
    const inners = splitEl(el);

    if (REDUCED || !hasGSAP) { inners.forEach(i => (i.style.transform = 'none')); return; }

    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
      gsap.set(inners, { y: '0%' });
      return;
    }

    const tw = gsap.to(inners, {
      y: '0%', duration: 1.05, ease: 'power4.out', stagger: 0.075,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
    if (tw.scrollTrigger) revealTriggers.push(tw.scrollTrigger);
  });

  // method steps are inside a horizontal track — just show them
  $$('.method__track .h2').forEach(el => {
    if (!el.querySelector('.sl')) splitEl(el);
    $$('.sl > span', el).forEach(i => (i.style.transform = 'none'));
  });

  // generic soft fade-ups
  if (!REDUCED && hasGSAP) {
    $$('.lede, .eyebrow, .hero__sub').forEach(el => {
      if (el.closest('.hero') || el.closest('.method__track')) return;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;
      const tw = gsap.from(el, {
        y: 22, opacity: 0, duration: .9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true }
      });
      if (tw.scrollTrigger) revealTriggers.push(tw.scrollTrigger);
    });
  }
}

/* ──────────────────────────────────────────────────────────
   4 · CUSTOM CURSOR + MAGNETIC BUTTONS
   ────────────────────────────────────────────────────────── */
function initCursor() {
  if (TOUCH || REDUCED) return;
  const cur  = $('.cursor');
  const dot  = $('.cursor__dot');
  const ring = $('.cursor__ring');
  if (!cur) return;

  let mx = innerWidth / 2, my = innerHeight / 2;
  let rx = mx, ry = my;

  addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cur.classList.add('is-on');
  }, { passive: true });

  const loop = () => {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    dot.style.transform  = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  };
  loop();

  const HOVERABLE = 'a, button, .territory__list li, .plan, .fact, .card, input, textarea, [data-cursor]';
  addEventListener('mouseover', e => {
    const t = e.target.closest(HOVERABLE);
    cur.classList.toggle('is-hover', !!t && t.dataset.cursor !== 'hide');
    cur.classList.toggle('is-hide', !!t && t.dataset.cursor === 'hide');
  }, { passive: true });
  addEventListener('mouseout', e => {
    if (!e.relatedTarget || !e.relatedTarget.closest(HOVERABLE)) {
      cur.classList.remove('is-hover', 'is-hide');
    }
  }, { passive: true });

  // magnetic
  if (!hasGSAP) return;
  $$('.magnetic').forEach(el => {
    const strength = 0.32;
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - (r.left + r.width / 2)) * strength,
        y: (e.clientY - (r.top + r.height / 2)) * strength * 1.4,
        duration: .5, ease: 'power3.out'
      });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1, .4)' });
    });
  });
}

/* ──────────────────────────────────────────────────────────
   5 · HERO CANVAS — "the searchlight"
   A field of dim signals. Only what your pointer touches is
   visible. One dot — yours — is already lit.
   ────────────────────────────────────────────────────────── */
function initField() {
  const cv = $('#field');
  if (!cv || REDUCED) return;
  const ctx = cv.getContext('2d', { alpha: true });

  let W = 0, H = 0, dpr = 1, dots = [], hero = null, raf = 0;
  let px = -9999, py = -9999, tx = -9999, ty = -9999;
  let auto = TOUCH;
  const R = () => Math.min(300, Math.max(170, Math.min(W, H) * 0.28));

  function build() {
    const rect = cv.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    W = rect.width; H = rect.height;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const gap = W < 700 ? 34 : 28;
    dots = [];
    for (let y = gap * 0.5; y < H; y += gap) {
      for (let x = gap * 0.5; x < W; x += gap) {
        dots.push({
          x: x + (Math.random() - .5) * gap * .55,
          y: y + (Math.random() - .5) * gap * .55,
          p: Math.random() * Math.PI * 2,
          s: 0.45 + Math.random() * 0.75
        });
      }
    }
    // "your business" — one signal already lit, off to the right
    hero = dots.reduce((best, d) => {
      const score = -Math.hypot(d.x - W * 0.74, d.y - H * 0.36);
      return (!best || score > best.score) ? { d, score } : best;
    }, null).d;
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const rad = R();

    if (auto) { // no pointer: sweep a slow searchlight
      tx = W * (0.5 + 0.34 * Math.sin(t / 4200));
      ty = H * (0.5 + 0.26 * Math.cos(t / 3100));
    }
    px += (tx - px) * 0.09;
    py += (ty - py) * 0.09;

    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      const breathe = 0.5 + 0.5 * Math.sin(t / 2600 + d.p);
      const dist = Math.hypot(d.x - px, d.y - py);
      const near = clamp(1 - dist / rad, 0, 1);
      const lit  = near * near;

      if (d === hero) continue;

      const a = 0.045 + breathe * 0.035 + lit * 0.72;
      const sz = d.s * (1 + lit * 1.7);
      ctx.fillStyle = `rgba(237,234,227,${a})`;
      ctx.fillRect(d.x - sz / 2, d.y - sz / 2, sz, sz);
    }

    // the lit one
    if (hero) {
      const pulse = 0.55 + 0.45 * Math.sin(t / 900);
      const g = ctx.createRadialGradient(hero.x, hero.y, 0, hero.x, hero.y, 46 + pulse * 16);
      g.addColorStop(0, `rgba(201,243,29,${0.16 + pulse * 0.12})`);
      g.addColorStop(1, 'rgba(201,243,29,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(hero.x, hero.y, 46 + pulse * 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `rgba(201,243,29,${0.75 + pulse * 0.25})`;
      ctx.beginPath(); ctx.arc(hero.x, hero.y, 2.4, 0, Math.PI * 2); ctx.fill();
    }

    raf = requestAnimationFrame(draw);
  }

  addEventListener('mousemove', e => {
    const r = cv.getBoundingClientRect();
    if (e.clientY > r.bottom) return;
    auto = false; tx = e.clientX - r.left; ty = e.clientY - r.top;
  }, { passive: true });

  addEventListener('resize', () => { build(); }, { passive: true });

  build();
  px = tx = W * 0.5; py = ty = H * 0.5;
  raf = requestAnimationFrame(draw);

  // stop painting when the hero has left the screen
  if (hasGSAP) {
    ScrollTrigger.create({
      trigger: '.hero',
      start: 'bottom top',
      onEnter:     () => { cancelAnimationFrame(raf); raf = 0; },
      onLeaveBack: () => { if (!raf) raf = requestAnimationFrame(draw); }
    });
  }
}

/* ──────────────────────────────────────────────────────────
   6 · HEADER · PROGRESS · CHAPTERS · MENU
   ────────────────────────────────────────────────────────── */
let currentChapterEl = null;

function updateChapter(sec) {
  if (!sec) return;
  currentChapterEl = sec;
  const num  = sec.dataset.chapter || '00';
  const name = (LANG === 'sq' ? sec.dataset.chapterAl : sec.dataset.chapterEn) || '';
  const nEl = $('#chapNum'), tEl = $('#chapName');
  if (!nEl || !tEl) return;
  if (tEl.textContent === name) { nEl.textContent = num; return; }
  tEl.style.opacity = '0';
  setTimeout(() => { nEl.textContent = num; tEl.textContent = name; tEl.style.opacity = '1'; }, 180);
}

function initChrome() {
  const head = $('#head');
  const bar  = $('#progressBar');
  const fab  = $('.whatsapp');
  let last = 0;

  const onScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';

    head.classList.toggle('is-stuck', y > 40);
    head.classList.toggle('is-hidden', y > 400 && y > last && !$('#menu').classList.contains('is-open'));
    if (fab) fab.classList.toggle('is-in', y > innerHeight * 0.7);
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (hasGSAP) {
    $$('[data-chapter]').forEach(sec => {
      ScrollTrigger.create({
        trigger: sec, start: 'top 60%', end: 'bottom 40%',
        onEnter:     () => updateChapter(sec),
        onEnterBack: () => updateChapter(sec)
      });
    });
  }

  // menu
  const burger = $('#burger'), menu = $('#menu');
  $$('.menu__list a').forEach((a, i) => a.style.setProperty('--d', i));
  const setMenu = open => {
    menu.classList.toggle('is-open', open);
    burger.classList.toggle('is-on', open);
    burger.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    if (lenis) open ? lenis.stop() : lenis.start();
    document.body.classList.toggle('is-locked', open && !lenis);
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // anchors
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const el = $(id);
      if (!el) return;
      e.preventDefault();
      const wasOpen = menu.classList.contains('is-open');
      setMenu(false);
      setTimeout(() => scrollTo(el), wasOpen ? 450 : 0);
    });
  });
}

/* ──────────────────────────────────────────────────────────
   7 · ACT ONE — THE SERP  (pinned, scrubbed)
   Typed query → the scroll past everyone → the verdict.
   ────────────────────────────────────────────────────────── */
function initReality() {
  if (!hasGSAP || REDUCED) {
    const q = $('#serpQuery'); if (q) q.textContent = 'klinikë dentare prishtinë';
    const v = $('#verdict'); if (v) v.style.opacity = 1;
    // show the end state of the act — without this it reads "you are #1"
    // in the middle of the section arguing that nobody can find you
    const r = $('#rankNum'); if (r) r.textContent = '47';
    return;
  }

  const QUERY = 'klinikë dentare prishtinë';
  const qEl = $('#serpQuery');
  const list = $('#serpList');
  const vp   = $('.serp__viewport');
  const rank = $('#rankNum');
  const rankWrap = $('.reality__rankNum');
  const verdict = $('#verdict');
  const you = $('#serpYou');
  if (!list || !vp) return;

  // Timeline runs 0 → 8.4. Text side effects are driven off ScrollTrigger.progress
  // rather than tween onUpdate: invalidateOnRefresh (fired on every resize) clears
  // recorded tween values, and a completed proxy tween never re-fires its onUpdate,
  // which would silently leave the query and the rank frozen at stale text.
  const TOTAL = 8.4;
  const phase = (p, a, b) => clamp((p - a / TOTAL) / ((b - a) / TOTAL), 0, 1);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.reality',
      start: 'top top',
      // px, not '%': a percentage end resolves against the trigger's own height,
      // which the pin-spacer then grows — that feeds back and explodes the page.
      end: () => '+=' + innerHeight * 3.4,
      pin: '.reality__pin',
      scrub: 0.8,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: self => {
        const p = self.progress;

        qEl.textContent = QUERY.slice(0, Math.round(phase(p, 0, 1.1) * QUERY.length));

        const n = Math.round(1 + phase(p, 1.3, 5.7) * 46);
        rank.textContent = n;
        rankWrap.style.color = n <= 3 ? 'var(--acid)' : n <= 10 ? 'var(--bone)' : 'var(--red)';
      }
    }
  });

  // linear so the counter and the list stay locked to each other
  tl.to(list, {
    y: () => -Math.max(0, list.scrollHeight - vp.clientHeight),
    duration: 4.4, ease: 'none'
  }, 1.3);

  tl.fromTo(you, { opacity: .25 }, { opacity: 1, duration: .6 }, 5.1);
  tl.to({}, { duration: .7 }, 5.7);            // let it land
  tl.to(verdict, { opacity: 1, duration: 1 }, 6.2);
  tl.from('.verdict__num', { y: 70, duration: 1, ease: 'power3.out' }, 6.3);
  tl.from('.verdict__txt', { y: 34, opacity: 0, duration: .9, ease: 'power3.out' }, 6.5);
  tl.to({}, { duration: 1.2 }, 7.2);           // hold the verdict
}

/* ──────────────────────────────────────────────────────────
   8 · THE COST — counters
   ────────────────────────────────────────────────────────── */
function initCounters() {
  $$('.fact__num').forEach(el => {
    const target = parseFloat(el.dataset.count || '0');
    const pre = el.dataset.prefix || '';
    const suf = el.dataset.suffix || '';
    const write = v => { el.textContent = pre + Math.round(v) + suf; };

    if (!hasGSAP || REDUCED) { write(target); return; }
    write(0);
    const o = { v: 0 };
    gsap.to(o, {
      v: target, duration: 1.9, ease: 'power2.out',
      onUpdate: () => write(o.v),
      scrollTrigger: { trigger: el, start: 'top 82%', once: true }
    });
  });
}

/* ──────────────────────────────────────────────────────────
   9 · THE METHOD — horizontal act
   ────────────────────────────────────────────────────────── */
function initMethod() {
  if (!hasGSAP || REDUCED) return;
  const track = $('#methodTrack');
  const bar   = $('#methodBar');
  if (!track) return;

  const distance = () => Math.max(0, track.scrollWidth - innerWidth);

  const sweep = gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: '.method',
      start: 'top top',
      end: () => '+=' + (distance() + innerHeight * 0.4),
      pin: '.method__pin',
      scrub: 0.9,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: self => { if (bar) bar.style.width = (self.progress * 100).toFixed(2) + '%'; }
    }
  });

  // each step's content drifts in as it enters the viewport horizontally
  $$('.method .step').forEach((step, i) => {
    if (i === 0) return;
    gsap.from(step.querySelectorAll('.step__head, .step__claim, .step__list li, .step__time'), {
      y: 40, opacity: 0, duration: .8, stagger: .045, ease: 'power3.out',
      scrollTrigger: { trigger: step, containerAnimation: sweep, start: 'left 78%', once: true }
    });
  });
}

/* ──────────────────────────────────────────────────────────
   10 · THE RESULT — the climb from #47 to #1
   ────────────────────────────────────────────────────────── */
function initClimb() {
  const board = $('#climbBoard');
  const you   = $('#climbYou');
  const num   = $('#climbNum');
  const pos   = $('#climbYouPos');
  if (!board || !you) return;

  const rows = $$('.climb__row:not(.climb__row--you)', board);
  const rowNums = rows.map(r => r.querySelector('span'));

  // Everyone you overtake gets pushed down a place. Without this the board
  // ends up showing two #1s, which wrecks the whole point of the section.
  const renumber = yours => {
    rowNums.forEach((el, i) => {
      const n = yours <= i + 1 ? i + 2 : i + 1;
      if (el.textContent !== String(n)) el.textContent = n;
    });
  };

  const layout = () => {
    const h = rows[0] ? rows[0].offsetHeight : 48;
    const padding = 16;
    board.style.minHeight = (h * (rows.length + 1) + padding) + 'px';
    return h;
  };

  if (!hasGSAP || REDUCED) {
    // no scrub to move things: render the finished board directly. The rows must
    // still be pushed down a slot or the absolutely-positioned "you" row lands
    // straight on top of the current #1.
    const h = layout();
    rows.forEach(r => { r.style.transform = `translateY(${h}px)`; });
    num.textContent = '1';
    pos.textContent = '1';
    you.classList.add('is-won');
    renumber(1);
    return;
  }

  let rowH = layout();
  gsap.set(you, { y: () => rowH * rows.length });

  // Same contract as the SERP act: text is a function of progress, not of a proxy tween.
  const TOTAL = 4.8;
  const phase = (p, a, b) => clamp((p - a / TOTAL) / ((b - a) / TOTAL), 0, 1);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.climb',
      start: 'top top',
      end: () => '+=' + innerHeight * 2.2,
      pin: '.climb__pin',
      scrub: 0.9,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onRefresh: () => { rowH = layout(); },
      onUpdate: self => {
        const n = Math.round(47 - phase(self.progress, .6, 3.8) * 46);
        num.textContent = n;
        pos.textContent = n;
        you.classList.toggle('is-won', n <= 3);
        renumber(n);
      }
    }
  });

  tl.to({}, { duration: .6 }, 0);
  tl.to(you,  { y: 0, duration: 3.2, ease: 'none' }, .6);
  tl.to(rows, { y: () => rowH, duration: 3.2, ease: 'none' }, .6);
  tl.to({}, { duration: 1 }, 3.8);

  addEventListener('resize', () => { rowH = layout(); }, { passive: true });
}

/* ──────────────────────────────────────────────────────────
   11 · TERRITORY — the network draws itself
   ────────────────────────────────────────────────────────── */
function initTerritory() {
  const svg = $('.mapsvg');
  if (!svg) return;

  const lines = $$('.map__links line', svg);
  const pins  = $$('.pin', svg);

  if (hasGSAP && !REDUCED) {
    lines.forEach(l => {
      const len = l.getTotalLength();
      l.style.strokeDasharray = len;
      l.style.strokeDashoffset = len;
    });
    gsap.set(pins, { opacity: 0 });

    const tl = gsap.timeline({ scrollTrigger: { trigger: '.territory', start: 'top 65%', once: true } });
    tl.to(lines, { strokeDashoffset: 0, duration: 1.3, stagger: .055, ease: 'power2.inOut' })
      .to(pins,  { opacity: 1, duration: .5, stagger: .06, ease: 'power2.out' }, .45)
      .from($$('.pin__dot', svg), { scale: 0, duration: .7, stagger: .06, ease: 'back.out(2.4)', transformOrigin: 'center' }, .45);

    // Prishtina keeps breathing
    gsap.to('.pin[data-city="pr"] .pin__halo', {
      scale: 1.45, opacity: .35, duration: 2, repeat: -1, yoyo: true,
      ease: 'sine.inOut', transformOrigin: 'center'
    });
  }

  // list ↔ map sync
  const link = (code, on) => {
    const li  = $(`.territory__list li[data-city="${code}"]`);
    const pin = $(`.pin[data-city="${code}"]`);
    li  && li.classList.toggle('is-active', on);
    pin && pin.classList.toggle('is-active', on);
  };
  $$('.territory__list li').forEach(li => {
    li.addEventListener('mouseenter', () => link(li.dataset.city, true));
    li.addEventListener('mouseleave', () => link(li.dataset.city, false));
  });
  pins.forEach(p => {
    p.addEventListener('mouseenter', () => link(p.dataset.city, true));
    p.addEventListener('mouseleave', () => link(p.dataset.city, false));
  });
}

/* ──────────────────────────────────────────────────────────
   12 · FOCUS — stacking cards settle back
   ────────────────────────────────────────────────────────── */
function initStack() {
  if (!hasGSAP || REDUCED) return;
  const cards = $$('.stack .card');
  cards.forEach((card, i) => {
    if (i === cards.length - 1) return;
    gsap.to(card, {
      scale: .955, ease: 'none',
      scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top top', scrub: true }
    });
  });
}

/* ──────────────────────────────────────────────────────────
   13 · CONTACT FORM
   Static host → compose a mailto with everything filled in.
   ────────────────────────────────────────────────────────── */
function initForm() {
  const form = $('#form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;

    ['f-name', 'f-biz', 'f-mail'].forEach(id => {
      const input = $('#' + id);
      const good = input.value.trim() !== '' && (id !== 'f-mail' || /^\S+@\S+\.\S+$/.test(input.value));
      input.parentElement.classList.toggle('is-bad', !good);
      if (!good) ok = false;
    });
    if (!ok) { $('.field.is-bad input').focus(); return; }

    const v = id => $('#' + id).value.trim();
    const sq = LANG === 'sq';
    const subject = sq
      ? `Auditim falas — ${v('f-biz')}`
      : `Free audit request — ${v('f-biz')}`;
    const body = (sq
      ? [`Përshëndetje Rafuna SEO,`, ``,
         `Emri: ${v('f-name')}`,
         `Biznesi: ${v('f-biz')}`,
         `Email: ${v('f-mail')}`,
         `Telefoni: ${v('f-tel') || '—'}`, ``,
         `Objektivi:`, v('f-msg') || '—', ``,
         `Dërguar nga rafunaseo.com`]
      : [`Hello Rafuna SEO,`, ``,
         `Name: ${v('f-name')}`,
         `Business: ${v('f-biz')}`,
         `Email: ${v('f-mail')}`,
         `Phone: ${v('f-tel') || '—'}`, ``,
         `Goal:`, v('f-msg') || '—', ``,
         `Sent from rafunaseo.com`]
    ).join('\n');

    const btn = form.querySelector('button[type="submit"] span');
    const original = btn.textContent;
    btn.textContent = sq ? 'Duke hapur email-in…' : 'Opening your email…';
    setTimeout(() => { btn.textContent = original; }, 3200);

    location.href = `mailto:akil.rafuna10@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  form.addEventListener('input', e => {
    e.target.parentElement.classList.remove('is-bad');
  });
}

/* ──────────────────────────────────────────────────────────
   14 · FOOTER — live Prishtina clock + open/closed
   ────────────────────────────────────────────────────────── */
function initClock() {
  const el = $('#clock');
  const heroEl = $('#heroClock');
  const status = $('#status');
  const yr = $('#year');
  if (yr) yr.textContent = new Date().getFullYear();
  if (!el && !heroEl) return;

  const tick = () => {
    const now = new Date();
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Belgrade', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    });
    if (el) el.textContent = fmt.format(now);
    if (heroEl) heroEl.textContent = fmt.format(now).slice(0, 5); // hh:mm — the seconds churn is noise up here

    if (!status) return;
    {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Belgrade', hour: '2-digit', weekday: 'short', hour12: false
      }).formatToParts(now);
      const h = +parts.find(p => p.type === 'hour').value;
      const d = parts.find(p => p.type === 'weekday').value;
      const openNow = !['Sat', 'Sun'].includes(d) && h >= 9 && h < 18;
      const label = status.querySelector('span');
      const sq = LANG === 'sq';
      label.textContent = openNow
        ? (sq ? 'Pranojmë klientë të rinj' : 'Taking new clients')
        : (sq ? 'Jashtë orarit — shkruaj, kthehemi' : 'Outside hours — write, we reply');
      status.querySelector('i').style.background = openNow ? 'var(--acid)' : 'var(--bone-mute)';
    }
  };
  tick();
  setInterval(tick, 1000);
}

/* ──────────────────────────────────────────────────────────
   15 · PRELOADER + CURTAIN RAISE
   ────────────────────────────────────────────────────────── */
function initPreloader(onDone) {
  const pre    = $('#preloader');
  const count  = $('#preCount');
  const barEl  = $('#preBar');
  const letters = $$('.preloader__word span');

  if (!pre) { onDone(); return; }

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(guard);
    pre.style.display = 'none';
    document.body.classList.remove('is-locked');
    if (lenis) lenis.start();
    if (hasGSAP) ScrollTrigger.refresh();
    onDone();
  };

  // Never trap a visitor behind the curtain: if GSAP is asleep (page opened in a
  // background tab, so rAF never fires), or the CDN is slow, cut straight through.
  const guard = setTimeout(finish, 5000);

  if (!hasGSAP || REDUCED || document.hidden) { finish(); return; }

  if (lenis) lenis.stop();
  window.scrollTo(0, 0);

  const o = { v: 0 };
  const tl = gsap.timeline();

  tl.to(letters, { opacity: 1, y: '0%', duration: .85, stagger: .055, ease: 'power4.out' }, 0)
    .to(o, {
      v: 100, duration: 1.75, ease: 'power2.inOut',
      onUpdate: () => {
        const n = Math.round(o.v);
        count.textContent = String(n).padStart(3, '0');
        barEl.style.width = n + '%';
      }
    }, .15)
    .to('.preloader__meta, .preloader__bar', { opacity: 0, duration: .35 }, '+=.15')
    .to(letters, { y: '-110%', opacity: 0, duration: .65, stagger: .035, ease: 'power3.in' }, '-=.2')
    .to(pre, {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: 1.05, ease: 'expo.inOut',
      onStart: () => { pre.classList.add('is-done'); }
    }, '-=.25')
    .add(finish);
}

/* ──────────────────────────────────────────────────────────
   16 · HERO ENTRANCE + PARALLAX
   ────────────────────────────────────────────────────────── */
function heroIn() {
  introDone = true;

  // Skip-animation path — hidden tab means GSAP's ticker isn't running, so any
  // .from() tween would register its FROM state and freeze there. Force the
  // final layout instead. Applies to reduced-motion and no-GSAP too.
  const skip = !hasGSAP || REDUCED || document.hidden;
  if (skip) {
    $$('.hero .ch').forEach(c => (c.style.transform = 'translateY(0)'));
    // Also clear anything a stalled tween might have written before we got here.
    if (hasGSAP) {
      gsap.set(['.hero__title', '.hero__eyebrow', '.hero__sub', '.hero__cta > *',
                '.hero__foot > *', '.hero__side > *',
                '.head__logo', '.head__right > *'],
               { clearProps: 'all' });
    }
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.from('.hero__eyebrow', { y: 20, opacity: 0, duration: .8 }, 0)
    // Scale-in on the title (borrowed from NIB): the whole word settles down
    // slightly as the individual glyphs roll up. Anchored bottom-left so the
    // baseline stays put.
    .from('.hero__title', { scale: 1.06, duration: 1.6, ease: 'power3.out' }, .05)
    .to('.hero__title .ch', {
      y: '0%', duration: 1, stagger: { each: .012, from: 'start' }, ease: 'power4.out'
    }, .12)
    .from('.hero__sub', { y: 26, opacity: 0, duration: .95 }, .55)
    .from('.hero__cta > *', { y: 22, opacity: 0, duration: .8, stagger: .08 }, .7)
    .from('.hero__foot > *', { y: 18, opacity: 0, duration: .8, stagger: .1 }, .85)
    .from('.hero__side > *', { y: 24, opacity: 0, duration: .95, stagger: .09 }, .55)
    .from('.head__logo, .head__right > *', { y: -16, opacity: 0, duration: .7, stagger: .07 }, .3);

  gsap.to('.hero__inner', {
    y: -110, opacity: 0, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .6 }
  });
}

/* ──────────────────────────────────────────────────────────
   BOOT
   ────────────────────────────────────────────────────────── */
function boot() {
  initScroll();
  initLang();
  initCursor();
  initChrome();
  initField();
  initReality();
  initCounters();
  initMethod();
  initClimb();
  initTerritory();
  initStack();
  initForm();
  initClock();

  if (hasGSAP) {
    ScrollTrigger.refresh();
    // fonts land after first paint and change every measurement
    if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  initPreloader(heroIn);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

})();
