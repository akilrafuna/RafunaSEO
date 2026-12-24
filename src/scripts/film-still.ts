// Phones and reduced motion: no film, only the name laid on the roof of the still picture. A file of its own, so that a
// phone does not load the film's scripts.
import { cameraAt, cover, lay, riseAt, roofPlane, type Variant } from '../lib/maketa';
import { reels } from '../data/film';

export function stillFilm(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('.stage')!, roof = root.querySelector<HTMLElement>('.nm-roof')!;
  const put = () => { const W = stage.clientWidth, H = stage.clientHeight, v: Variant = W / H >= 1 ? 'wide' : 'tall', a = reels[v].w / reels[v].h; roof.style.transform = lay(cameraAt(0, v, a), roofPlane(riseAt(0)), 850, 360, cover(W, H, a, 0.5, 0)); roof.style.visibility = 'visible'; };
  new ResizeObserver(put).observe(stage);
}
