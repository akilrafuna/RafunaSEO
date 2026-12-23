// The film: a sticky canvas that plays the pre-rendered move of the model with the visitor's scroll.
// - the poster is a normal <img> and becomes the film's first frame, so there is no loader and no visible switch
// - scripts/reel.ts keeps the frames around the visitor unpacked; one step is about two pixels on the screen, and
//   between two frames the picture is a blend of both, so the move has no steps the eye could find
// - on a slow line a small copy of the whole film (one picture) stands in until the frames are there, and every text
//   goes by the picture that is on the screen, never by the scroll alone: text and picture cannot come apart
// - live HTML (headline on the square, name on the roof and on the sign) is pinned to the drawn picture with the same
//   camera maths that rendered it
import { cameraAt, cover, groundPlane, lay, project, riseAt, roofPlane, roofY, sat, signPlane, ss, ME, type Plane, type Variant, type Fit } from '../lib/maketa';
import { reels } from '../data/film';
import { track } from './scroll';
import { canPlay, stills, video, type Source } from './reel';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Reduced motion: no film, only the name laid on the roof of the still picture. */
export function stillFilm(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('.stage')!, roof = root.querySelector<HTMLElement>('.nm-roof')!;
  const put = () => { const W = stage.clientWidth, H = stage.clientHeight, v: Variant = W / H >= 1 ? 'wide' : 'tall', a = reels[v].w / reels[v].h; roof.style.transform = lay(cameraAt(0, v, a), roofPlane(riseAt(0)), 850, 360, cover(W, H, a, 0.5, 0)); roof.style.visibility = 'visible'; };
  addEventListener('resize', put, { passive: true }); put();
}

