// The climb, driven by scroll so it never feels stuck: every bit of scrolling changes something on screen.
//  - as the stage arrives: the devices settle into place and the search types itself, then the results load;
//  - pinned: "your" result climbs from #7 to #1 in four steps. Each step first fills in your result (photo,
//    website, reviews counting up, directions), then you overtake the others with a green "↑ 2" tag;
//    the rank rolls on the left, the chapter line fills, the map zooms in on your pin;
//  - from #2 the iPhone wakes up and buzzes; at #1 the camera moves to it and the calls and messages arrive.
// Progress follows the scroll through a short critically damped ease, so it glides instead of stepping.
// The visitor's own business name and type (or ?n=Name&k=dentist in a link) go straight into the results.
// Reduced motion: nothing is pinned, the final frame is shown; the name and type still work.

type Query = { q: string; meta: string; name: string };
type Copy = Record<'call' | 'callMsg' | 'wa' | 'waMsg' | 'maps' | 'mapsMsg' | 'review' | 'reviewMsg' | 'ai' | 'aiMsg' | 'now' | 'caller' | 'callKind', string>;
type Note = { id: string; kind: 'call' | 'wa' | 'maps' | 'biz'; t: string; d: string; y?: number; p?: number };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const ICON: Record<Note['kind'], string> = {
  call: '<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>',
  wa: '<path d="M4 20l1.3-3.8A8 8 0 1 1 8.1 19z"/><path d="M9.2 9.3c.3 2.2 2.3 4.3 4.6 4.8l1.1-1.2"/>',
  maps: '<path d="M12 22s-7-6.6-7-12.2a7 7 0 0 1 14 0C19 15.4 12 22 12 22z"/><circle cx="12" cy="9.8" r="2.6" fill="#fff"/>',
  biz: '<path d="M4 9.5L5.5 4.5h13L20 9.5"/><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5.5 12v7.5h13V12"/>',
};
const PHONE = '<svg viewBox="0 0 24 24"><path d="M6.6 3.2h2.9l1.6 4.1-2.1 1.5a11.5 11.5 0 0 0 6.2 6.2l1.5-2.1 4.1 1.6v2.9a2.1 2.1 0 0 1-2.3 2.1A16.6 16.6 0 0 1 4.5 5.5 2.1 2.1 0 0 1 6.6 3.2z"/></svg>';

