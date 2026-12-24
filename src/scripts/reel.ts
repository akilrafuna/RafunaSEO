// The pictures of a scroll film, unpacked just ahead of the visitor. Two ways to get them:
//  - video: packs of twelve frames (a key frame and what changes after it) go through the browser's own video decoder.
//    Hundreds of frames weigh as little as a few dozen pictures did, and unpacking one takes a millisecond or two
//  - stills: every sixth frame as a picture, where there is no such decoder or the visitor is saving data
// Both fill `maps` (frame number -> bitmap) around the place last given to aim(). Only that window stays unpacked.
import type { Reel } from '../data/film';
export type Source = { maps: Map<number, ImageBitmap>; step: number; aim(at: number, speed: number): void; load(): void; sleep(on: boolean): void; close(): void };
type Hooks = { base: string; got: () => void; dead: () => void; part: (p: number) => void /* how much has arrived, 0 to 1 */ };
const small = matchMedia('(pointer: coarse)').matches, memory = (navigator as { deviceMemory?: number }).deviceMemory ?? 8;

function cache(keep: number, spot: () => number) {
  const maps = new Map<number, ImageBitmap>();
  return { maps, put(i: number, b: ImageBitmap) { maps.get(i)?.close(); maps.set(i, b); while (maps.size > keep) { const at = spot(); let far = -1, d = -1; for (const j of maps.keys()) { const e = Math.abs(j - at); if (e > d) { d = e; far = j; } } maps.get(far)!.close(); maps.delete(far); } }, clear() { maps.forEach((b) => b.close()); maps.clear(); } };
}

export const canPlay = async (reel: Reel) => {
  const net = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (net?.saveData || /2g|3g/.test(net?.effectiveType ?? '') || !('VideoDecoder' in window)) return false;
  try { return !!(await VideoDecoder.isConfigSupported({ codec: reel.codec, codedWidth: reel.w, codedHeight: reel.h })).supported; } catch { return false; }
};

