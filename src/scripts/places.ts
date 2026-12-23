// The three search scenes. Everything follows the scroll, forwards and backwards: a customer types into one search
// field that travels from the map to the results page to the chat, and in each place the visitor's business climbs.
// Times are in screens: 0 is the moment a scene fills the screen, -1 when it first shows at the bottom edge.
import { gsap } from 'gsap';
import type { Trade } from '../data/search';
import { standIn, standInside } from './name';
import { track } from './scroll';

type Texts = { list: Trade[]; first: string; heads: string[]; prompt: string };
const L = 'ABCD', texts = new WeakMap<HTMLElement, Texts>(), chosen = new Set<(t: Trade) => void>();
const sat = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v), part = (t: number, a: number, b: number) => sat((t - a) / (b - a)), glide = (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2), mix = (a: number, b: number, k: number) => a + (b - a) * k;
const data = (root: HTMLElement) => { let t = texts.get(root); if (!t) texts.set(root, (t = JSON.parse(root.querySelector('[data-search]')!.textContent!))); return t!; };

/** The visitor picks a trade: every word in the three scenes changes with it. */
export function pickTrade(root: HTMLElement) {
  const d = data(root), radios = [...root.querySelectorAll<HTMLInputElement>('input[name=trade]')];
  const put = (t: Trade) => {
    root.querySelectorAll<HTMLElement>('[data-t]').forEach((el) => { const m = /^(\w+?)(\d)?$/.exec(el.dataset.t!)!, v = t[m[1] as keyof Trade]; el.textContent = m[2] ? (v as string[])[+m[2]] : (v as string); });
    root.querySelectorAll<HTMLElement>('[data-r]').forEach((el) => { el.textContent = `${t.rival} ${L[+el.dataset.r!]}`; });
    root.querySelectorAll<HTMLElement>('[data-head-r]').forEach((el) => { const i = +el.dataset.headR!; el.textContent = d.heads[i].replace('{r}', `${t.rival} ${L[i]}`); });
    const ans = root.querySelector<HTMLElement>('.ans')!, me = ans.querySelector<HTMLElement>('.w b')!.parentElement!, word = (s: string) => { const w = me.cloneNode(false) as HTMLElement; w.className = me.className.replace(/\bon\b/, '').trim(); w.textContent = s; return w; };
    const all = [...d.first.trim().split(' ').map(word), me, ...t.say.replace(/^:\s*/, '').split(' ').map(word)]; ans.replaceChildren(...all.flatMap((w) => [w, ' ']));
    chosen.forEach((f) => f(t));
  };
  radios.forEach((r) => r.addEventListener('change', () => { if (r.checked) { const t = d.list[+r.value]; put(t); standInside(root, t.you); standIn(t.you); } }));
  const on = radios.findIndex((r) => r.checked); standInside(root, d.list[Math.max(0, on)].you); if (on > 0) put(d.list[on]); // the browser remembers a choice over a reload
}