export function initClimb() {
  const root = document.querySelector<HTMLElement>('[data-climb]');
  if (!root) return;

  // ---------- the screens are drawn at device size and scaled as a whole ----------
  const screens = [...root.querySelectorAll<HTMLElement>('[data-scr]')];
  const scaleScreens = () => screens.forEach((scr) => {
    const vs = scr.querySelector<HTMLElement>('[data-vs]');
    if (vs && scr.clientWidth) scr.style.setProperty('--s', (scr.clientWidth / Number(vs.dataset.vs)).toFixed(4));
  });
  scaleScreens();
  new ResizeObserver(scaleScreens).observe(root);

  // ---------- the visitor's business: name and type ----------
  let queries: Query[] = [];
  let ids: string[] = [];
  let copy: Copy | null = null;
  try {
    queries = JSON.parse(root.dataset.queries ?? '[]');
    ids = JSON.parse(root.dataset.ids ?? '[]');
    copy = JSON.parse(root.dataset.copy ?? 'null');
  } catch { /* keep defaults */ }
  let query = queries[0]?.q ?? '';
  const qEls = [...root.querySelectorAll<HTMLElement>('[data-q]')];
  const form = document.querySelector<HTMLFormElement>('[data-try]');
  const nameIn = document.querySelector<HTMLInputElement>('[data-try-name]');
  const typeIn = document.querySelector<HTMLSelectElement>('[data-try-type]');

  const setName = (v: string) => root.querySelectorAll<HTMLElement | SVGElement>('[data-you-name]').forEach((el) => {
    el.textContent = v.trim() || (el as HTMLElement).dataset.default || '';
  });
  let typedChars = -1;
  const showQuery = (n: number) => {
    if (n === typedChars) return;
    typedChars = n;
    const txt = query.slice(0, n);
    qEls.forEach((el) => { el.textContent = txt; });
    root.classList.toggle('typing', n > 0 && n < query.length);
    root.classList.toggle('typed', n >= query.length && n > 0);
  };
  let retype = 0;
  const setQuery = (i: number, animate: boolean) => {
    const q = queries[i];
    if (!q) return;
    const cat = q.meta.split(' · ')[0];
    root.querySelectorAll<HTMLElement | SVGElement>('[data-nm]').forEach((el) => { el.textContent = `${q.name} ${(el as HTMLElement).dataset.nm}`; });
    root.querySelectorAll<HTMLElement>('[data-meta]').forEach((el) => { el.textContent = cat; });
    document.querySelectorAll<HTMLElement>('[data-chip-q]').forEach((el) => { el.textContent = q.q; });
    const wasTyped = typedChars >= query.length && typedChars > 0;
    query = q.q;
    clearInterval(retype);
    if (!wasTyped) { const n = typedChars; typedChars = -1; showQuery(Math.min(n, query.length)); return; }
    if (!animate || still()) { typedChars = -1; showQuery(query.length); return; }
    let n = 0;
    typedChars = -1;
    retype = window.setInterval(() => { showQuery(++n); if (n >= query.length) clearInterval(retype); }, 40);
  };

  const params = new URLSearchParams(location.search);
  const startName = (params.get('n') ?? '').slice(0, 28);
  const startType = Math.max(0, ids.indexOf(params.get('k') ?? ''));
  if (form && nameIn && typeIn) {
    form.hidden = false;
    nameIn.value = startName;
    typeIn.selectedIndex = startType;
    nameIn.addEventListener('input', () => setName(nameIn.value));
    typeIn.addEventListener('change', () => setQuery(typeIn.selectedIndex, true));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      nameIn.blur();
      // to the start of the climb, so they watch their own business go up
      const top = root.getBoundingClientRect().top + scrollY;
      window.scrollTo({ top: top + innerHeight * 0.02, behavior: still() ? 'auto' : 'smooth' });
    });
  }
  if (startName) setName(startName);
  if (startType > 0) setQuery(startType, false);

  // ---------- notifications ----------
  const lockHost = root.querySelector<HTMLElement>('[data-notes]');
  const bannerHost = root.querySelector<HTMLElement>('[data-banners]');
  const iph = root.querySelector<HTMLElement>('[data-iph]');
  const NOTES: Note[] = copy
    ? [
        { id: 'c1', kind: 'call', t: copy.call, d: copy.callMsg, y: 1.02 },
        { id: 'w1', kind: 'wa', t: copy.wa, d: copy.waMsg, p: 0.8 },
        { id: 'm1', kind: 'maps', t: copy.maps, d: copy.mapsMsg, p: 0.85 },
        { id: 'r1', kind: 'biz', t: copy.review, d: copy.reviewMsg, p: 0.895 },
        { id: 'a1', kind: 'wa', t: copy.ai, d: copy.aiMsg, p: 0.94 },
      ]
    : [];
  const noteEl = (n: Note, banner: boolean) => {
    const el = document.createElement('div');
    el.dataset.id = n.id;
    if (banner && n.kind === 'call' && copy) {
      // an incoming call while the phone is in use: the compact call banner
      el.className = 'call';
      el.innerHTML = `<span class="av"></span><span><b></b><small></small></span><span class="no">${PHONE}</span><span class="yes">${PHONE}</span>`;
      el.querySelector('.av')!.textContent = copy.caller.charAt(0);
      el.querySelector('b')!.textContent = copy.caller;
      el.querySelector('small')!.textContent = copy.callKind;
      return el;
    }
    el.className = 'nt';
    el.innerHTML = `<span class="ap ${n.kind}"><svg viewBox="0 0 24 24">${ICON[n.kind]}</svg></span><b></b><span class="tm"></span><p></p>`;
    el.querySelector('b')!.textContent = n.t;
    el.querySelector('.tm')!.textContent = copy?.now ?? '';
    el.querySelector('p')!.textContent = n.d;
    return el;
  };
  // FLIP: older notifications glide up when a new one arrives below them
  const flip = (host: HTMLElement, change: () => void) => {
    const before = new Map([...host.children].map((ch) => [ch, (ch as HTMLElement).getBoundingClientRect().top]));
    change();
    [...host.children].forEach((ch) => {
      const top = before.get(ch);
      if (top == null) return;
      const dy = top - (ch as HTMLElement).getBoundingClientRect().top;
      if (Math.abs(dy) > 0.5) (ch as HTMLElement).animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(0.2, 0.9, 0.3, 1)' });
    });
  };
  let shown: string[] = [];
  let buzzT = 0;
  const syncNotes = (y: number, p: number, animate: boolean) => {
    const want = NOTES.filter((n) => (n.y != null ? y <= n.y : p >= (n.p ?? 2))).map((n) => n.id);
    if (want.join() === shown.join()) return;
    const added = want.filter((id) => !shown.includes(id));
    if (lockHost) {
      flip(lockHost, () => {
        [...lockHost.children].forEach((ch) => { if (!want.includes((ch as HTMLElement).dataset.id ?? '')) ch.remove(); });
        added.forEach((id) => {
          const el = noteEl(NOTES.find((n) => n.id === id)!, false);
          if (animate) el.classList.add('in');
          lockHost.append(el);
        });
        while (lockHost.children.length > 4) lockHost.firstElementChild?.remove();
      });
    }
    if (bannerHost) {
      [...bannerHost.children].forEach((ch) => { if (!want.includes((ch as HTMLElement).dataset.id ?? '')) ch.remove(); });
      added.forEach((id) => {
        const el = noteEl(NOTES.find((n) => n.id === id)!, true);
        if (animate) el.classList.add('in');
        bannerHost.prepend(el);
      });
    }
    if (animate && added.length && iph) {
      iph.classList.remove('buzz');
      void iph.offsetWidth;
      iph.classList.add('buzz');
      clearTimeout(buzzT);
      buzzT = window.setTimeout(() => iph.classList.remove('buzz'), 450);
    }
    shown = want;
  };

  if (still()) {
    // the final frame, with everything in place
    showQuery(query.length);
    syncNotes(0, 1, false);
    return;
  }

  // ---------- the scrubbed scene ----------
  const ranks = (root.dataset.ranks ?? '7,5,3,2,1').split(',').map(Number);
  const Y = ranks.map((r) => r - 1); // your slot at each step: 6, 4, 2, 1, 0
  const SEG = Y.length - 1;
  const rig = root.querySelector<HTMLElement>('[data-rig]');
  const mbp = root.querySelector<HTMLElement>('[data-mbp]');
  const dimmer = root.querySelector<HTMLElement>('[data-dimmer]');
  const off = root.querySelector<HTMLElement>('[data-off]');
  const hint = root.querySelector<HTMLElement>('[data-hint]');
  const odo = root.querySelector<HTMLElement>('[data-odo]');
  const chaps = root.querySelector<HTMLElement>('[data-chaps]');
  const chItems = [...root.querySelectorAll<HTMLElement>('[data-ch]')];
  const count = root.querySelector<HTMLElement>('[data-count]');
  const counts = (count?.dataset.counts ?? '').split(',').map(Number);
  const nf = new Intl.NumberFormat(document.documentElement.lang === 'en' ? 'en-GB' : 'de-DE');
  const lists = [...root.querySelectorAll<HTMLElement>('[data-list]')].map((el) => ({
    el,
    rows: [...el.querySelectorAll<HTMLElement>('[data-row]')],
    you: el.querySelector<HTMLElement>('[data-you]'),
    rc: el.querySelector<HTMLElement>('[data-rc]'),
    upN: el.querySelector<HTMLElement>('[data-up-n]'),
    upW: el.querySelector<HTMLElement>('[data-upw]'),
  }));
  const maps = [...root.querySelectorAll<SVGSVGElement>('[data-map]')].map((svg) => ({
    svg,
    vb: (svg.dataset.vb ?? '0 0 640 600').split(' ').map(Number),
    pins: [...svg.querySelectorAll<SVGGElement>('[data-mpin]')],
    ypin: svg.querySelector<SVGGElement>('[data-ypin]'),
    label: svg.querySelector<SVGTextElement>('[data-ylabel]'),
    ring: svg.querySelector<SVGCircleElement>('[data-ring]'),
  }));
  const YOU = [200, 262];
  const reviews = Number(lists[0]?.rc?.textContent ?? '37') || 37;

  root.classList.add('armed');
  root.classList.remove('s1', 's2', 's3', 's4', 'won');
  scaleScreens();

  const countAt = (y: number) => {
    for (let i = 0; i < SEG; i++) {
      if (y <= Y[i] && y >= Y[i + 1]) {
        const k = (Y[i] - y) / (Y[i] - Y[i + 1] || 1);
        return Math.round(counts[i] + (counts[i + 1] - counts[i]) * k);
      }
    }
    return counts[counts.length - 1];
  };

  // live progress (target from the scroll position, current follows it)
  const target = { e: 0, p: 0 };
  const cur = { e: 0, p: 0 };
  const read = () => {
    const r = root.getBoundingClientRect();
    target.e = clamp(1 - r.top / innerHeight);
    target.p = clamp(-r.top / Math.max(1, root.offsetHeight - innerHeight));
  };

  let last = { cls: '', cap: -1, n: -1, won: false };
  const render = (animate: boolean) => {
    const { e, p } = cur;
    const desk = !!mbp && mbp.offsetParent !== null;

    // arrival: the devices settle, the search types itself, the results load
    const k0 = smooth(e);
    if (rig) rig.style.transform = `perspective(1800px) translateY(${((1 - k0) * 70).toFixed(1)}px) rotateX(${((1 - k0) * 14).toFixed(2)}deg) scale(${(0.93 + 0.07 * k0).toFixed(4)})`;
    showQuery(Math.round(query.length * clamp((e - 0.3) / 0.5)));
    const load = clamp((e - 0.84) / 0.16);

    // the climb
    const c = clamp((p - 0.05) / 0.7);
    const x = c * SEG;
    let s = Math.min(Math.floor(x), SEG - 1);
    let f = x - s;
    if (c >= 1) { s = SEG - 1; f = 1; }
    const m = smooth(clamp((f - 0.3) / 0.7));
    const y = Y[s] + (Y[s + 1] - Y[s]) * m;
    const fk = [1, 2, 3, 4].map((k) => (s > k - 1 ? 1 : s === k - 1 ? smooth(clamp(f / 0.28)) : 0));
    const lift = m > 0 && m < 1 ? Math.sin(m * Math.PI) : 0;
    let up = 0, upN = Y[s] - Y[s + 1];
    if (m > 0.08) up = clamp((m - 0.08) / 0.15);
    else if (s > 0 && f < 0.26) { up = 1 - clamp(f / 0.26); upN = Y[s - 1] - Y[s]; }
    const land = clamp((p - 0.76) / 0.06);
    up *= 1 - clamp((p - 0.755) / 0.03); // the last tag fades once you are first
    const won = p >= 0.78;

    const cls = fk.map((v, i) => (v > 0.001 ? 's' + (i + 1) : '')).join(' ') + (won ? ' won' : '');
    if (cls !== last.cls) {
      for (let i = 1; i <= 4; i++) root.classList.toggle('s' + i, fk[i - 1] > 0.001);
      root.classList.toggle('won', won);
    }

    lists.forEach((L) => {
      if (L.el.offsetParent === null) return;
      const rh = L.el.clientHeight / 7;
      L.el.style.setProperty('--f1', fk[0].toFixed(3));
      L.el.style.setProperty('--f2', fk[1].toFixed(3));
      L.el.style.setProperty('--f3', fk[2].toFixed(3));
      L.el.style.setProperty('--f4', fk[3].toFixed(3));
      L.el.style.setProperty('--lift', up.toFixed(3));
      L.rows.forEach((row, i) => {
        const slot = i + clamp(i + 1 - y, 0, 1);
        const ld = clamp(load * 1.7 - i * 0.1);
        row.style.transform = `translateY(${(slot * rh + (1 - ld) * 10).toFixed(1)}px)`;
        row.style.opacity = (ld * (1 - 0.5 * clamp(slot - i))).toFixed(3);
      });
      if (L.you) {
        const ld = clamp(load * 1.7 - 0.6);
        L.you.style.transform = `translateY(${(y * rh + (1 - ld) * 10).toFixed(1)}px) scale(${(1 + lift * 0.025).toFixed(4)})`;
        L.you.style.opacity = ld.toFixed(3);
        L.you.style.boxShadow = lift > 0.01 ? `inset 3px 0 0 #f07022, 0 ${(6 + lift * 10).toFixed(1)}px ${(16 + lift * 16).toFixed(1)}px -8px rgba(32, 33, 36, ${(0.18 + lift * 0.22).toFixed(2)})` : '';
      }
      if (L.rc) L.rc.textContent = String(Math.round(reviews * fk[2]));
      if (L.upN) L.upN.textContent = String(upN);
      if (L.upW) L.upW.textContent = (upN === 1 ? L.upW.dataset.one : L.upW.dataset.many) ?? '';
    });

    // the map: pins arrive with the results, yours grows, the view closes in on it
    maps.forEach((M) => {
      const z = 1 + 0.14 * c + 0.12 * smooth(land);
      const [x0, y0, w, h] = M.vb;
      M.svg.setAttribute('viewBox', `${(YOU[0] - (YOU[0] - x0) / z).toFixed(1)} ${(YOU[1] - (YOU[1] - y0) / z).toFixed(1)} ${(w / z).toFixed(1)} ${(h / z).toFixed(1)}`);
      M.pins.forEach((g, i) => { g.style.opacity = clamp(load * 1.7 - i * 0.1).toFixed(3); });
      const ps = (1.05 + ((6 - y) / 6) * 0.85) * clamp(load * 1.7 - 0.6);
      M.ypin?.setAttribute('transform', `translate(${YOU[0]} ${YOU[1]}) scale(${ps.toFixed(3)})`);
      if (M.label) M.label.style.opacity = fk[0].toFixed(3);
      if (M.ring) {
        M.ring.setAttribute('r', (14 + 34 * land).toFixed(1));
        M.ring.setAttribute('opacity', (land > 0 && land < 1 ? (1 - land) * 0.9 : 0).toFixed(3));
      }
    });

    // the rail: rank, chapters, count
    if (odo) odo.style.transform = `translateY(${(-y).toFixed(3)}em)`;
    const cap = c <= 0.002 ? 0 : Math.min(chItems.length - 1, s + 1);
    if (cap !== last.cap) chItems.forEach((el, i) => { el.classList.toggle('on', i === cap); el.classList.toggle('done', i < cap); });
    chaps?.style.setProperty('--cp', clamp((s + m) / SEG).toFixed(3));
    const n = countAt(y);
    if (count && n !== last.n) count.textContent = nf.format(n);

    // the iPhone: always-on display until the first call, then the camera moves to it at #1
    const wake = Math.max(clamp((1.6 - y) / 0.6), won ? 1 : 0);
    if (off) off.style.opacity = (0.62 * (1 - wake)).toFixed(3);
    const focus = desk ? smooth(clamp((p - 0.8) / 0.08)) : 0;
    if (mbp) mbp.style.transform = desk ? `translateX(${(-4 * focus).toFixed(2)}%) scale(${(1 - 0.05 * focus).toFixed(4)})` : '';
    if (dimmer) dimmer.style.opacity = (0.5 * focus).toFixed(3);
    if (iph) {
      const w = mbp?.offsetWidth ?? 0;
      iph.style.transform = desk
        ? `translate(${(-(w * 0.1) * focus + (1 - k0) * 60).toFixed(1)}px, ${(-(w * 0.025) * focus).toFixed(1)}px) scale(${(1 + 0.32 * focus).toFixed(4)})`
        : '';
    }
    syncNotes(y, p, animate);
    if (hint) hint.style.opacity = (clamp((e - 0.75) / 0.25) * (1 - clamp(p / 0.04))).toFixed(3);

    last = { cls, cap, n, won };
  };

  // follow the scroll with a short critically damped ease (glides on wheels and on touch)
  let raf = 0, t0 = 0;
  const tick = (t: number) => {
    const dt = Math.min(0.05, (t - (t0 || t)) / 1000);
    t0 = t;
    const k = 1 - Math.exp(-dt / 0.085);
    cur.e += (target.e - cur.e) * k;
    cur.p += (target.p - cur.p) * k;
    const done = Math.abs(target.e - cur.e) < 0.0004 && Math.abs(target.p - cur.p) < 0.0004;
    if (done) { cur.e = target.e; cur.p = target.p; }
    render(true);
    raf = done ? 0 : requestAnimationFrame(tick);
  };
  const wakeLoop = () => { read(); if (!raf) { t0 = 0; raf = requestAnimationFrame(tick); } };
  addEventListener('scroll', wakeLoop, { passive: true });
  addEventListener('resize', () => { scaleScreens(); wakeLoop(); }, { passive: true });

  read();
  cur.e = target.e;
  cur.p = target.p;
  render(false);
  // test hook for background tabs, where requestAnimationFrame does not run
  (window as unknown as { __climb?: () => void }).__climb = () => { read(); cur.e = target.e; cur.p = target.p; render(false); };
}