export function video(reel: Reel, { base, got, dead, part }: Hooks): Source {
  const G = reel.gop, N = reel.n, AHEAD = small ? 10 : 15, BEHIND = small ? 3 : 5, DEPTH = small ? 8 : 12, LEAD = 45; // frames, frames, frames, ms
  let at = 0, v = 0, dir = 1, open = true, asleep = false, dec: VideoDecoder | undefined, g = -1, k = 0, rate = 0.25, last = 0, errors = 0, stall = 0;
  const lead = () => Math.min(N - 1, Math.max(0, at + v * LEAD)), store = cache(small ? 20 : 32, lead), { maps } = store;
  const packs: (Uint8Array[] | undefined)[] = Array(Math.ceil(N / G)), asked = new Set<number>(), inside = new Set<number>(); // inside: given to the decoder, not out yet
  const size: ImageBitmapOptions | undefined = small && memory < 4 ? { resizeWidth: Math.round(reel.w * 0.7), resizeHeight: Math.round(reel.h * 0.7) } : undefined; // phones with little memory hold smaller pictures

  // ---------- unpacking ----------
  const bitmap = async (f: VideoFrame) => { try { return await createImageBitmap(f, size); } catch { const c = new OffscreenCanvas(f.displayWidth, f.displayHeight); c.getContext('2d')!.drawImage(f, 0, 0); return c.transferToImageBitmap(); } finally { f.close(); } };
  const out = async (f: VideoFrame) => {
    const i = f.timestamp, now = performance.now(), dt = now - last; last = now; if (inside.size > 2 && dt < 120) rate += (1 / Math.max(0.6, dt) - rate) * 0.12;
    if (!open || asleep || maps.has(i)) { f.close(); inside.delete(i); feed(); return; }
    try { const b = await bitmap(f); inside.delete(i); if (!open || asleep) { b.close(); return; } store.put(i, b); errors = 0; got(); } catch { inside.delete(i); if (++errors > 3) stop(); }
    feed();
  };
  const stop = () => { if (open) { close(); dead(); } };
  const make = () => {
    inside.clear(); g = -1; dec = new VideoDecoder({ output: out, error: () => { dec = undefined; inside.clear(); if (++errors > 3) stop(); else setTimeout(feed, 60 * errors); } }); // also happens when the browser takes the decoder back from a hidden tab
    dec.configure({ codec: reel.codec, codedWidth: reel.w, codedHeight: reel.h, optimizeForLatency: true });
  };
  const has = (i: number) => maps.has(i) || inside.has(i), ready = (i: number) => i >= 0 && i < N && !!packs[Math.floor(i / G)] && !has(i);
  function goal() { // the frame that is missed most
    if (Math.abs(v) > rate * 0.75) { const s = Math.sign(v), g0 = Math.round(lead() / G); for (let j = 0; j < 4; j++) if (ready((g0 + j * s) * G)) return (g0 + j * s) * G; return -1; } // too fast for every frame: key frames, from where the visitor will be
    const a = Math.floor(at), here = Math.floor(a / G);
    if (!packs[here]) { for (let j = 1; j < packs.length; j++) for (const p of [here - j * dir, here + j * dir]) if (packs[p]) return ready(p * G) ? p * G : -1; return -1; } // not here yet: the nearest sharp frame there is
    for (let j = 0; j <= AHEAD; j++) { const i = dir > 0 ? a + j : a + 1 - j; if (ready(i)) return i; } for (let j = 1; j <= BEHIND; j++) { const i = dir > 0 ? a - j : a + 1 + j; if (ready(i)) return i; } return -1;
  }
  function feed() {
    if (!open || asleep) return; clearTimeout(stall);
    try {
      while (inside.size < DEPTH) {
        const i = goal(); if (i < 0) break; if (!dec || dec.state === 'closed') make();
        const p = Math.floor(i / G), q = i - p * G; if (p !== g || q < k) { g = p; k = 0; } // a pack is always read from its key frame on
        const n = g * G + k; dec!.decode(new EncodedVideoChunk({ type: k ? 'delta' : 'key', timestamp: n, data: packs[g]![k] as Uint8Array<ArrayBuffer> })); inside.add(n); k++;
      }
    } catch { dec = undefined; inside.clear(); if (++errors > 3) { stop(); return; } }
    if (inside.size) stall = window.setTimeout(() => { if (dec?.state === 'configured' && inside.size && performance.now() - last > 60) { g = -1; dec.flush().catch(() => {}); } }, 90); // some decoders hold the last frames back until they are told that nothing follows
  }

  // ---------- loading: around the visitor first, then a thin net over the whole film for sudden jumps ----------
  let busy = 0, going = false, misses = 0, came = 0;
  const unpack = (b: ArrayBuffer) => { const d = new DataView(b), n = d.getUint8(0), l: Uint8Array[] = []; let o = 1 + n * 4; for (let i = 0; i < n; i++) { const s = d.getUint32(1 + i * 4, true); l.push(new Uint8Array(b, o, s)); o += s; } return l; };
  const next = () => { const c = Math.floor(at / G); let best = -1, low = Infinity; for (let i = 0; i < packs.length; i++) { if (packs[i] || asked.has(i)) continue; const d = (i - c) * dir; let s = d >= 0 ? d : d * -2.5; if (i % 8 === 0) s = Math.min(s, 6 + Math.abs(d) * 0.02); if (s < low) { low = s; best = i; } } return best; };
  function load() {
    going = true; while (open && busy < 8) {
      const i = next(); if (i < 0) return; busy++; asked.add(i);
      fetch(`${base}${reel.dir}${String(i).padStart(2, '0')}.bin`).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))).then((b) => { packs[i] = unpack(b); part(++came / packs.length); feed(); }).catch(() => { asked.delete(i); if (++misses > 6) { busy = 99; if (!came) stop(); } }).finally(() => { busy--; load(); });
    }
  }
  function close() { open = false; clearTimeout(stall); try { dec?.close(); } catch { /* already closed */ } dec = undefined; store.clear(); packs.length = 0; }
  return {
    maps, step: 1, load: () => { if (!going) load(); }, close,
    aim(a, s) { if (s) dir = s > 0 ? 1 : -1; at = a; v = s; feed(); },
    sleep(on) { if (on === asleep) return; asleep = on; if (on) { clearTimeout(stall); try { dec?.close(); } catch { /* fine */ } dec = undefined; inside.clear(); const near = Math.round(at); [...maps.keys()].forEach((i) => { if (Math.abs(i - near) > 1) { maps.get(i)!.close(); maps.delete(i); } }); } else feed(); }, // far off the screen it holds almost nothing
  };
}

