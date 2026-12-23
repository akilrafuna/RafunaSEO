// The pre-rendered film of the model (drawn by film/, encoded into public/film/ by film/encode.mjs).
// `ts` are the frames' places on the camera's path, 0..1, spaced so that every step moves the picture by about the same
// amount; they are stored as whole steps of 0.00001.
import type { Variant } from '../lib/maketa';
import maketa from './maketa.json';

export type Reel = { dir: string; w: number; h: number; n: number; gop: number; stills: number; codec: string; ts: number[]; net: number[] /* the small copy: every how many frames, columns, width, height */ };
type Raw = Omit<Reel, 'dir' | 'ts'> & { d: number[] };
const reel = (v: Variant, dir: string): Reel => { const { d, ...r } = (maketa.film as unknown as Record<Variant, Raw>)[v]; let t = 0; return { ...r, dir, ts: [0, ...d.map((x) => (t += x) / 1e5)] }; };
export const reels: Record<Variant, Reel> = { wide: reel('wide', 'film/w/'), tall: reel('tall', 'film/t/') };
/** Path of the first frame inside public/: the picture the page opens with. */
export const poster = (v: Variant) => `${reels[v].dir}000.avif`;
