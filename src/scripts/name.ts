// The visitor's business name. Typed once in the hero, it goes up on every building of the page and into the
// WhatsApp message. It stays in this tab (sessionStorage) and is sent nowhere until the visitor sends it themselves.
const KEY = 'rs-name';
const root = document.documentElement;
let value = ''; try { value = sessionStorage.getItem(KEY) ?? ''; } catch { /* private mode */ }
let stand = root.dataset.you ?? '';
let inner: { el: HTMLElement; name: string } | undefined; // one section may use its own stand-in
const subs = new Set<() => void>();

const ctx = document.createElement('canvas').getContext('2d')!;
const fam = () => getComputedStyle(document.body).fontFamily;
let family = '';
const width = (s: string, weight = 650) => { ctx.font = `${weight} 100px ${family || (family = fam())}`; return ctx.measureText(s).width / 100 - s.length * 0.032; }; // letter-spacing -0.032em

// [data-fit] gets --len, the width of its longest word in em, and --all, the width of the whole name, so its own CSS can
// size it to stay on one line
/** Sets a name as large as its box allows, on one line or, for long names, two. Box size comes from data-w/data-h. */
export function fit(el: HTMLElement, name: string) {
  const w = Number(el.dataset.w), h = Number(el.dataset.h); const words = name.split(/\s+/); let best = { fs: Math.min(h * 0.62, (w * 0.92) / Math.max(0.1, width(name))), lines: [name] };
  if (words.length > 1) for (let i = 1; i < words.length; i++) { const a = words.slice(0, i).join(' '), b = words.slice(i).join(' '); const fs = Math.min(h * 0.42, (w * 0.92) / Math.max(width(a), width(b))); if (fs > best.fs * 1.12) best = { fs, lines: [a, b] }; }
  el.style.fontSize = `${best.fs.toFixed(1)}px`; el.replaceChildren(...best.lines.map((l) => { const s = document.createElement('span'); s.textContent = l; return s; }));
}
export function paint() {
  document.querySelectorAll<HTMLElement>('[data-name]').forEach((el) => { const n = value || (inner?.el.contains(el) ? inner.name : stand); if (el.dataset.w) fit(el, n); else { el.textContent = n; if ('fit' in el.dataset) { el.style.setProperty('--len', Math.max(...n.split(/\s+/).map((w) => width(w))).toFixed(2)); el.style.setProperty('--all', Math.max(1, width(n)).toFixed(2)); } } });
  document.querySelectorAll<HTMLAnchorElement>('a[data-ask]').forEach((a) => { if (value) a.href = `https://wa.me/${root.dataset.wa}?text=${encodeURIComponent(a.dataset.ask!.replace('{n}', value))}`; });
  document.querySelectorAll<HTMLInputElement>('[data-name-in]').forEach((i) => { if (i !== document.activeElement && i.value !== value) i.value = value; });
  subs.forEach((f) => f());
}
export const get = () => value;
export const onName = (f: () => void) => subs.add(f);
export function set(v: string) { value = v.replace(/\s+/g, ' ').trim().slice(0, 40); try { value ? sessionStorage.setItem(KEY, value) : sessionStorage.removeItem(KEY); } catch { /* fine */ } paint(); }
/** The stand-in shown until the visitor types. */
export function standIn(v: string) { stand = v; if (!value) paint(); }
/** A stand-in for one section only: the example trade of the search scenes. */
export function standInside(el: HTMLElement, v: string) { inner = { el, name: v }; if (!value) paint(); }
/** The WhatsApp link for a message; the sentence with the name is left out while there is none. */
export const waHref = (ask: string) => `https://wa.me/${root.dataset.wa}?text=${encodeURIComponent(value ? ask.replace('{n}', value) : ask.replace(/\s[^.]*\{n\}\.$/, ''))}`;

export function start() {
  stand = root.dataset.you ?? ''; paint(); document.fonts?.ready.then(() => { family = ''; paint(); });
  document.querySelectorAll<HTMLInputElement>('[data-name-in]').forEach((i) => i.addEventListener('input', () => set(i.value)));
  document.querySelectorAll<HTMLFormElement>('form[data-ask]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault(); const i = f.querySelector<HTMLInputElement>('[data-name-in]');
    if (!value) { i?.focus(); f.classList.remove('nudge'); void f.offsetWidth; f.classList.add('nudge'); return; }
    location.href = `https://wa.me/${root.dataset.wa}?text=${encodeURIComponent(f.dataset.ask!.replace('{n}', value))}`;
  }));
}
