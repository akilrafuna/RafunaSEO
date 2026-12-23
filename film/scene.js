// The maketa: a white model city with one orange building ("you"). Units are metres, y up, x east, z south.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';

import { ME, lerp, sat, ss, spline, riseAt, roofY, camera as cameraOf, cameraAt as camAt, roofPlane, signPlane } from '../src/lib/maketa.ts';
export { ME, lerp, sat, ss, riseAt };
export const meTop = roofY;

export const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- raw geometry builder ----------
class Geo {
  constructor() { this.p = []; this.n = []; this.w = []; this.s = []; this.ix = []; this.m = null; }
  quad(a, b, c, d, win) { // counter-clockwise seen from outside; win: [width, height, seed] makes it a window
    const n = b.clone().sub(a).cross(d.clone().sub(a)).normalize();
    const i = this.p.length / 3;
    [a, b, c, d].forEach((v, j) => { if (this.m) v = v.clone().applyMatrix4(this.m); this.p.push(v.x, v.y, v.z); const k = this.m ? n.clone().transformDirection(this.m) : n; this.n.push(k.x, k.y, k.z); if (win) this.w.push(j === 1 || j === 2 ? 1 : 0, j > 1 ? 1 : 0, win[0], win[1]); else this.w.push(0, 0, 0, 0); this.s.push(win ? win[2] : 0); });
    this.ix.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  tri(a, b, c) {
    const n = b.clone().sub(a).cross(c.clone().sub(a)).normalize(); const i = this.p.length / 3;
    for (let v of [a, b, c]) { if (this.m) v = v.clone().applyMatrix4(this.m); this.p.push(v.x, v.y, v.z); const k = this.m ? n.clone().transformDirection(this.m) : n; this.n.push(k.x, k.y, k.z); this.w.push(0, 0, 0, 0); this.s.push(0); }
    this.ix.push(i, i + 1, i + 2);
  }
  box(x0, y0, z0, x1, y1, z1, skipBottom = true) {
    if (x1 - x0 < 1e-4 || y1 - y0 < 1e-4 || z1 - z0 < 1e-4) return;
    this.quad(V(x0, y0, z1), V(x1, y0, z1), V(x1, y1, z1), V(x0, y1, z1));
    this.quad(V(x1, y0, z0), V(x0, y0, z0), V(x0, y1, z0), V(x1, y1, z0));
    this.quad(V(x1, y0, z1), V(x1, y0, z0), V(x1, y1, z0), V(x1, y1, z1));
    this.quad(V(x0, y0, z0), V(x0, y0, z1), V(x0, y1, z1), V(x0, y1, z0));
    this.quad(V(x0, y1, z1), V(x1, y1, z1), V(x1, y1, z0), V(x0, y1, z0));
    if (!skipBottom) this.quad(V(x0, y0, z0), V(x1, y0, z0), V(x1, y0, z1), V(x0, y0, z1));
  }
  add(geom, m) { // merge a three geometry
    const g = geom.index ? geom : geom; const pos = g.attributes.position, nor = g.attributes.normal; const i0 = this.p.length / 3; const v = V(0, 0, 0), k = V(0, 0, 0);
    const M = this.m ? this.m.clone().multiply(m) : m; const N = new THREE.Matrix3().getNormalMatrix(M);
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(M); k.fromBufferAttribute(nor, i).applyMatrix3(N).normalize(); this.p.push(v.x, v.y, v.z); this.n.push(k.x, k.y, k.z); this.w.push(0, 0, 0, 0); this.s.push(0); }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.ix.push(i0 + g.index.getX(i)); else for (let i = 0; i < pos.count; i++) this.ix.push(i0 + i);
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((this.p.length / 3) * 2), 2));
    g.setIndex(this.ix); return g;
  }
}
export class Bag { // one Geo per material key
  constructor() { this.g = {}; this.m = null; }
  k(key) { const g = (this.g[key] ??= new Geo()); g.m = this.m; return g; }
}

// ---------- facade helper: a box on one side of a w x d block, u along the side, depth outward ----------
const side = (g, s, w, d, u0, u1, y0, y1, a, b, skipBottom = false) => {
  if (s === 's') g.box(-w / 2 + u0, y0, d / 2 + a, -w / 2 + u1, y1, d / 2 + b, skipBottom);
  else if (s === 'n') g.box(w / 2 - u1, y0, -d / 2 - b, w / 2 - u0, y1, -d / 2 - a, skipBottom);
  else if (s === 'e') g.box(w / 2 + a, y0, d / 2 - u1, w / 2 + b, y1, d / 2 - u0, skipBottom);
  else g.box(-w / 2 - b, y0, -d / 2 + u0, -w / 2 - a, y1, -d / 2 + u1, skipBottom);
};
const seeds = rng(4242); // rooms, curtains and lamps behind the windows
export const pane = (g, s, w, d, u0, u1, y0, y1, a, seed = seeds()) => { if (u1 - u0 < 0.1) return; const win = [u1 - u0, y1 - y0, Math.min(0.98, seed)];
  if (s === 's') { const z = d / 2 + a; g.quad(V(-w / 2 + u0, y0, z), V(-w / 2 + u1, y0, z), V(-w / 2 + u1, y1, z), V(-w / 2 + u0, y1, z), win); }
  else if (s === 'n') { const z = -d / 2 - a; g.quad(V(w / 2 - u0, y0, z), V(w / 2 - u1, y0, z), V(w / 2 - u1, y1, z), V(w / 2 - u0, y1, z), win); }
  else if (s === 'e') { const x = w / 2 + a; g.quad(V(x, y0, d / 2 - u0), V(x, y0, d / 2 - u1), V(x, y1, d / 2 - u1), V(x, y1, d / 2 - u0), win); }
  else { const x = -w / 2 - a; g.quad(V(x, y0, -d / 2 + u0), V(x, y0, -d / 2 + u1), V(x, y1, -d / 2 + u1), V(x, y1, -d / 2 + u0), win); } };
const IN = 0.42;
const TYPES = {
  grid: { bay: 3.3, pier: 1.15, sill: 0.95, head: 0.4 },
  punched: { bay: 3.7, pier: 2.05, sill: 1.05, head: 0.5 },
  ribbon: { bay: 999, pier: 0.8, sill: 1.25, head: 0.4 },
  fins: { bay: 1.75, pier: 0.5, sill: 0.12, head: 0.3 },
  balcony: { bay: 4.1, pier: 1.0, sill: 0.14, head: 0.36 },
};