export function startFilm(root: HTMLElement) {
  const q = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const stage = q('.stage'), cv = q<HTMLCanvasElement>('canvas'), ground = q('.ground'), roof = q('.nm-roof'), sign = q('.nm-sign'), caps = [...root.querySelectorAll<HTMLElement>('.cap')], duo = q('.cap-2'), haze = q('.haze'), first = q<HTMLImageElement>('.poster img');
  const shape = (): Variant => (innerWidth / innerHeight >= 1 ? 'wide' : 'tall');
  let variant = shape(), reel = reels[variant], aspect = reel.w / reel.h, last = reel.n - 1, ts = reel.ts;
  const posOf = (t: number) => { let a = 0, b = last; while (b - a > 1) { const m = (a + b) >> 1; if (ts[m] <= t) a = m; else b = m; } return a + sat((t - ts[a]) / (ts[b] - ts[a])); };
  const timeOf = (f: number) => { const i = Math.min(last - 1, Math.floor(f)); return ts[i] + (ts[i + 1] - ts[i]) * (f - i); };
  const ctx = cv.getContext('2d', { alpha: false })!; cv.width = reel.w; cv.height = reel.h;

  // ---------- the frames ----------
  let src: Source | undefined, round = 0, begun = false, away = false;
  let want = 0, place = 0, dir = 1, pace = 0, seen = 0, shown = '', live = false, W = 0, H = 0, fit: Fit = { x: 0, y: 0, w: 1, h: 1 }, t = 0;
  async function open(plain = false) {
    const mine = ++round, play = !plain && (await canPlay(reel)); if (mine !== round) return;
    const none = () => { if (mine === round && !live) root.classList.add('flat'); }; // this browser cannot read the frames: a still page instead of a pinned one
    src = play ? video(reel, { base, got: paint, dead: () => { if (mine === round) open(true); } }) : stills(reel, { base, got: paint, dead: none });
    src.aim(want, 0); if (begun) load();
    if (want < 1) { try { await first.decode(); const b = await createImageBitmap(first); if (mine === round && src && !src.maps.has(0) && b.width === reel.w) { src.maps.set(0, b); paint(); } else b.close(); } catch { /* the first frame comes with the film */ } }
  }
  const begin = () => { if (begun) return; begun = true; load(); };
  // the small copy goes first and has the line to itself, but nothing waits for it longer than a second
  let net: ImageBitmap | undefined, sheet: Blob | undefined;
  const spread = async () => { const r = reel, s = sheet; if (net || !s) return; const b = await createImageBitmap(s); if (r === reel && !net && !away) { net = b; paint(); } else b.close(); };
  async function load() {
    const mine = round, r = reel;
    if (!sheet) await Promise.race([new Promise((ok) => setTimeout(ok, 1000)), fetch(`${base}${r.dir}net.avif`).then((x) => (x.ok ? x.blob() : Promise.reject(x.status))).then((b) => { if (r === reel) { sheet = b; return spread(); } }).catch(() => { /* then without it */ })]);
    if (mine === round) src?.load();
  }

  // ---------- drawing and pinning ----------
  const glue = (el: HTMLElement, p: Plane, w: number, h: number, cam: ReturnType<typeof cameraAt>) => { el.style.transform = lay(cam, p, w, h, fit); };
  const show = (el: HTMLElement, o: number) => { el.style.opacity = o.toFixed(3); el.style.visibility = o > 0.004 ? 'visible' : 'hidden'; };
  function pin() {
    const cam = cameraAt(t, variant, aspect), r = riseAt(t);
    const g = groundPlane(variant, aspect), sx = 1 / fit.w, sy = 1 / fit.h; // the headline's box is the screen itself, lying on the square
    glue(ground, { o: [g.o[0] - fit.x * sx * g.w[0], 0, g.o[2] - fit.y * sy * g.h[2]], w: [g.w[0] * W * sx, 0, 0], h: [0, 0, g.h[2] * H * sy] }, W, H, cam);
    show(ground, 1 - ss(0.13, 0.2, t)); ground.inert = t > 0.1;
    glue(roof, roofPlane(r), 850, 360, cam); show(roof, 1 - ss(0.17, 0.2, t));
    glue(sign, signPlane(r), 960, 225, cam); show(sign, ss(0.17, 0.2, t)); haze.style.opacity = (1 - ss(0.1, 0.22, t)).toFixed(2);
    const tone = t > 0.86 ? 'ink' : 'paper'; if (root.dataset.head !== tone) root.dataset.head = tone;
  }
  const set = (at: number) => { t = at; if (!live) { live = true; root.classList.add('live'); } pin(); };
  function draw() {
    if (!src) return; const { maps, step } = src;
    // the two unpacked frames around the wanted place; while they are still on their way, the last one passed
    let a = -1, b = -1, k = 0; for (const i of maps.keys()) { if (i <= want && i > a) a = i; if (i >= want && (b < 0 || i < b)) b = i; }
    if (a < 0) a = b; if (b < 0) b = a;
    // not even loaded yet: the small copy, until a real frame of this place is unpacked
    if (net && (a < 0 ? want >= 1 : Math.min(Math.abs(want - a), Math.abs(b - want)) > 8) && (shown[0] === 'n' || !src.here(want))) {
      const [every, cols, w, h] = reel.net, j = Math.round(want / every), id = `n${j}`; if (id === shown) return; shown = id;
      ctx.globalAlpha = 1; ctx.drawImage(net, (j % cols) * w, Math.floor(j / cols) * h, w, h, 0, 0, reel.w, reel.h); set(ts[Math.min(last, j * every)]); return;
    }
    if (a < 0) return;
    if (b - a > step) { const back = want - a, on = b - want, pick = Math.abs(pace) < 0.004 ? (back < on ? a : b) : dir > 0 ? (back < 40 || back < on ? a : b) : on < 40 || on < back ? b : a; a = b = pick; } else if (a !== b) { k = (timeOf(want) - ts[a]) / (ts[b] - ts[a]); if (step > 6) k = k < 0.5 ? 0 : 1; } // pictures far apart are not mixed: the tower would stand there twice
    if (k < 0.02) { b = a; k = 0; } else if (k > 0.98) { a = b; k = 0; }
    const id = `${a}:${b}:${k.toFixed(2)}`; if (id === shown) return; shown = id;
    ctx.globalAlpha = 1; ctx.drawImage(maps.get(a)!, 0, 0, reel.w, reel.h); if (k) { ctx.globalAlpha = k; ctx.drawImage(maps.get(b)!, 0, 0, reel.w, reel.h); }
    set(ts[a] + (ts[b] - ts[a]) * k);
  }
  const paint = () => { draw(); captions(Math.abs(t - place) < 0.05 ? place : t); };
  // at rest the picture settles on the nearest real frame, or the nearest still where stills are played
  let rest = 0, raf = 0;
  const settle = () => { const s = src?.step ?? 1, to = Math.min(last, Math.round(want / s) * s), d = to - want; if (Math.abs(d) < 0.01) { want = to; src?.aim(want, 0); paint(); raf = 0; return; } want += d * 0.18; paint(); raf = requestAnimationFrame(settle); };

  // ---------- captions: each has a clean part of the picture to itself, and rises through it with the scroll ----------
  const SPAN = [[0.2, 0.26, 0.335, 0.39], [0.43, 0.56, 0.67, 0.73], [0.84, 0.93, 2, 3]]; // in from, in by, out from, out by
  function captions(p: number) {
    caps.forEach((c, i) => { const [a, b, d, e] = SPAN[i]; c.style.visibility = p > a && p < e ? 'visible' : 'hidden'; if (p <= a || p >= e) return; c.style.setProperty('--in', ss(a, b, p).toFixed(3)); c.style.setProperty('--out', ss(d, e, p).toFixed(3)); c.style.setProperty('--k', sat((p - a) / (Math.min(e, 1) - a)).toFixed(3)); });
  }
  function size() {
    W = stage.clientWidth; H = stage.clientHeight; fit = cover(W, H, aspect, 0.5, 0);
    // "We raise | yours.": the tower stands between the two halves of the sentence
    let x0 = 1, x1 = 0; for (const u of [0.54, 0.6, 0.66, 0.72]) { const cam = cameraAt(u, variant, aspect), r = riseAt(u); for (const y of [roofY(r) - 10, roofY(r) + 6]) for (const z of [-1, 1]) { x0 = Math.min(x0, project(cam, [ME.x - ME.w / 2, y, ME.z + (z * ME.d) / 2])[0]); x1 = Math.max(x1, project(cam, [ME.x + ME.w / 2, y, ME.z + (z * ME.d) / 2])[0]); } }
    const L = fit.x + x0 * fit.w, R = fit.x + x1 * fit.w; duo.style.setProperty('--l', `${(W - L).toFixed(0)}px`); duo.style.setProperty('--r', `${R.toFixed(0)}px`);
    if (variant === 'wide') { duo.style.setProperty('--fs', '100px'); const [a, b] = [...duo.children].map((e) => (e as HTMLElement).offsetWidth / 100), g = parseFloat(getComputedStyle(root).getPropertyValue('--gutter')) || 40; 
      const fs = Math.min((L - g) / (a + 0.24), (W - R - g) / (b + 0.24), H * 0.16, 168), left = Math.min((L - g) / (Math.max(a, b) + 0.3), H * 0.1, 96), one = left > fs * 1.25; duo.classList.toggle('one', one); // hardly any room right of the tower (tablets): the whole sentence goes to its left
      duo.style.setProperty('--fs', `${(one ? left : fs).toFixed(1)}px`); }
    pin();
  }
  // the phone was turned: the same film in its other shape. Not while typing, when the keyboard only squeezes the screen
  function turn() {
    if (shape() === variant || document.activeElement instanceof HTMLInputElement) return; const at = timeOf(want);
    variant = shape(); reel = reels[variant]; aspect = reel.w / reel.h; last = reel.n - 1; ts = reel.ts; src?.close(); src = undefined; net?.close(); net = sheet = undefined; shown = '';
    live = false; root.classList.remove('live'); duo.style.removeProperty('--fs'); cv.width = reel.w; cv.height = reel.h; want = posOf(at); open();
  }
  addEventListener('resize', () => { turn(); size(); }, { passive: true }); size(); document.fonts?.ready.then(size); open();

  track(root, 'pin', (p) => {
    const w = posOf(p); place = p; if (Math.abs(w - want) < 0.002) { paint(); return; }
    const now = performance.now(), dt = now - seen; seen = now; pace = dt > 200 ? 0 : pace + ((w - want) / Math.max(2, dt) - pace) * 0.3;
    dir = w > want ? 1 : -1; want = w; paint(); src?.aim(want, pace);
    clearTimeout(rest); cancelAnimationFrame(raf); rest = window.setTimeout(() => { pace = 0; src?.aim(want, 0); raf = requestAnimationFrame(settle); }, 110);
  });
  // the first time large, turned text is painted the browser has to get ready for it, and the film would stand still for a
  // moment. So it is painted once while nothing moves yet
  const warm = () => { if (want > 0.5) return; let n = 5; const go = () => { root.classList.toggle('warm', --n > 0); if (n > 0) requestAnimationFrame(go); }; go(); };
  const loaded = () => { begin(); setTimeout(warm, 500); };
  if (document.readyState === 'complete') loaded(); else addEventListener('load', loaded, { once: true });
  addEventListener('scroll', begin, { once: true, passive: true });
  new IntersectionObserver((es) => { away = !es[es.length - 1].isIntersecting; src?.sleep(away); if (away) { net?.close(); net = undefined; } else spread(); }, { rootMargin: '80% 0px' }).observe(root);
}
