// The year of calls: the three days of the year before us light up while the calendar comes in, then the year fills from
// January to December with the scroll and the number counts the lit days. Only days that change are touched.
import { track } from './scroll';
const sat = (v: number) => Math.min(1, Math.max(0, v));

export function startCalls(root: HTMLElement) {
  const run = root.querySelector<HTMLElement>('[data-run]')!, pin = run.querySelector<HTMLElement>('.pin')!, count = root.querySelector<HTMLElement>('[data-count]')!, was = root.querySelector<HTMLElement>('[data-was]')!, now = root.querySelector<HTMLElement>('[data-now]')!;
  const all = [...root.querySelectorAll<HTMLElement>('.k')], old = all.filter((k) => k.classList.contains('o')), rest = all.map((k, i) => ({ k, at: i + (((i * 7919) % 13) - 6) * 0.55 })).filter((r) => !old.includes(r.k)).sort((a, b) => a.at - b.at).map((r) => r.k);
  let a = 0, b = 0, shown = -1; root.classList.add('live');
  const go = (list: HTMLElement[], from: number, to: number) => { for (let i = Math.min(from, to); i < Math.max(from, to); i++) list[i].classList.toggle('lit', to > from); return to; };
  track(run, 'pass', (p) => {
    const free = getComputedStyle(pin).position === 'static', H = innerHeight, t = (p * (run.offsetHeight + H) - H) / H;
    a = go(old, a, t < -0.62 ? 0 : t < -0.44 ? 1 : t < -0.26 ? 2 : 3); b = go(rest, b, Math.round(sat(free ? (t + 0.2) / 0.7 : (t - 0.1) / 0.72) * rest.length));
    const n = Math.max(3, a + b); if (n !== shown) { shown = n; count.textContent = String(n); } was.classList.toggle('cur', !b); now.classList.toggle('cur', !!b);
  });
}