// o: w d floors type gf fh shop(sides) mat glass r(rng) roof
export function building(bag, o) {
  const { w, d, floors, type, r } = o; const T = TYPES[type]; const gf = o.gf ?? 4.3, fh = o.fh ?? 3.25; const mat = o.mat ?? 'white', glass = o.glass ?? 'core';
  const y0 = o.y0 ?? 0; const H = y0 + gf + (floors - 1) * fh; const W = bag.k(mat), G = bag.k(glass);
  G.box(-w / 2 + IN, y0, -d / 2 + IN, w / 2 - IN, H - 0.1, d / 2 - IN);
  for (const s of ['s', 'n', 'e', 'w']) {
    const L = s === 's' || s === 'n' ? w : d; const e = s === 's' || s === 'n' ? 0 : IN; const seg = (u0, u1, a, b, y1, y2) => side(W, s, w, d, Math.max(u0, e), Math.min(u1, L - e), y1, y2, a, b);
    const bays = T.bay > 100 ? 1 : Math.max(1, Math.round((L - T.pier) / T.bay)); const bw = (L - T.pier) / bays;
    // ground floor
    const shop = (o.shop ?? ['s']).includes(s);
    const gb = Math.max(1, Math.round(L / (shop ? 5 : 4))); const gp = shop ? 0.55 : 2.2; const gw = (L - gp) / gb;
    if (!o.noGround) {
      for (let i = 0; i <= gb; i++) seg(i * gw, i * gw + gp, -IN, 0, y0, y0 + gf - 0.95);
      if (!shop) seg(0, L, -IN, 0, y0, y0 + 1.1);
      seg(0, L, -IN, 0, y0 + gf - 0.95, y0 + gf + T.sill);
      for (let i = 0; i < gb; i++) pane(bag.k(o.panes ? 'front' : o.pane ?? 'win'), s, w, d, Math.max(e, i * gw + gp), Math.min(L - e, (i + 1) * gw), y0 + (shop ? 0.12 : 1.1), y0 + gf - 0.95, -IN + 0.03);
      if (shop) seg(0.4, L - 0.4, 0, 1.25, y0 + gf - 0.98, y0 + gf - 0.82);
    } else seg(0, L, -IN, 0, y0 + gf - 0.4, y0 + gf + T.sill);
    // upper floors
    for (let f = 1; f < floors; f++) {
      const b0 = y0 + gf + (f - 1) * fh + T.sill, b1 = y0 + gf + f * fh - T.head;
      for (let i = 0; i <= bays; i++) seg(i * bw, i * bw + T.pier, -IN, 0, b0, b1);
      if (f < floors - 1) seg(0, L, -IN, 0, b1, y0 + gf + f * fh + T.sill);
      if (type === 'balcony' && (s === 's' || s === 'n' || (s === 'e' && o.eb) || (s === 'w' && o.wb))) {
        for (let i = 0; i < bays; i++) if ((i + (o.alt ? f : 0)) % 2 === 0) {
          const u0 = i * bw + 0.35, u1 = (i + 1) * bw + T.pier - 0.35, y = y0 + gf + (f - 1) * fh;
          seg(u0, u1, 0, 1.35, y - 0.1, y + 0.1); seg(u0, u1, 1.25, 1.35, y + 0.1, y + 1.05); seg(u0, u0 + 0.1, 0, 1.25, y + 0.1, y + 1.05); seg(u1 - 0.1, u1, 0, 1.25, y + 0.1, y + 1.05);
        }
      }
      for (let i = 0; i < bays; i++) { const u0 = Math.max(e, i * bw + T.pier), u1 = Math.min(L - e, (i + 1) * bw), key = (o.panes && o.panes(u1 - u0)) || o.pane || 'win', k = u1 - u0 > 4.2 ? Math.round((u1 - u0) / 2.9) : 1; for (let j = 0; j < k; j++) pane(bag.k(key), s, w, d, u0 + ((u1 - u0) * j) / k, u0 + ((u1 - u0) * (j + 1)) / k, b0, b1, -IN + 0.03); }
    }
    seg(0, L, -0.32, 0, H - T.head, H + 0.85); // parapet
  }
  W.box(-w / 2 + 0.3, H - 0.2, -d / 2 + 0.3, w / 2 - 0.3, H, d / 2 - 0.3);
  if (o.roof !== false) roofStuff(W, G, w, d, H, r);
  return H;
}
function roofStuff(W, G, w, d, H, r) {
  const hx = (r() - 0.5) * (w - 7), hz = (r() - 0.5) * (d - 7);
  W.box(hx - 1.8, H, hz - 2.1, hx + 1.8, H + 2.5, hz + 2.1); W.box(hx - 2.0, H + 2.5, hz - 2.3, hx + 2.0, H + 2.68, hz + 2.3);
  const n = 1 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) { // rows of AC units
    const x = (r() - 0.5) * (w - 6), z = (r() - 0.5) * (d - 5); if (Math.abs(x - hx) < 4 && Math.abs(z - hz) < 4) continue;
    const c = 2 + Math.floor(r() * 3); for (let j = 0; j < c; j++) W.box(x + j * 1.5 - c * 0.75, H, z, x + j * 1.5 - c * 0.75 + 1.05, H + 0.95, z + 0.85);
  }
  if (r() < 0.45) { const z = (r() - 0.5) * (d - 4); W.box(-w / 2 + 1.5, H + 0.25, z, w / 2 - 1.5 - r() * 5, H + 0.65, z + 0.45); }
  if (r() < 0.4) { const x = (r() - 0.5) * (w - 6), z = (r() - 0.5) * (d - 6); for (let j = 0; j < 3; j++) { W.box(x + j * 1.9, H, z, x + j * 1.9 + 1.4, H + 0.5, z + 2.4); } }
}
export function house(bag, o) {
  const { w, d, r } = o; const W = bag.k('white'); const h = o.h ?? 6.1, ov = 0.55, rh = o.rh ?? Math.min(w, d) * 0.3;
  W.box(-w / 2, 0, -d / 2, w / 2, h, d / 2);
  for (const s of ['s', 'n', 'e', 'w']) { const L = s === 's' || s === 'n' ? w : d; const n = Math.max(2, Math.round(L / 3.4)); for (let f = 0; f < 2; f++) for (let i = 0; i < n; i++) { const u = (L / n) * (i + 0.5); side(W, s, w, d, u - 0.75, u + 0.75, 0.75 + f * 3, 2.55 + f * 3, 0, 0.09); pane(bag.k('win'), s, w, d, u - 0.62, u + 0.62, 0.88 + f * 3, 2.42 + f * 3, 0.1); } }
  const X = w / 2 + ov, Z = d / 2 + ov, y = h, t = 0.22; W.box(-X, y, -Z, X, y + t, Z, false);
  const y1 = y + t, y2 = y1 + rh;
  if (o.gable) { // ridge along x
    W.quad(V(-X, y1, Z), V(X, y1, Z), V(X, y2, 0), V(-X, y2, 0)); W.quad(V(X, y1, -Z), V(-X, y1, -Z), V(-X, y2, 0), V(X, y2, 0));
    W.tri(V(X, y1, Z), V(X, y1, -Z), V(X, y2, 0)); W.tri(V(-X, y1, -Z), V(-X, y1, Z), V(-X, y2, 0));
  } else {
    const k = Math.max(0, X - Z); const a = V(-k, y2, 0), b = V(k, y2, 0);
    W.quad(V(-X, y1, Z), V(X, y1, Z), b, a); W.quad(V(X, y1, -Z), V(-X, y1, -Z), a, b); W.tri(V(X, y1, Z), V(X, y1, -Z), b); W.tri(V(-X, y1, -Z), V(-X, y1, Z), a);
  }
  const cx = (r() - 0.5) * w * 0.5; W.box(cx - 0.4, y1, -Z * 0.45 - 0.4, cx + 0.4, y2 + 0.7, -Z * 0.45 + 0.4);
}

