// The words of the three search scenes: the visitor picks a trade, and every word changes with it. How the scenes move
// is in places-scroll.ts.
import type { Trade } from '../data/search';
import { standIn, standInside } from './name';

type Texts = { list: Trade[]; first: string; heads: string[]; prompt: string };
const L = 'ABCD', texts = new WeakMap<HTMLElement, Texts>();
export const chosen = new Set<(t: Trade) => void>();
export const data = (root: HTMLElement) => { let t = texts.get(root); if (!t) texts.set(root, (t = JSON.parse(root.querySelector('[data-search]')!.textContent!))); return t!; };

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