export function stills(reel: Reel, { base, got, dead, part }: Hooks): Source {
  const S = reel.stills, last = Math.floor((reel.n - 1) / S), net = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection, thin = net?.saveData || /2g|3g/.test(net?.effectiveType ?? '') ? 4 : 1; // slow line: every fourth picture
  let at = 0, v = 0, dir = 1, cost = 16, failed = 0, open = true, going = false; const spot = () => (at + v * cost * 1) * S, store = cache(small ? 12 : 16, spot), { maps } = store, blobs: (Blob | undefined)[] = [], busy = new Set<number>(), jobs = Math.min(small ? 4 : 6, Math.max(2, (navigator.hardwareConcurrency || 4) - 1));
  const near = (i: number, by: number) => { for (let k = i; k >= 0 && k <= last; k += by) if (blobs[k]) return k; return -1; };
  const decode = async (i: number) => { if (busy.has(i) || !blobs[i]) return; busy.add(i); const from = performance.now(); try { const b = await createImageBitmap(blobs[i]!); if (!open) { b.close(); return; } store.put(i * S, b); failed = 0; cost += (Math.min(400, performance.now() - from) - cost) * 0.25; } catch { blobs[i] = undefined; if (++failed > 2 && !maps.size) dead(); } busy.delete(i); got(); ask(); };
  function wish() { // what is worth unpacking now, best first
    const lead = v * cost, l: number[] = [];
    if (Math.abs(lead) < 1.5) { const a = near(Math.floor(at), -1), b = near(Math.ceil(at), 1); let n = dir > 0 ? b : a; l.push(n, dir > 0 ? a : b); for (let k = 0; k < 4 && n >= 0; k++) l.push((n = near(n + dir, dir))); }
    else { const step = Math.sign(lead) * Math.max(1, Math.abs(lead) / jobs); for (let k = 0; k < jobs; k++) l.push(near(Math.round(Math.min(last, Math.max(0, at + lead + step * k))), dir)); }
    return l.filter((i, k) => i >= 0 && l.indexOf(i) === k && !maps.has(i * S) && !busy.has(i));
  }
  function ask() { for (const i of wish()) { if (busy.size >= jobs) return; decode(i); } }
  function load() {
    if (going) return; going = true; const o = [0, last]; for (let s = 32; s >= thin; s /= 2) for (let i = 0; i <= last; i += s) if (!o.includes(i)) o.push(i); let k = 0, came = 0;
    const next = async (): Promise<void> => { if (!open || k >= o.length) return; const i = o[k++]; try { const r = await fetch(`${base}${reel.dir}${String(i * S).padStart(3, '0')}.avif`); if (r.ok) { blobs[i] = await r.blob(); ask(); } } catch { /* offline: the poster stays */ } part(++came / o.length); return next(); }; for (let j = 0; j < 4; j++) next();
  }
  return { maps, step: S * thin, load, aim(a, s) { if (s) dir = s > 0 ? 1 : -1; at = a / S; v = s / S; ask(); }, sleep() {}, close() { open = false; store.clear(); } };
}