// ---------- small things ----------
const ico = (() => { const g = new THREE.IcosahedronGeometry(1, 6); const p = g.attributes.position, v = V(0, 0, 0); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.035 * Math.sin(v.x * 2.6 + 1) * Math.sin(v.y * 2.3) + 0.025 * Math.sin(v.z * 3.1 + 2); v.multiplyScalar(k); p.setXYZ(i, v.x, v.y, v.z); } g.deleteAttribute('uv'); const m = mergeByPos(g); m.computeVertexNormals(); return m; })();
function mergeByPos(g) { const p = g.attributes.position, map = new Map(), pos = [], ix = []; for (let i = 0; i < p.count; i++) { const k = `${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`; if (!map.has(k)) { map.set(k, pos.length / 3); pos.push(p.getX(i), p.getY(i), p.getZ(i)); } ix.push(map.get(k)); } const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setIndex(ix); return o; }
const trunk = new THREE.CylinderGeometry(0.1, 0.14, 1, 7);
const carBody = new RoundedBoxGeometry(4.3, 0.78, 1.82, 2, 0.3), carCab = new RoundedBoxGeometry(2.35, 0.7, 1.55, 2, 0.26);
const body = new THREE.LatheGeometry([[0, 0], [0.15, 0], [0.165, 0.04], [0.19, 0.6], [0.235, 1.18], [0.225, 1.33], [0.16, 1.43], [0.07, 1.47], [0, 1.475]].map(([x, y]) => new THREE.Vector2(x, y)), 16), head = new THREE.SphereGeometry(0.148, 16, 12);
const M4 = (x, y, z, ry = 0, sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), ry), V(sx, sy, sz));
export const tree = (bag, x, z, s, r) => { const W = bag.k('tree'); const R = 1.75 * s; W.add(trunk, M4(x, 1.1 * s, z, 0, 1, 2.4 * s, 1)); W.add(ico, M4(x, 2.0 * s + R * 0.8, z, r() * 6.28, R, R * 0.95, R)); if (r() < 0.55) W.add(ico, M4(x + (r() - 0.5) * 1.7 * s, 1.7 * s + R * 0.75, z + (r() - 0.5) * 1.7 * s, r() * 6.28, R * 0.68)); };
export const car = (bag, x, z, ry) => { bag.k('white').add(carBody, M4(x, 0.74, z, ry)); bag.k('glass').add(carCab, M4(x, 1.22, z, ry)); };
export const person = (bag, x, z, k = 'white') => { bag.k(k).add(body, M4(x, 0, z)); bag.k(k).add(head, M4(x, 1.63, z)); };
const at = (bag, x, z, rot, fn) => { bag.m = M4(x, 0, z, rot); fn(); bag.m = null; };

// ---------- the city ----------

export function city(variant, o = {}) {
  const bag = new Bag(); const r = rng(20261222); const kinds = ['grid', 'balcony', 'punched', 'ribbon', 'fins', 'grid', 'balcony'];
  // window panes that light up at dusk and go out one by one (six groups), drawn in the emission pass only
  const panes = (dens) => (wide) => (wide > 6 ? null : r() < dens ? 'lit' + Math.floor(r() * 6) : null);
  const blk = (x0, x1, front, d, floors, type, o = {}) => at(bag, (x0 + x1) / 2, front - d / 2, 0, () => building(bag, { w: x1 - x0, d, floors, type, r, panes: panes(0.16), ...o }));

  // front row, facing the square (z = 0): low on the left, taller towards the orange building
  const hs = (x, w, d, o = {}) => at(bag, x, -d / 2 - 1.2, 0, () => house(bag, { w, d, r, ...o }));
  blk(-118, -101, 0, 14, 4, 'grid'); hs(-92, 13, 10.5, { gable: true }); hs(-76.5, 11.5, 10, {}); blk(-68, -54.5, 0, 13, 3, 'balcony');
  hs(-46, 12.5, 10.5, { gable: true, h: 6.6 }); hs(-31.2, 11, 10, { h: 5.8 });
  blk(-17.6, -4.6, 0, 14, 4, 'balcony'); blk(-3.1, 13.2, 0, 15.2, o.rival ?? 5, 'grid');
  // east side of the square: these throw the long morning shadows over it
  const east = [[61, 76, 15.5, 11.5, 4, 'grid'], [61, 75, 29.5, 10.5, 6, 'balcony'], [61, 77, 42.5, 9.5, 5, 'fins'], [61, 76, 58, 12, 7, 'punched'], [61, 76, 76, 14, 5, 'grid']];
  // (on phones the headline lies where their shadows would fall, and only the first of them is ever in the picture)
  const tall = variant === 'tall';
  for (const [x0, x1, f, d, fl0, ty] of tall ? east.slice(0, 1) : east) { const fl = tall ? 2 : fl0; blk(x0, x1, f, d, fl, ty, { shop: ['w'], wb: true }); }
  for (let k = 0; k < 6; k++) { const x = 80 + r() * 2, n = 4 + Math.floor(r() * 5), ty = kinds[Math.floor(r() * 7)]; if (!tall || k === 0) blk(x, 97, 13 + k * 18, 14, n, ty); }
  // the park east of the orange building stays low, so the building is in the sun
  for (let i = 0; i < 15; i++) tree(bag, 45 + r() * 38, -4 - r() * 26, 0.95 + r() * 0.6, r);
  at(bag, 66, -15, 0.0, () => house(bag, { w: 11, d: 9, r, gable: false }));
  // everything north of the front row, on a loose grid
  const rowsZ = [-26, -50, -75, -101, -128, -157, -188, -222, -258];
  rowsZ.forEach((zf, ri) => {
    let x = -150 - ri * 14; const end = 170 + ri * 16;
    while (x < end) {
      const w = 11 + r() * 9; const front = zf - r() * 2.5; const inPark = ri < 1 && x > 40 && x < 84;
      const nearMe = ri === 0 && x + w > 8 && x < 44;
      if (inPark) { x += w; continue; }
      if (r() < (ri < 3 ? 0.38 : 0.2) && !nearMe) at(bag, x + w / 2, front - 6, 0, () => house(bag, { w: Math.min(w, 13), d: 9 + r() * 2, r, gable: r() < 0.5, h: 5.6 + r() * 1.4 }));
      else blk(x, x + w, front, 12.5 + r() * 3.5, nearMe ? 4 : x < 0 && ri < 2 ? 2 + Math.floor(r() * 3) : 3 + Math.floor(r() * 5), kinds[Math.floor(r() * 7)], { alt: r() < 0.5 });
      if (r() < 0.6) tree(bag, x + w + 1.6, front + 3.2, 0.7 + r() * 0.4, r);
      x += w + (r() < 0.24 ? 8.5 : 1.5 + r() * 2);
    }
  });
  // pavements: a kerb line around the square, a crossing, the side street
  const K = bag.k('kerb');
  K.box(-130, 0, -0.2, 38.2, 0.16, 3.6); K.box(45.5, 0, -34, 90, 0.16, 3.6); K.box(56.2, 0, 3.6, 100, 0.16, 110);
  for (let i = 0; i < 7; i++) K.box(39.0, 0, -20 + i * 1.25, 44.8, 0.03, -19.35 + i * 1.25);
  // street trees along the front, leaving the orange building's shopfront open
  for (const x of [-104, -88, -72, -56, -40, -24, -8, 6]) tree(bag, x + r() * 2, 2.6, 0.82 + r() * 0.2, r);
  for (const [x, z, a] of [[48.8, -2.2, 0], [70, -2.4, 0], [-23.6, -9.5, 1.571]]) car(bag, x, z, a);
  if (variant === 'wide') {
    for (const [x, z, s] of [[50.5, 9, 1.0], [51, 17.5, 1.1], [50.2, 26, 1.0], [50.9, 34.5, 1.12], [50.3, 43, 1.0], [50.8, 52, 1.1]]) tree(bag, x, z, s, r);
  }
  return bag;
}