export function startPlaces(root: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string, el: Element = root) => el.querySelector<T>(s)!, qa = <T extends Element = HTMLElement>(s: string, el: Element = root) => [...el.querySelectorAll<T>(s)];
  const run = q('.run'), tail = q('.tail'), field = q('.over .field'), tx = q('.over .tx'), sc = qa('.sc'), [A, B, C] = sc, art = sc.map((s) => q('.art', s)), txt = sc.map((s) => q('.txt', s)), jobs = sc.map((s) => qa('.jobs li', s));
  const slotA = q('.slot', A), home = q('.home', B), slotB = q('.page .slot', B), slotC = q('.slot', C), geo = q('.geo'), pins = qa('.pin'), me = q('.me');
  let t = data(root).list[Math.max(0, qa<HTMLInputElement>('input[name=trade]').findIndex((r) => r.checked))], words = qa('.w', C);
  root.classList.add('moves');

  type Box = { x: number; y: number; w: number; h: number; f: number }; // f: size of the words in the field
  let H = 1, tops: number[] = [], hold = 1, boxes: Box[] = [], lines: gsap.core.Timeline[] = [], s0 = 1, s1 = 1.7, edge = 1e4, mid = 0, from = { x: -40, y: 20 }, steps: number[][] = [], tall = false, ready = false;
  const zoom = { k: 0 };

  function build() {
    lines.forEach((l) => l.revert().kill()); lines = []; art.forEach((a) => (a.style.transform = '')); txt.forEach((a) => (a.style.transform = ''));
    H = A.offsetHeight; hold = tail.offsetHeight / H; const gap = parseFloat(getComputedStyle(A).marginBottom); tops = [0, H + gap, 2 * (H + gap)]; tall = innerWidth / innerHeight <= 1;
    const box = (el: HTMLElement, s: HTMLElement): Box => { const a = el.getBoundingClientRect(), b = s.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height, f: 18 }; };
    const inA = box(art[0], A); boxes = [tall ? { x: inA.x + 14, y: inA.y + 8, w: inA.w - 28, h: slotA.offsetHeight, f: 17 } : box(slotA, A), box(home, B), box(slotB, B), box(slotC, C)]; [tall ? 17 : 20, tall ? 21 : Math.max(20, Math.min(38, innerWidth / 52)), tall ? 17 : 21, tall ? 17 : 21].forEach((f, i) => (boxes[i].f = f));
    const W = art[0].clientWidth, Ha = art[0].clientHeight; s0 = tall ? Math.max(1.02, W / 470) : Math.max(1, W / 1920, Ha / 1050); s1 = s0 * (tall ? 1.45 : 1.72); from = tall ? { x: -18, y: 34 } : { x: -46, y: 26 };

    mid = tall ? inA.w * 0.34 : q('.pins').getBoundingClientRect().left - art[0].getBoundingClientRect().left; edge = tall ? 1e4 : txt[0].offsetLeft - mid; me.style.setProperty('--room', `${Math.round((tall ? W : edge) - (tall ? mid : 0) - 54)}px`); // pins fade before they reach the words, and your own name ends before them
    // everything is measured in its finished place, before the timelines move it
    const ringA = box(q('.you .ring', A), A), baseA = box(art[0], A), topA = box(q('.rowz', A), A).y, title = (() => { const r = document.createRange(); r.selectNodeContents(q('.you b', B)); return r.getBoundingClientRect().width; })(), listB = box(q('.rowz', B), B), baseB = box(art[1], B), fromB = box(slotC, C), askB = box(q('.ask-b', C), C), ansC = box(q('.ans', C), C).y - box(q('.chat', C), C).y;

    // ----- 1. map -----
    const rowsA = qa('.row:not(.you)', A), youA = q('.you', A), rh = parseFloat(getComputedStyle(youA).height) + (tall ? 6 : 10), nums = qa('.nums li', A);
    const climb = (tl: gsap.core.Timeline, you: HTMLElement, rivals: HTMLElement[], h: number, at: number[], len: number, push = 0) => {
      gsap.set(you, { y: 4 * h }); rivals.forEach((r, i) => gsap.set(r, { y: i * h })); if (push) gsap.set(rivals, { translate: '0 0' });
      at.forEach((a, k) => { tl.to(you, { y: (3 - k) * h, duration: len, ease: 'power2.inOut' }, a); tl.to(rivals[3 - k], { y: (4 - k) * h, duration: len, ease: 'power2.inOut' }, a); });
      tl.fromTo(you, { '--lift': '0px' }, { '--lift': '16px', duration: 0.05 }, at[0]).to(you, { '--lift': '9px', duration: 0.06 }, at[3] + len);
    };
    const a = gsap.timeline({ paused: true, defaults: { ease: 'none' } }), upA = [0.1, 0.22, 0.34, 0.46], X = 1; // timelines run from t = -1
    climb(a, youA, rowsA, rh, upA.map((v) => v + X), 0.1);
    a.fromTo(pins.map((p) => q('.pt', p)), { y: -34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.1, ease: 'power3.out', stagger: 0.03 }, 0.86);
    a.fromTo(q('.panel'), tall ? { yPercent: 103 } : { xPercent: -101 }, { xPercent: 0, yPercent: 0, duration: 0.18, ease: 'power3.out' }, 0.84);
    a.fromTo([...rowsA, youA], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05, stagger: 0.03 }, 0.9).fromTo(nums, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05, stagger: 0.03 }, 0.9);
    a.fromTo(q('.you .stars', A), { '--r': '20%' }, { '--r': '100%', duration: 0.46 }, 1.12);
    a.fromTo(q('.me svg'), { scale: 0.62 }, { scale: 1, duration: 0.5, ease: 'power1.inOut' }, 1.1).fromTo(q('.me b'), { opacity: 0 }, { opacity: 1, duration: 0.08 }, 1.4); if (tall) a.to(q('.me b'), { opacity: 0, duration: 0.03 }, 1.74); // on a phone the tag takes the label's place
    a.to(rowsA.map((r) => q('.ring', r)), { opacity: 0.45, duration: 0.2 }, 1.4);
    a.fromTo(zoom, { k: 0 }, { k: 1, duration: 0.62, ease: 'sine.inOut' }, 1.02);
    const curA = q('.cur', A), tapA = { x: ringA.x - baseA.x + ringA.w / 2, y: topA - baseA.y + rh / 2 };
    const press = (tl: gsap.core.Timeline, cur: Element, to: { x: number; y: number }, target: Element, at: number) => { tl.fromTo(cur, { x: to.x + (tall ? 90 : 260), y: to.y + (tall ? 130 : 220), autoAlpha: 0 }, { x: to.x, y: to.y, duration: 0.13, ease: 'power2.out' }, at).to(cur, { autoAlpha: 1, duration: 0.03 }, at).to(cur, { scale: 0.8, transformOrigin: '0 0', duration: 0.015 }, at + 0.14).to(target, { scale: 0.86, duration: 0.015 }, at + 0.14).to([cur, target], { scale: 1, duration: 0.03 }, at + 0.16); };
    press(a, curA, tapA, q('.you .ring', A), 1.56);
    a.fromTo(q('.me .pay'), { autoAlpha: 0, y: 16, scale: 0.8, transformOrigin: '50% 100%' }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.05, ease: 'power3.out' }, 1.74);
    a.to(q('.me .pay svg'), { rotation: 16, duration: 0.012, repeat: 7, yoyo: true }, 1.76);

    // ----- 2. results -----
    const rowsB = qa('.row:not(.you)', B), youB = q('.you', B), rb = parseFloat(getComputedStyle(youB).height) + (tall ? 10 : 14), b = gsap.timeline({ paused: true, defaults: { ease: 'none' } }), upB = [0.32, 0.42, 0.52, 0.62], links = q('.links', B);
    climb(b, youB, rowsB, rb, upB.map((v) => v + X), 0.09, 1);
    b.fromTo(qa('.sug li'), { autoAlpha: 0, y: -8 }, { autoAlpha: 1, y: 0, duration: 0.05, stagger: 0.06, ease: 'power2.out' }, 0.82).to(q('.sug'), { autoAlpha: 0, duration: 0.04 }, 1.12);
    b.fromTo(q('.tabs'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 1.2).fromTo([...rowsB, youB], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.06, stagger: 0.02 }, 1.2);
    b.fromTo(q('.rowz', B), { y: 46 }, { y: 0, duration: 0.14, ease: 'power3.out' }, 1.2);
    press(b, q('.cur', B), { x: listB.x - baseB.x + Math.min(listB.w - 34, title + 22), y: listB.y - baseB.y + rb * 0.42 }, q('b', youB), 1.62);
    b.fromTo(q('.pay', B), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.05, ease: 'power3.out' }, 1.79);
    if (!tall) b.fromTo(links, { autoAlpha: 0, y: -14 }, { autoAlpha: 1, y: 0, duration: 0.07, ease: 'power3.out' }, 1.72).to(rowsB, { y: '+=50', duration: 0.07, ease: 'power3.out' }, 1.72);

    // ----- 3. chat -----
    const c = gsap.timeline({ paused: true, defaults: { ease: 'none' } }), ask = q('.ask-b', C), dots = q('.dots', C);
    c.fromTo(ask, { autoAlpha: 0, y: fromB.y - askB.y, x: fromB.x - askB.x }, { autoAlpha: 1, duration: 0.02 }, 1.08).to(ask, { y: 0, x: 0, duration: 0.12, ease: 'power3.out' }, 1.08);
    c.fromTo(dots, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02 }, 1.16).fromTo(qa('i', dots), { y: 0 }, { y: -9, duration: 0.03, stagger: { each: 0.016, repeat: 1, yoyo: true }, ease: 'sine.inOut' }, 1.17).to(dots, { autoAlpha: 0, duration: 0.015 }, 1.28);
    c.fromTo(qa('.from > *', C), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.05, stagger: 0.035, ease: 'power3.out' }, 1.72);
    gsap.set(dots, { left: 0, top: ansC + 10 });
    lines = [a, b, c]; steps = [upA.map((v) => v + 0.05), upB.map((v) => v + 0.045), [0.3, 0.42, 0.54, 0.66]]; ready = true;
  }

  // ---------- the travelling field ----------
  let said = '', cls = '';
  const write = (s: string, typing: boolean, empty = false) => { const id = `${s}|${typing}|${empty}`; if (id === said) return; said = id; tx.textContent = s; tx.classList.toggle('typing', typing); tx.classList.toggle('empty', empty); };
  function carry(ta: number, tb: number, tc: number) {
    // on a phone the field does not cross the words of the next scene: every scene brings its own
    const go = (x: number) => (tall ? +(x > -1) : glide(part(x, -0.92, -0.22))), [a, b1, b2, c] = boxes, k1 = go(tb), k2 = glide(part(tb, 0.1, 0.24)), k3 = go(tc), at = (n: keyof Box) => mix(mix(a[n], mix(b1[n], b2[n], k2), k1), c[n], k3) + (tall && n === 'y' ? (k3 ? Math.max(0, -tc) : k1 ? Math.max(0, -tb) : 0) * H : 0);
    slotA.classList.toggle('own', tall && tb > -1); slotB.classList.toggle('own', tall && tc > -1);
    field.style.transform = `translate3d(${at('x').toFixed(1)}px,${at('y').toFixed(1)}px,0)`; field.style.width = `${at('w').toFixed(1)}px`; field.style.height = `${at('h').toFixed(1)}px`; field.style.fontSize = `${at('f').toFixed(2)}px`;
    const up = tall ? 0 : Math.max(Math.sin(Math.PI * k1), Math.sin(Math.PI * k3)); field.style.boxShadow = up > 0.01 ? `inset 0 0 0 1.5px ${tc > -0.5 ? '#31596d' : '#0a2e40'}, ${(-16 * up).toFixed(1)}px ${(11 * up).toFixed(1)}px 0 rgb(6 29 41 / ${tc > -0.5 ? 0.5 : 0.16})` : ''; // picked up: it throws a longer shadow
    const off = tall ? -1 : -0.95, type = (s: string, x: number, p: number, r: number) => { const n = Math.round(s.length * part(x, p, r)); return [s.slice(0, n), x > p - 0.12 && n < s.length] as const; }, wipe = (s: string, x: number) => [tall ? '' : s.slice(0, Math.round(s.length * (1 - part(x, -0.95, -0.66)))), true] as const;
    let r: readonly [string, boolean];
    if (tb < -0.66) r = tb < off ? type(t.maps, ta, -0.52, -0.16) : wipe(t.maps, tb); else if (tc < -0.66) r = tc < off ? type(t.find, tb, -0.26, 0.06) : wipe(t.find, tc); else r = tc < 0.08 ? type(t.ask, tc, -0.24, 0.05) : ['', false];
    const d = tc > (tall ? -1 : -0.5), empty = tc >= 0.08; write(empty ? data(root).prompt : r[0], r[1], empty); const n = d ? 'dark' : ''; if (n !== cls) { cls = n; field.classList.toggle('dark', d); }
    // a long question in a narrow field: its end stays in view while it is typed
    const room = field.clientWidth - (d ? 84 : 72), over = d && !empty ? Math.max(0, tx.offsetWidth - room) : 0; tx.style.transform = over ? `translateX(${-over}px)` : '';
  }

  function paint(p: number) {
    if (!ready) return; const y = p * (run.offsetHeight + innerHeight) - innerHeight, [ta, tb, tc] = tops.map((v) => (y - v) / H), ts = [ta, tb, tc];
    lines.forEach((l, i) => l.time(Math.min(Math.max(ts[i], -1) + 1, l.duration())));
    sc.forEach((s, i) => { const cover = i < 2 ? ts[i + 1] : -1, hid = cover >= 0 ? 'hidden' : ''; if (s.style.visibility !== hid) s.style.visibility = hid; const back = sat(cover + 1) * 0.14 * H; art[i].style.transform = back ? `translate3d(0,${-back.toFixed(1)}px,0)` : ''; txt[i].style.transform = tall ? (back ? `translate3d(0,${-back.toFixed(1)}px,0)` : '') : `translate3d(0,${((0.42 - sat((ts[i] + 0.6) / (hold + 1.2))) * 0.17 * H - back).toFixed(1)}px,0)`; });
    jobs.forEach((l, i) => { let now = -1; l.forEach((li, k) => { const on = ts[i] >= steps[i][k]; li.classList.toggle('on', on); if (on) now = k; }); l.forEach((li, k) => li.classList.toggle('now', k === Math.max(0, now))); });
    // the map under the pins
    const s = s0 * (0.94 + 0.06 * part(ta, -1, 0)) * Math.pow(s1 / s0, zoom.k), cx = from.x * (1 - zoom.k), cy = from.y * (1 - zoom.k);
    geo.style.transform = `translate3d(${(-cx * s).toFixed(1)}px,${(-cy * s).toFixed(1)}px,0) scale(${s.toFixed(4)})`;
    pins.forEach((el) => { const x = (+el.dataset.x! - cx) * s; el.style.transform = `translate3d(${x.toFixed(1)}px,${((+el.dataset.y! - cy) * s).toFixed(1)}px,0)`; if (el !== me) el.style.opacity = (1 - part(x, edge - 150, edge - 100)).toFixed(2); });
    const n = part(tc, 0.3, 0.7) * words.length; words.forEach((w, i) => w.classList.toggle('on', i < n));
    carry(ta, tb, tc);
  }
  let last = 0; const again = () => { build(); paint(last); };
  chosen.add((x) => { t = x; words = qa('.w', C); if (ready) again(); });
  let wide = 0, high = 0, wait = 0;
  new ResizeObserver(() => { const w = run.clientWidth, h = A.offsetHeight; if (w === wide && Math.abs(h - high) < 2) return; const first = !wide; wide = w; high = h; clearTimeout(wait); if (first) again(); else wait = window.setTimeout(again, 120); }).observe(A);
  document.fonts?.ready.then(again);
  track(run, 'pass', (p) => { last = p; paint(p); });
}
