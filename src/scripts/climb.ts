// The climb: flips data-state (and the cumulative s1..s4 classes that change "your" result) on the section as each
// step passes the reading line, fills the rail beside the steps, tweens the counter, sends a short burst of customer
// dots into the results on every state change (orange ones land on "you"), and cycles the search query through
// business types like a real search (typing, address bar, loading line). No library: CSS transitions move the rows.

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
type Query = { q: string; meta: string; name: string };

export function initClimb() {
  const root = document.querySelector<HTMLElement>('[data-climb]');
  if (!root) return;
  const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')];
  const count = root.querySelector<HTMLElement>('[data-count]');
  const card = root.querySelector<HTMLElement>('.card');
  const names = root.querySelector<HTMLElement>('[data-names]');
  const youRow = names?.querySelector<HTMLElement>('[data-you]') ?? null;
  const counts = (count?.dataset.counts ?? '').split(',').map(Number);
  const nf = new Intl.NumberFormat(document.documentElement.lang === 'en' ? 'en-GB' : 'de-DE');
  const expand = document.querySelector<HTMLElement>('[data-expand]');
  root.classList.add('armed');

  let state = -1;
  let lastChange = 0;
  let shown = counts[0] ?? 0;
  let tween = 0;

  const setCount = (to: number) => {
    if (!count) return;
    cancelAnimationFrame(tween);
    if (still()) { shown = to; count.textContent = nf.format(to); return; }
    const from = shown, t0 = performance.now(), dur = 1100;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      shown = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)));
      count.textContent = nf.format(shown);
      if (k < 1) tween = requestAnimationFrame(step);
    };
    tween = requestAnimationFrame(step);
  };

  // ---- customer dots: a burst per state change, most to the top results ----
  const youSlot = () => (youRow ? Number(getComputedStyle(youRow).getPropertyValue('--slot').trim() || 6) : 6);
  const fly = (slot: number, delay: number) => {
    if (!card || !names) return;
    const cb = card.getBoundingClientRect();
    const nb = names.getBoundingClientRect();
    const rowH = nb.height / 7;
    const mine = slot === youSlot();
    // dots start just above the results (under the search bar and tabs), never on top of the query
    const x0 = nb.left - cb.left + 30 + Math.random() * (nb.width * 0.5);
    const y0 = nb.top - cb.top - 6;
    const x1 = nb.right - cb.left - 26;
    const y1 = nb.top - cb.top + rowH * slot + rowH / 2;
    const dot = document.createElement('i');
    dot.className = 'climb-dot' + (mine ? ' mine' : '');
    card.append(dot);
    const mx = (x0 + x1) / 2 + 40, my = y0 + (y1 - y0) * 0.25;
    const a = dot.animate(
      [
        { transform: `translate(${x0}px, ${y0}px) scale(0.3)`, opacity: 0 },
        { transform: `translate(${x0}px, ${y0}px) scale(1)`, opacity: 1, offset: 0.12 },
        { transform: `translate(${mx}px, ${my}px) scale(1)`, opacity: 1, offset: 0.5 },
        { transform: `translate(${x1}px, ${y1}px) scale(0.7)`, opacity: 1, offset: 0.92 },
        { transform: `translate(${x1}px, ${y1}px) scale(0.2)`, opacity: 0 },
      ],
      { duration: 950, delay, easing: 'cubic-bezier(0.35, 0.6, 0.25, 1)', fill: 'backwards' },
    );
    a.onfinish = () => {
      dot.remove();
      if (mine && youRow) { youRow.classList.remove('landed'); void youRow.offsetWidth; youRow.classList.add('landed'); }
    };
  };
  const burst = (s: number) => {
    if (still() || !card) return;
    // more dots and a bigger share for "you" the higher you rank
    const n = 5;
    const share = [0.08, 0.2, 0.36, 0.5, 0.64][s] ?? 0.3;
    for (let i = 0; i < n; i++) {
      const slot = Math.random() < share ? youSlot() : [0, 0, 1, 1, 2, 3, 4][Math.floor(Math.random() * 7)];
      fly(slot, i * 130);
    }
  };

  const apply = (next: number) => {
    if (next === state) return;
    const first = state === -1;
    state = next;
    lastChange = performance.now();
    root.dataset.state = String(next);
    for (let i = 1; i <= 4; i++) root.classList.toggle('s' + i, i <= next);
    steps.forEach((s, i) => s.classList.toggle('on', i === next));
    setCount(counts[next] ?? counts[counts.length - 1]);
    if (!first) setTimeout(() => burst(next), 380);
  };

  // The reading line: below the sticky card on phones, a little above centre on desktop.
  const lineY = () => (innerWidth >= 1024 ? innerHeight * 0.58 : innerHeight * 0.93);
  const rail = root.querySelector<HTMLElement>('[data-rail]');
  let ticking = false;
  const measure = () => {
    ticking = false;
    const y = lineY();
    let next = 0;
    const tops = steps.map((s) => s.getBoundingClientRect().top);
    tops.forEach((top, i) => { if (top < y) next = i; });
    if (rail && tops.length > 1) {
      const p = Math.min(1, Math.max(0, (y - tops[0]) / (tops[tops.length - 1] - tops[0])));
      rail.style.setProperty('--p', p.toFixed(3));
    }
    // once the #1 row starts turning into the next section, stay at #1
    if (expand && expand.classList.contains('armed') && expand.getBoundingClientRect().top <= 1) next = steps.length - 1;
    apply(next);
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(measure); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  measure();

  // ---- the query cycles through business types while the card is on screen ----
  if (!card || !names || still()) return;
  const qEl = root.querySelector<HTMLElement>('[data-q]');
  let queries: Query[] = [];
  try { queries = JSON.parse(names.dataset.queries ?? '[]'); } catch { queries = []; }
  if (!qEl || queries.length < 2) return;
  const nmEls = [...names.querySelectorAll<HTMLElement>('[data-nm]')];
  const metaEls = [...names.querySelectorAll<HTMLElement>('[data-meta]')];
  const tabEl = root.querySelector<HTMLElement>('[data-tab]');
  const urlEl = root.querySelector<HTMLElement>('[data-url]');
  let qi = 0, visible = false, timer = 0, busy = false;
  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
  // the statement names the same search as the card, and the card stops changing once it hands off
  const chips = [...document.querySelectorAll<HTMLElement>('[data-chip-q]')];
  const handedOff = () => !!expand && expand.classList.contains('armed') && expand.getBoundingClientRect().top <= innerHeight * 0.1;
  // let the first screen settle: the first change waits for a scroll or for a few seconds of reading
  let scrolled = false;
  addEventListener('scroll', () => { scrolled = true; }, { passive: true, once: true });
  const next = async () => {
    if (busy || !visible || document.hidden || handedOff()) return;
    if (!scrolled && performance.now() < 7500) return;
    // never retype while a rank change is playing out: only when the reader has paused on a step
    if (performance.now() - lastChange < 3000) return;
    busy = true;
    qi = (qi + 1) % queries.length;
    const q = queries[qi];
    root.classList.add('typing');
    for (let t = qEl.textContent ?? ''; t.length; t = t.slice(0, -2)) { qEl.textContent = t; await wait(18); }
    qEl.textContent = '';
    for (let i = 1; i <= q.q.length; i++) { qEl.textContent = q.q.slice(0, i); await wait(34); }
    await wait(260);
    // "enter": the address bar and tab change, a loading line runs, the results swap
    root.classList.remove('typing');
    root.classList.add('swap', 'loading');
    if (tabEl) tabEl.textContent = q.q;
    if (urlEl) urlEl.textContent = `google.com/search?q=${q.q.replace(/ /g, '+')}`;
    await wait(300);
    nmEls.forEach((el) => { el.textContent = `${q.name} ${el.dataset.nm}`; });
    metaEls.forEach((el) => { el.textContent = q.meta.split(' · ')[0]; });
    chips.forEach((el) => { el.textContent = q.q; });
    root.classList.remove('swap');
    await wait(400);
    root.classList.remove('loading');
    busy = false;
  };
  new IntersectionObserver((es) => {
    visible = es.some((e) => e.isIntersecting);
    clearInterval(timer);
    if (visible) timer = window.setInterval(next, 4200);
  }).observe(card);
}