// the orange building: a glazed ground floor behind columns; the tower slides up out of it. Every storey is a full floor
// plate with open corner loggias, tall windows set deep between piers, and glass balustrades.
const LOG = 3.05, DEEP = 0.62; // loggia: metres from the corner; how deep the windows sit
export function me(floors = ME.floors, part = 'all', first = 0) {
  const r = rng(7); const pod = new Bag(), tower = new Bag(); const { w, d, pod: P, fh } = ME;
  { // ground floor, slightly wider than the tower so it hides it while it rises
    const W = pod.k('orange'), B = pod.k('bronze'); const pw = w + 0.9, pd = d + 0.9, back = 1.5, top = P - 1.05;
    W.box(-pw / 2, 0, -pd / 2, pw / 2, 0.14, pd / 2); pod.k('mcore').box(-pw / 2 + back + 0.1, 0.14, -pd / 2 + back + 0.1, pw / 2 - back - 0.1, top, pd / 2 - back - 0.1);
    for (const s of ['s', 'n', 'e', 'w']) {
      const L = s === 's' || s === 'n' ? pw : pd, own = s === 's' || s === 'n', n = own ? 5 : 4, p = 0.62, b = (L - p) / n;
      for (let i = own ? 0 : 1; i <= (own ? n : n - 1); i++) side(W, s, pw, pd, i * b, i * b + p, 0.14, top, -p, 0); // columns
      side(W, s, pw, pd, own ? 0 : 0.6, own ? L : L - 0.6, top, P, -0.6, 0); side(W, s, pw, pd, own ? 0.1 : 0.7, own ? L - 0.1 : L - 0.7, P - 0.16, P, 0, 0.12); // beam and its cornice
      const a0 = back, a1 = L - back, m = own ? 6 : 4, q = (a1 - a0) / m; // the glass wall behind the columns
      for (let i = 0; i < m; i++) pane(pod.k('shop'), s, pw, pd, a0 + i * q, a0 + (i + 1) * q, 0.24, top - 0.06, -back, (i * 0.37 + (own ? 0.11 : 0.53)) % 0.97);
      for (let i = 0; i <= m; i++) side(B, s, pw, pd, a0 + i * q - 0.05, a0 + i * q + 0.05, 0.14, top, -back - 0.02, -back + 0.1); side(B, s, pw, pd, a0, a1, 0.14, 0.26, -back - 0.02, -back + 0.1); side(B, s, pw, pd, a0, a1, top - 0.1, top, -back - 0.02, -back + 0.1); side(B, s, pw, pd, a0, a1, 2.55, 2.63, -back - 0.02, -back + 0.08);
      if (s === 's') for (const u of [a0 + 2.5 * q, a0 + 3.5 * q]) side(B, s, pw, pd, u - 0.03, u + 0.03, 0.26, 2.55, -back - 0.02, -back + 0.08); // the doors
    }
    W.box(-pw / 2 + 0.5, top - 0.02, -pd / 2 + 0.5, pw / 2 - 0.5, top + 0.14, pd / 2 - 0.5, false); // ceiling of the walk behind the columns
    // the roof of the ground floor is a ring, the tower comes up through it
    W.box(-pw / 2 + 0.4, P - 0.2, d / 2 - 0.02, pw / 2 - 0.4, P, pd / 2 - 0.4); W.box(-pw / 2 + 0.4, P - 0.2, -pd / 2 + 0.4, pw / 2 - 0.4, P, -d / 2 + 0.02); W.box(-pw / 2 + 0.4, P - 0.2, -d / 2, -w / 2 + 0.02, P, d / 2); W.box(w / 2 - 0.02, P - 0.2, -d / 2, pw / 2 - 0.4, P, d / 2);
    side(W, 's', pw, pd, pw / 2 - 5.6, pw / 2 + 5.6, top - 0.34, top - 0.2, -0.3, 2.3); side(B, 's', pw, pd, pw / 2 - 5.5, pw / 2 + 5.5, top - 0.37, top - 0.34, -0.3, 2.2); // canopy over the doors
    for (const x of [-3.7, 3.7]) side(B, 's', pw, pd, pw / 2 + x - 0.04, pw / 2 + x + 0.04, top - 0.18, P - 0.35, 0, 0.08);
  }
  { // tower, y = 0 at its own base
    const W = tower.k('orange'), B = tower.k('bronze'), C = tower.k('mcore'); const H = floors * fh, SL = 0.44, X = w / 2, Z = d / 2;
    if (part !== 'crown') for (let f = 0; f < floors; f++) {
      const y = f * fh, y1 = y + SL, y2 = y + fh, yh = y2 - 0.2;
      W.box(-X, y, -Z, X, y1 - 0.1, Z, false); W.box(-X - 0.1, y1 - 0.1, -Z - 0.1, X + 0.1, y1, Z + 0.1, false); // floor plate and its edge
      C.box(-X + LOG + 0.12, y1, -Z + DEEP + 0.12, X - LOG - 0.12, y2, Z - DEEP - 0.12); C.box(-X + DEEP + 0.12, y1, -Z + LOG + 0.12, X - DEEP - 0.12, y2, Z - LOG - 0.12);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const cx = sx * (X - 0.36), cz = sz * (Z - 0.36); W.box(cx - 0.3, y1, cz - 0.3, cx + 0.3, y2, cz + 0.3); } // corner columns
      for (const s of ['s', 'n', 'e', 'w']) {
        const own = s === 's' || s === 'n', L = own ? w : d, n = own ? 5 : 3, p = 0.6, b = (L - 2 * LOG - p) / n, key = () => 'mine' + Math.floor(r() * 5);
        for (let i = 0; i <= n; i++) { const u = LOG + i * b; side(W, s, w, d, u, u + p, y1, y2, -DEEP - 0.12, 0); } // piers
        side(W, s, w, d, LOG, L - LOG, yh, y2, -DEEP - 0.12, -0.02);
        const frame = (u0, u1, a, part2) => { // bronze frame, a leaf in the middle, glass
          side(B, s, w, d, u0, u0 + 0.075, y1, yh, a, a + 0.12); side(B, s, w, d, u1 - 0.075, u1, y1, yh, a, a + 0.12); side(B, s, w, d, u0, u1, yh - 0.075, yh, a, a + 0.12); side(B, s, w, d, u0, u1, y1, y1 + 0.09, a, a + 0.12);
          for (let k = 1; k < part2; k++) { const m = u0 + ((u1 - u0) * k) / part2; side(B, s, w, d, m - 0.04, m + 0.04, y1, yh, a, a + 0.1); } pane(tower.k(key()), s, w, d, u0, u1, y1, yh, a + 0.03); };
        for (let i = 0; i < n; i++) { const u0 = LOG + i * b + p, u1 = LOG + (i + 1) * b; frame(u0, u1, -DEEP - 0.1, 2); for (const h of [0.36, 0.68, 1.0]) side(B, s, w, d, u0, u1, y1 + h - 0.02, y1 + h + 0.03, -0.12, -0.07); }
        for (const [u0, u1] of [[DEEP, LOG], [L - LOG, L - DEEP]]) { // the loggias: walls and windows on their two inner sides, a glass balustrade outside
          side(W, s, w, d, u0, u1, yh, y2, -LOG - 0.12, -LOG); frame(u0 + 0.12, u1 - 0.1, -LOG - 0.1, 2); side(W, s, w, d, u0, u0 + 0.12, y1, y2, -LOG - 0.12, -LOG); side(W, s, w, d, u1 - 0.1, u1, y1, y2, -LOG - 0.12, -LOG);
          const v0 = u0 < 1 ? 0.66 : L - LOG, v1 = u0 < 1 ? LOG : L - 0.66; side(B, s, w, d, v0, v1, y1 + 1.02, y1 + 1.08, -0.2, -0.12); pane(tower.k('rail'), s, w, d, v0, v1, y1 + 0.04, y1 + 1.02, -0.16, 0.5); }
      }
    }
    if (part !== 'floors') { // roof: plate, parapet with a coping
      W.box(-X, H, -Z, X, H + 0.3, Z, false); W.box(-X - 0.14, H + 0.2, -Z - 0.14, X + 0.14, H + 0.32, Z + 0.14, false);
      for (const s of ['s', 'n', 'e', 'w']) { const own = s === 's' || s === 'n', L = own ? w : d, e = own ? 0 : 0.3; side(W, s, w, d, e, L - e, H + 0.3, H + 0.82, -0.3, 0); side(W, s, w, d, own ? -0.06 : 0.36, own ? L + 0.06 : L - 0.36, H + 0.82, H + 0.9, -0.36, 0.06); }
    } else W.box(-X, H - 0.03, -Z, X, H + 0.01, Z, false);
    if (part === 'floors') return { pod, tower };
    // rooftop sign: a panel on posts at the front edge (the name itself is live HTML on top of it)
    const zf = d / 2 - 0.55, S2 = tower.k('sign'), sx = w / 2 - 0.4; S2.box(-sx, H + 1.5, zf - 0.35, sx, H + 6.0, zf, false);
    for (const [x0, y0, x1, y1] of [[-sx - 0.1, 1.4, sx + 0.1, 1.5], [-sx - 0.1, 6, sx + 0.1, 6.1], [-sx - 0.1, 1.5, -sx, 6], [sx, 1.5, sx + 0.1, 6]]) B.box(x0, H + y0, zf - 0.4, x1, H + y1, zf + 0.06, false); // its frame
    W.box(-8.4, H, -6.9, -4.6, H + 2.4, -4.7); W.box(-8.55, H + 2.4, -7.05, -4.45, H + 2.55, -4.55, false); for (let j = 0; j < 5; j++) { W.box(0.6 + j * 1.6, H, -6.6, 1.75 + j * 1.6, H + 1.0, -5.7); B.box(0.72 + j * 1.6, H + 1.0, -6.48, 1.63 + j * 1.6, H + 1.04, -5.82, false); }
    for (const x of [-7.6, -2.6, 2.6, 7.6]) { B.box(x - 0.1, H, zf - 0.6, x + 0.1, H + 5.2, zf - 0.36); B.box(x - 0.08, H + 0.32, zf - 3.0, x + 0.08, H + 0.46, zf - 0.4); }
  }
  return { pod, tower };
}
export function crane(bag, cx, cz, H, load, dir = 1) {
  const W = bag.k('white'); const B = (g, x0, y0, z0, x1, y1, z1, s) => g.box(cx + Math.min(x0 * dir, x1 * dir), y0, cz + z0, cx + Math.max(x0 * dir, x1 * dir), y1, cz + z1, s);
  for (const [a, b] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) B(W, a - 0.14, 0, b - 0.14, a + 0.14, H, b + 0.14);
  for (let q = 1; q < H; q += 1.7) for (const e of [-0.8, 0.8]) { B(W, -0.8, q, e - 0.07, 0.8, q + 0.16, e + 0.07); B(W, e - 0.07, q, -0.8, e + 0.07, q + 0.16, 0.8); }
  B(W, -9, H, -0.6, 27, H + 0.2, 0.6); B(W, -9, H + 1.5, -0.14, 27, H + 1.7, 0.14); for (let q = -9; q < 27; q += 1.7) B(W, q, H, -0.12, q + 0.15, H + 1.6, 0.12);
  B(W, -9, H - 2, -1, -6.2, H, 1); B(W, -0.9, H, -0.9, 0.9, H + 5, 0.9); B(W, 0.9, H - 1.9, 0.2, 2.5, H - 0.1, 1.7);
  B(W, 14.95, load + 6.2, -0.05, 15.05, H, 0.05); B(bag.k('orange'), 12.4, load + 4.6, -1.1, 17.6, load + 5.5, 1.1, false); for (const e of [12.6, 17.4]) B(W, Math.min(e, 15), load + 5.5, -0.04, Math.max(e, 15), load + 5.6, 0.04);
}
// what moves with the scroll: the tower, cars, and people walking to the orange building's door
export function moving(t, rise, variant, base, o) {
  const bag = new Bag(); o = o && typeof o === 'object' ? o : {};
  if (o.crane) crane(bag, ME.x + ME.w / 2 + 4.6, ME.z - 3, meTop(rise) + 22, meTop(rise), -1);
  if (o.queue) { const q = rng(5); for (let i = 0; i < o.queue; i++) { const u = i * 1.35, x = ME.x - 1.2 + (u < 11 ? u : 11 + Math.sin((u - 11) * 0.12) * 1.5 + (u - 11) * 0.35), z = u < 11 ? 2.1 + (q() - 0.5) * 0.25 : 2.1 + (u - 11) * 0.94; person(bag, x, z); } } const lift = meTop(rise) - ME.floors * ME.fh;
  for (const [k, g] of Object.entries(base.g)) { const G = bag.k(k); G.p = g.p.slice(); for (let i = 0; i < G.p.length; i += 3) { G.p[i] += ME.x; G.p[i + 1] += lift; G.p[i + 2] += ME.z; } G.n = g.n; G.w = g.w; G.s = g.s; G.ix = g.ix; }
  car(bag, 41.9, lerp(-6, -120, t), 1.571); car(bag, 40.2, lerp(-96, -9, Math.min(1, t * 1.25)), 1.571); car(bag, lerp(-37, 60, t), -17.6, 0); car(bag, lerp(3, -120, t), -19.9, 0); car(bag, lerp(-96, 30, t), -17.6, 0); car(bag, -20.4, lerp(-3, -70, t), 1.571);
  const r = rng(99); const N = o.people ?? (variant === 'plain' ? 0 : variant === 'tall' ? 26 : 46);
  for (let i = 0; i < N; i++) {
    const a = r(), lane = r(); let x0, z0;
    if (a < 0.5) { x0 = 38 + r() * 18; z0 = 4 + r() * 42; } else if (a < 0.72) { x0 = variant === 'wide' ? 14 + r() * 40 : 30 + r() * 26; z0 = 46 + r() * 22; } else { x0 = -70 + r() * 78; z0 = 1.9 + r() * 1.4; }
    if (variant === 'tall') { const u = r(); x0 = a < 0.55 ? 36 + u * 34 : -8 - u * 62; z0 = 1.9 + r() * 1.5; } // phones: along the pavement only, the square belongs to the headline
    const dx = ME.x + (lane - 0.5) * 13, len = Math.hypot(dx - x0, 2 - z0); const go = 0.02 + r() * 0.55, sp = len / 95; const k = sat((t - go) / sp), late = sat((t - go - sp) / 0.03);
    if (late >= 1) continue; person(bag, lerp(x0, dx, k), lerp(z0, 1.7, k) - late * 3);
  }
  return bag;
}
// a three.js camera from the shared maths
const toCam = (c, aspect) => { const cam = new THREE.PerspectiveCamera((Math.atan(c.tan) * 360) / Math.PI, aspect, 0.2, 2000); cam.position.set(...c.pos); cam.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(...c.r), V(...c.u), V(...c.f).negate())); cam.updateMatrixWorld(true); cam.updateProjectionMatrix(); return cam; };
export const cameraAt = (t, variant, aspect) => toCam(camAt(t, variant, aspect), aspect);
export const camera = (k, aspect) => toCam(cameraOf(k, aspect), aspect);
// a flat (orthographic) camera: pitch, yaw, target x y z, and the height of the view in metres
export const flatCam = ([pitch, yaw, x, y, z, h], aspect) => { const c = cameraOf([pitch, yaw, 300, x, y, z, 30], aspect); const cam = new THREE.OrthographicCamera((-h / 2) * aspect, (h / 2) * aspect, h / 2, -h / 2, 0.1, 2000); cam.position.set(...c.pos); cam.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(...c.r), V(...c.u), V(...c.f).negate())); cam.updateMatrixWorld(true); cam.updateProjectionMatrix(); return cam; };
export const corners = (p) => [[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b]) => V(...p.o.map((o, i) => o + a * p.w[i] + b * p.h[i])));
export const roofQuad = (rise) => corners(roofPlane(rise)); export const signQuad = (rise) => corners(signPlane(rise));
const mix3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k)); const lin = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
export const PAPER = lin('#eef2ef'), INK = lin('#061d29');
export function lightAt(t, variant) {
  // sun: from the east in the morning, over the south, down in the west
  const [az, el] = spline([variant === 'tall' ? [0, 74, 32] : [0, 80, 23], [0.25, 45, 36], [0.5, 5, 44], [0.68, -38, 26], [0.82, -62, 7], [1, -75, 2]], t); // az: 0 = south, + = east
  const sun = 1 - ss(0.74, 0.86, t), night = ss(0.7, 0.93, t), gold = ss(0.56, 0.76, t);
  const shade = mix3([0.445, 0.545, 0.585], [0.33, 0.47, 0.56], gold); // what a shadow keeps of the full light
  // the page colour behind the city: paper, an apricot horizon under a teal evening, ink
  const sky = spline([[0, ...PAPER], [0.56, ...PAPER], [0.7, ...lin('#f8e2cf')], [0.78, ...lin('#f3b88f')], [0.83, ...lin('#dd9472')], [0.87, ...lin('#7f6a70')], [0.91, ...lin('#1c4a5f')], [0.95, ...lin('#0a2b3b')], [1, ...INK]], t);
  const zen = spline([[0, ...PAPER], [0.54, ...PAPER], [0.7, ...lin('#c6dbe0')], [0.78, ...lin('#8fb7c2')], [0.83, ...lin('#4a8295')], [0.87, ...lin('#235a70')], [0.91, ...lin('#103a4d')], [0.95, ...lin('#082433')], [1, ...INK]], t);
  return { az, el, sun, night, gold, shade, sky, zen };
}

