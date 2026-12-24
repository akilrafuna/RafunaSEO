// The loading screen of the home page (components/Loader.astro). The logo fills up while the things that have to be there
// before anybody scrolls arrive: the letters, the first picture and, where the film plays, its frames. It never holds a
// visitor for long: after LIMIT the page opens and the rest arrives behind the scenes.
// <html class="loading"> is set by the inline script in Base.astro, which also takes it away again if no script ever runs.
const root = document.documentElement, el = document.getElementById('load'), still = root.classList.contains('still');
const LIMIT = still ? 2500 : 7000, LEAST = still ? 500 : 900, from = performance.now();
let film = still || !el ? 1 : 0, base = 0, open: () => void, done = !el || !root.classList.contains('loading');
/** Settles when the page is open. */
export const ready = new Promise<void>((ok) => { open = ok; });

function finish() {
  if (done) return; done = true; el!.style.setProperty('--p', '1');
  setTimeout(() => { root.classList.add('opening'); root.classList.remove('loading'); try { sessionStorage.setItem('rs-in', '1'); } catch { /* private mode */ } open(); setTimeout(() => { el!.remove(); root.classList.remove('opening'); }, 800); }, still ? 60 : 260);
}
const check = () => { if (done) return; const p = base * 0.15 + film * 0.85; el!.style.setProperty('--p', p.toFixed(3)); if (base === 1 && film >= 1) setTimeout(finish, Math.max(0, LEAST - (performance.now() - from))); };
/** How much of the film is there, 0 to 1. */
export function filmAt(p: number) { if (p > film) { film = Math.min(1, p); check(); } }

if (done) { el?.remove(); open!(); }
else {
  const img = document.querySelector<HTMLImageElement>('.poster img');
  Promise.allSettled([document.fonts?.ready, img?.decode()]).then(() => { base = 1; check(); });
  setTimeout(finish, LIMIT); check();
}