// ---------- the other scenes of the page ----------
export const MARK = 'M128,236l-62.35,-108c-17.47,-30.26 -10.7,-68.7 16.07,-91.16c10.94,-9.18 23.92,-14.61 37.28,-16.28c-1.7,2.95 -3.78,5.62 -5.93,8.35c-5.38,6.85 -12.07,14.4 -12.07,25.09c0,6.11 4.43,11.56 9.17,14.61c4.57,2.94 10.55,5.19 16.03,7.3c5.48,2.12 10.4,4.07 14.05,6.64c3.51,2.47 4.75,3.95 4.75,7.44c0,8.31 -4.15,12.58 -9.61,18.29c-5.46,5.71 -11.65,12.94 -12.39,23.71v64c0,2.76 2.24,5 5,5c2.76,0 5,-2.24 5,-5v-64c-0.73,-7.23 4.07,-11 9.61,-16.79c5.54,-5.79 12.39,-13.52 12.39,-25.21c0,-6.51 -4.25,-12.28 -9,-15.62c-4.6,-3.24 -10.68,-5.66 -16.2,-7.8c-5.52,-2.13 -10.54,-4.01 -14.22,-6.38c-3.51,-2.26 -4.58,-3.32 -4.58,-6.2c0,-7.31 4.31,-11.76 9.93,-18.91c3.2,-4.08 6.55,-8.95 8.91,-15.07c15.83,0.4 31.56,6.01 44.44,16.82c26.77,22.46 33.54,60.9 16.07,91.16z';
export function pin(bag, key, x, y, z, h, ry = 0, tilt = 0) { // the logo mark as a solid object, its tip at x y z
  const shapes = new SVGLoader().parse('<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="' + MARK + '"/></svg>').paths.flatMap((p) => SVGLoader.createShapes(p));
  const k = h / 216; const g = new THREE.ExtrudeGeometry(shapes, { depth: 34, bevelEnabled: true, bevelThickness: 2.4, bevelSize: 2.0, bevelOffset: -2.0, bevelSegments: 4, curveSegments: 40 });
  g.translate(-128, -236, -17); g.scale(k, -k, k); const ix = []; const p = g.attributes.position; for (let i = 0; i < p.count; i += 3) ix.push(i, i + 2, i + 1); g.setIndex(ix); g.computeVertexNormals();
  bag.k(key).add(g, new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt, ry, 0, 'YXZ')), V(1, 1, 1)));
}
// a row of shopfronts seen from the pavement: the first one is yours
export const SHOP = { w: 7.2, gap: 0.35, h: 5.4, n: 9 };
export function shops() {
  const bag = new Bag(); const { w, gap, h, n } = SHOP; const r = rng(5);
  for (let i = 0; i < n; i++) {
    const x0 = i * (w + gap), mine = i === 0; const W = bag.k(mine ? 'orange' : 'white'), G = bag.k(mine ? 'shop' : 'glass'); const x1 = x0 + w; const hh = h + (mine ? 0.5 : (r() - 0.5) * 0.5);
    W.box(x0, 0, -9, x0 + 0.42, hh, 0); W.box(x1 - 0.42, 0, -9, x1, hh, 0); W.box(x0, 3.25, -9, x1, hh, 0); W.box(x0 + 0.42, 0, -0.5, x1 - 0.42, 0.42, -0.12); // frame, stall riser
    G.box(x0 + 0.42, 0.42, -0.42, x1 - 0.42, 3.25, -0.34); // glass
    const dx = x0 + (i % 2 ? 1.0 : w - 2.3); W.box(dx - 0.08, 0, -0.46, dx, 3.25, -0.2); W.box(dx + 1.22, 0, -0.46, dx + 1.3, 3.25, -0.2); W.box(dx, 2.45, -0.46, dx + 1.22, 2.55, -0.2); W.box(dx + 1.0, 0.95, -0.3, dx + 1.06, 1.5, -0.16);
    for (let k = 1; k < 3; k++) { const mx = i % 2 ? dx + 1.3 + ((x1 - 0.42 - dx - 1.3) / 3) * k : x0 + 0.42 + ((dx - 0.08 - x0 - 0.42) / 3) * k; W.box(mx - 0.035, 0.42, -0.44, mx + 0.035, 3.25, -0.24); }
    bag.k(mine ? 'sign' : 'white').box(x0 + 0.5, 3.62, 0, x1 - 0.5, 4.86, 0.16, false); // the fascia sign
    W.box(x0 - 0.05, hh, -9, x1 + 0.05, hh + 0.14, 0.2, false); // cornice
    if (i % 3 !== 1) { const a = 3.45, z = 1.5; W.quad(V(x0 + 0.42, a - 0.62, z), V(x1 - 0.42, a - 0.62, z), V(x1 - 0.42, a, 0), V(x0 + 0.42, a, 0)); W.quad(V(x1 - 0.42, a - 0.62, z), V(x0 + 0.42, a - 0.62, z), V(x0 + 0.42, a - 0.03, 0), V(x1 - 0.42, a - 0.03, 0)); W.box(x0 + 0.42, a - 0.86, z - 0.03, x1 - 0.42, a - 0.6, z, false); }
    if (!mine) for (let f = 0; f < 2; f++) for (let k = 0; k < 2; k++) { const wx = x0 + 1.1 + k * 3.1; W.box(x0, hh + 0.14, -9, x1, hh + 6.6, -0.25); bag.k('glass').box(wx, hh + 1.0 + f * 2.9, -0.3, wx + 1.7, hh + 2.7 + f * 2.9, -0.2); W.box(wx - 0.1, hh + 0.86 + f * 2.9, -0.3, wx + 1.8, hh + 1.0 + f * 2.9, -0.02); }
    if (r() < 0.7 && i > 0) { bag.k('white').box(x0 + 1 + r() * 2, 0, 0.6, x0 + 1.7 + r() * 2, 0.5, 1.2); }
  }
  { const W = bag.k('orange'); W.box(0, 5.9, -9, SHOP.w, 12.6, -0.25); for (let f = 0; f < 2; f++) for (let k = 0; k < 2; k++) { const wx = 1.1 + k * 3.1; bag.k('mine' + (f + k) % 3).box(wx, 6.8 + f * 2.9, -0.3, wx + 1.7, 8.5 + f * 2.9, -0.2); W.box(wx - 0.1, 6.66 + f * 2.9, -0.3, wx + 1.8, 6.8 + f * 2.9, -0.02); } }
  bag.k('kerb').box(-60, 0, 4.2, 90, 0.02, 4.5); for (const [x, z, k] of [[2.1, 2.6, 'white'], [2.9, 2.9, 'white'], [5.0, 1.5, 'white'], [-1.6, 3.3, 'white'], [-3.2, 2.2, 'white'], [22, 2.4, 'white']]) person(bag, x, z, k);
  for (const x of [11.5, 27, 42]) tree(bag, x, 5.6, 0.72, r);
  return bag;
}
export const shopQuad = () => [V(0.62, 4.8, 0.17), V(SHOP.w - 0.62, 4.8, 0.17), V(SHOP.w - 0.62, 3.68, 0.17), V(0.62, 3.68, 0.17)];
// plans: the price is the height. 300 = 3 floors, 600 = 6, 1000 = 10; Atelier adds two more buildings
export const planFloors = (s) => { const k = [1.0, 3, 6, 10, 10], i = Math.min(3, Math.floor(s)), u = s - i; const e = u * u * (3 - 2 * u); return lerp(k[i], k[i + 1], e); };
export function plans(s, base) {
  const bag = new Bag(); const r = rng(3); const copy = (g0, floors, x, z, sc = 1) => { const lift = ME.pod + (floors - 1) * ME.fh - ME.floors * ME.fh; for (const [k, g] of Object.entries(g0.g)) { const G = bag.k(k), i0 = G.p.length / 3; for (let i = 0; i < g.p.length; i += 3) { G.p.push(g.p[i] * sc + x, (g.p[i + 1] + (g0 === base.tower ? lift : 0)) * sc, g.p[i + 2] * sc + z); G.n.push(g.n[i], g.n[i + 1], g.n[i + 2]); } for (const n of g.w) G.w.push(n); for (const n of g.s) G.s.push(n); for (const i of g.ix) G.ix.push(i + i0); } };
  copy(base.pod, 0, 0, 0); copy(base.tower, planFloors(s), 0, 0);
  const a = ss(3, 3.85, s), b = ss(3.15, 4, s); if (a > 0) { const y0 = (1 - a) * -26; const m = new Bag(); m.k('orange'); }
  if (a > 0) wing(bag, -21.5, 1.6, 13, 12, 5, (1 - a) * -20); if (b > 0) wing(bag, 20.5, 2.4, 12, 11, 4, (1 - b) * -17);
  for (const [x, z, k] of [[-12.5, 14.5, 1.0], [14.2, 15.2, 0.9]]) tree(bag, x, z, k, r);
  for (const [x, z] of [[-4, 11.5], [-3, 12.1], [3.5, 10.4], [7.2, 13.4]]) person(bag, x, z);
  return bag;
}
function wing(bag, x, z, w, d, floors, y) { const b2 = new Bag(); b2.m = M4(x, y, z); building(b2, { w, d, floors, type: 'grid', r: rng(11 + floors), mat: 'orange', glass: 'mcore', pane: 'mine0', gf: 4.4, roof: true }); for (const [k, g] of Object.entries(b2.g)) { const G = bag.k(k), i0 = G.p.length / 3; G.p.push(...g.p); G.n.push(...g.n); G.w.push(...g.w); G.s.push(...g.s); for (const i of g.ix) G.ix.push(i + i0); } }
export const planSign = (s) => { const y = ME.pod + (planFloors(s) - 1) * ME.fh, { w, d } = ME; const a = w / 2 - 0.4, zf = d / 2 - 0.54; return [V(-a, y + 6.0, zf), V(a, y + 6.0, zf), V(a, y + 1.5, zf), V(-a, y + 1.5, zf)]; };
// proof: three people alone on a square, then the crowd walks in (k = 0..1)
export function crowdPts(nB, tall) {
  const r = rng(42), pts = []; let guard = 0; const cx = tall ? 0 : 11, cz = tall ? 13 : -0.5, rx = tall ? 9.6 : 13.5, rz = tall ? 10.5 : 8.2;
  while (pts.length < nB && guard++ < 60000) { const a = r() * 6.283, q = Math.sqrt(r()); const x = cx + Math.cos(a) * q * rx, z = cz + Math.sin(a) * q * rz; if (pts.some((p) => (p[0] - x) ** 2 + (p[1] - z) ** 2 < 1.05)) continue; pts.push([x, z, r(), r()]); }
  return pts;
}
export function crowd(o, nB, tall) {
  const k = o.k ?? o, bag = new Bag(); const pts = crowdPts(nB, tall);
  if (!o.solo) for (const [x, z] of tall ? [[-1.9, -15.6], [0.3, -17.2], [1.6, -14.9]] : [[-20.5, 1.2], [-18.6, -0.6], [-17.2, 1.9]]) person(bag, x, z, 'white');
  for (const [x, z, a, b] of pts) { const go = a * 0.62, u = sat((k - go) / 0.38); if (u <= 0) continue; const e = 1 - (1 - u) * (1 - u); const from = tall ? [x * 1.5 + (b - 0.5) * 8, z + 34 + b * 6] : [x + 30 + b * 8, z * 1.5 + (b - 0.5) * 10]; person(bag, lerp(from[0], x, e), lerp(from[1], z, e), 'white'); }
  return bag;
}

// ---------- the kit: things on an empty table, seen with a flat camera ----------
const put = (bag, src, x, y, z) => { for (const [k, g] of Object.entries(src.g)) { const G = bag.k(k), i0 = G.p.length / 3; for (let i = 0; i < g.p.length; i += 3) G.p.push(g.p[i] + x, g.p[i + 1] + y, g.p[i + 2] + z); for (const n of g.n) G.n.push(n); for (const n of g.w) G.w.push(n); for (const n of g.s) G.s.push(n); for (const i of g.ix) G.ix.push(i + i0); } };
export const STAGE_GAP = 45;
export function kit(o) {
  const bag = new Bag(), r = rng(o.seed ?? 12), { pod: P, fh } = ME;
  if (o.pod) put(bag, me().pod, 0, 0, 0);
  if (o.floor) put(bag, me(1, 'floors').tower, 0, 0, 0);
  if (o.crown) put(bag, me(0, 'crown').tower, 0, 0, 0);
  if (o.heights) o.heights.forEach((n, i) => { const m = me(n), x = (i - (o.heights.length - 1) / 2) * (o.gap ?? 34); put(bag, m.pod, x, 0, 0); put(bag, m.tower, x, P, 0); if (o.trees !== false) { tree(bag, x + 15.5, 9.5, 1.05, r); if (i === 0) tree(bag, x - 15.5, 9, 0.95, r); } for (let k = 0; k < 4 + i * 5; k++) person(bag, x + (r() - 0.5) * 18, 9.8 + r() * 7); });
  if (o.pawn) for (const [x, z] of o.pawn === true ? [[0, 0]] : o.pawn) person(bag, x, z);
  if (o.stage !== undefined) stage(bag, o.stage, r);
  if (o.stages) for (let i = 0; i < 4; i++) { const one = new Bag(), a = (-28 * Math.PI) / 180; stage(one, i, r); put(bag, one, i * STAGE_GAP * Math.cos(a), 0, -i * STAGE_GAP * Math.sin(a)); } // in a row across the picture
  if (o.street) street(bag, r);
  if (!Object.keys(bag.g).length) bag.k('kerb').box(950, -2, 900, 951, -1, 901);
  return bag;
}
// a building site in four states: a pegged-out plot, the ground floor, half way up with a crane, done
function stage(bag, n, r) {
  const { w, d, pod: P, fh } = ME; const W = bag.k('white'), K = bag.k('kerb');
  K.box(-w / 2 - 7, 0, -d / 2 - 6, w / 2 + 7, 0.14, d / 2 + 7);
  if (n === 0) {
    const O = bag.k('orange'); const a = w / 2 + 0.4, b = d / 2 + 0.4; for (const [x0, z0, x1, z1] of [[-a, -b, a, -b + 0.5], [-a, b - 0.5, a, b], [-a, -b, -a + 0.5, b], [a - 0.5, -b, a, b]]) O.box(x0, 0.14, z0, x1, 0.3, z1);
    for (const [x, z] of [[-a, -b], [a, -b], [-a, b], [a, b]]) O.box(x - 0.3, 0.14, z - 0.3, x + 0.3, 2.2, z + 0.3);
    person(bag, -2.5, 3); person(bag, -0.8, 3.6); W.box(3.2, 0.14, 2.2, 5.6, 1.1, 3.6); W.box(3.5, 1.1, 2.4, 5.3, 1.16, 3.4);
  } else {
    const m = me(n === 1 ? 1 : n === 2 ? 4 : 9); put(bag, m.pod, 0, 0.14, 0);
    if (n > 1) { const t = m.tower; if (n === 2) { for (const g of Object.values(t.g)) { /* the sign and roof come last */ const keep = []; for (let i = 0; i < g.ix.length; i += 3) { const y = Math.max(g.p[g.ix[i] * 3 + 1], g.p[g.ix[i + 1] * 3 + 1], g.p[g.ix[i + 2] * 3 + 1]); if (y < 4 * fh + 0.02) keep.push(g.ix[i], g.ix[i + 1], g.ix[i + 2]); } g.ix = keep; } } put(bag, t, 0, P + 0.14, 0); }
    if (n === 2) { // columns waiting for the next floor, and the crane
      const O = bag.k('orange'), y = P + 4 * fh + 0.1; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) O.box(-w / 2 + 0.8 + i * 6.0, y, -d / 2 + 0.8 + j * 6.4, -w / 2 + 1.4 + i * 6.0, y + 2.7, -d / 2 + 1.4 + j * 6.4);
      crane(bag, -w / 2 - 4.2, 0, P + 9 * fh, y + 1.5);
    }
    const pawns = [[], [[-4, 10.4], [3.4, 11.6]], [[-7, 10.6], [-6, 11.4], [6.4, 11]], [[-6.4, 10.6], [-3, 10], [-2.1, 10.7], [2.4, 10.3], [4.6, 11.8], [7.6, 10.4]]][n]; for (const [x, z] of pawns) person(bag, x, z);
  }
  tree(bag, w / 2 + 5, d / 2 + 4.4, 0.95, r); if (n !== 2) tree(bag, -w / 2 - 4.6, d / 2 + 4, 1.05, r);
}
// the street of screens: eight buildings, each carrying one 16:10 screen, and an orange one at the end for the visitor
export const STREET = { step: 21, n: 9, sw: 16.8, sh: 10.5, y: 5.6 };
function street(bag, r) {
  const { step, n, sw, sh, y } = STREET;
  for (let i = 0; i < n; i++) {
    const x = i * step, mine = i === n - 1; const W = bag.k(mine ? 'orange' : 'white'), G = bag.k(mine ? 'shop' : 'glass'); const bw = sw + 1.6 - (i % 3 === 1 ? 0 : 0), d = 11 + (i % 3) * 1.5, top = y + sh + 1.0 + (i % 2) * 0.9;
    // ground floor: piers and glass; above it the wall that carries the screen
    const nb = 3 + (i % 2), b = (bw - 0.7) / nb; G.box(-bw / 2 + x + 0.4, 0, -d, bw / 2 + x - 0.4, y - 1.2, -0.5); for (let k = 0; k <= nb; k++) W.box(x - bw / 2 + k * b, 0, -0.55, x - bw / 2 + k * b + 0.7, y - 1.2, 0); W.box(x - bw / 2, 0, -0.55, x + bw / 2, 0.45, -0.15);
    W.box(x - bw / 2, y - 1.2, -d, x + bw / 2, top, 0); W.box(x - bw / 2, 0, -d, x - bw / 2 + 0.4, y - 1.2, 0); W.box(x + bw / 2 - 0.4, 0, -d, x + bw / 2, y - 1.2, 0);
    if (i % 3 !== 2) W.box(x - bw / 2 + 0.3, y - 1.35, 0, x + bw / 2 - 0.3, y - 1.2, 1.5, false);
    // the frame round the screen
    const f = 0.32, z = 0.42; for (const [x0, y0, x1, y1] of [[-sw / 2 - f, y - f, sw / 2 + f, y], [-sw / 2 - f, y + sh, sw / 2 + f, y + sh + f], [-sw / 2 - f, y, -sw / 2, y + sh], [sw / 2, y, sw / 2 + f, y + sh]]) W.box(x + x0, y0, 0, x + x1, y1, z, false);
    W.box(x - bw / 2 + 0.3, top, -d + 0.3, x + bw / 2 - 0.3, top + 0.05, -0.3); // roof
    W.box(x - bw / 2, top, -0.3, x + bw / 2, top + 0.7, 0); W.box(x - bw / 2, top, -d, x + bw / 2, top + 0.7, -d + 0.3); W.box(x - bw / 2, top, -d, x - bw / 2 + 0.3, top + 0.7, 0); W.box(x + bw / 2 - 0.3, top, -d, x + bw / 2, top + 0.7, 0);
    const hx = x + (r() - 0.5) * 8; W.box(hx - 1.8, top, -d + 2, hx + 1.8, top + 2.4, -d + 5.5); for (let k = 0; k < 3; k++) W.box(hx + 3 + k * 1.5, top, -4, hx + 4.05 + k * 1.5, top + 0.9, -3.1);
    for (let k = 0; k < 2 + Math.floor(r() * 3) + (mine ? 5 : 0); k++) person(bag, x + (r() - 0.5) * (mine ? 13 : 18), mine ? 1.8 + r() * 4 : 2.2 + r() * 3.4);
    if (i % 2 === 0 && !mine) tree(bag, x + step / 2, 3.6, 0.95, r);
  }
  bag.k('kerb').box(-40, 0, 7.4, n * step + 40, 0.02, 7.7);
  for (const cx of [14, 62, 97, 150, 188]) car(bag, cx, 10.4, 0);
}
