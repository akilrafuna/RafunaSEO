// A small path tracer for the maketa. Everything is diffuse card; windows are glass that mirrors the sky and the city,
// with a small room worked out behind each of them (walls, curtains, a lamp). The sun is a soft disc, the sky an even
// dome, and at night four area lights work on the orange building. Each sample is composited
// (fog, page colour) before it is averaged, so every edge blends into the page background exactly.
import * as THREE from 'three';
import { MeshBVH, MeshBVHUniformStruct, BVHShaderGLSL, FloatVertexAttributeTexture, SAH } from 'three-mesh-bvh';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import * as S from './scene.js';

// index: material. albedo rgb, kind (0 card, 1 polished, 2 window, 3 clear glass)
const M = {
  ground: [0.8, 0.8, 0.8, 0], pin: [0.86, 0.86, 0.85, 0], white: [0.865, 0.862, 0.852, 0], tree: [0.85, 0.862, 0.85, 0], kerb: [0.862, 0.862, 0.855, 0], glass: [0.4, 0.5, 0.535, 1], core: [0.42, 0.5, 0.53, 0],
  orange: [0.84, 0.158, 0.0155, 0], bronze: [0.17, 0.05, 0.022, 0], mcore: [0.1, 0.035, 0.016, 0], sign: [0.87, 0.17, 0.016, 0], rail: [0.34, 0.1, 0.05, 3], shop: [0.34, 0.1, 0.05, 2],
  win: [0.4, 0.5, 0.535, 2], front: [0.4, 0.5, 0.535, 2], ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => ['lit' + i, [0.4, 0.5, 0.535, 2]])), ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => ['mine' + i, [0.34, 0.1, 0.05, 2]])),
};
const KEYS = Object.keys(M), N = KEYS.length;

function merge(bag) {
  let nv = 0, ni = 0; for (const g of Object.values(bag.g)) { nv += g.p.length / 3; ni += g.ix.length; }
  const p = new Float32Array(nv * 3), n = new Float32Array(nv * 4), w = new Float32Array(nv * 4), ix = new Uint32Array(ni); let v = 0, k = 0;
  for (const [key, g] of Object.entries(bag.g)) { const id = KEYS.indexOf(key); if (id < 0) throw new Error('material ' + key); p.set(g.p, v * 3); const c = g.p.length / 3; for (let i = 0; i < c; i++) { n[(v + i) * 4] = g.n[i * 3]; n[(v + i) * 4 + 1] = g.n[i * 3 + 1]; n[(v + i) * 4 + 2] = g.n[i * 3 + 2]; n[(v + i) * 4 + 3] = id + (g.s[i] || 0); } if (g.w.length !== c * 4) throw new Error('window data ' + key); w.set(g.w, v * 4); for (let i = 0; i < g.ix.length; i++) ix[k + i] = g.ix[i] + v; v += c; k += g.ix.length; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(n, 4)); geo.setAttribute('win', new THREE.BufferAttribute(w, 4)); geo.setIndex(new THREE.BufferAttribute(ix, 1));
  const bvh = new MeshBVH(geo, { strategy: SAH, maxLeafTris: 4, maxLeafSize: 4 }); const u = new MeshBVHUniformStruct(); u.updateFrom(bvh); const t = new FloatVertexAttributeTexture(); t.updateFrom(geo.attributes.normal); const wt = new FloatVertexAttributeTexture(); wt.updateFrom(geo.attributes.win); return { u, t, w: wt, tris: ni / 3 };
}

const vs = 'out vec2 vu; void main(){ vu = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const fs = /* glsl */ `
precision highp float; precision highp int; precision highp isampler2D; precision highp usampler2D; precision highp sampler2D;
${BVHShaderGLSL.common_functions}
${BVHShaderGLSL.bvh_struct_definitions}
${BVHShaderGLSL.bvh_ray_functions}
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; layout(location=2) out vec4 o2; in vec2 vu;
uniform BVH bA, bB; uniform sampler2D nA, nB, wA, wB; uniform mat4 cw, pi; uniform vec2 res; uniform float idx; uniform vec4 mat[${N}]; uniform vec3 emi[${N}];
uniform vec3 sunD, sunE, skyL, paper, sky, zen; uniform float sunR, lens, focus, f0, f1, fmax; uniform int bounces; uniform vec2 flat2; uniform float cut, ghost, clear;
struct AL { vec3 p, u, v, n, L; }; uniform AL al[4]; uniform float nl;
#define PI 3.14159265
#define RAIL ${KEYS.indexOf('rail')}
#define SHOP ${KEYS.indexOf('shop')}
#define FRONT ${KEYS.indexOf('front')}
uint sd; float dimI;
uint hash(uint x){ x ^= x >> 16; x *= 0x7feb352du; x ^= x >> 15; x *= 0x846ca68bu; x ^= x >> 16; return x; }
// Kronecker sequence per dimension with a per-pixel shift: far less noise than white noise at the same count
float rnd(){ dimI += 1.; float s = float(hash(sd + uint(dimI)*7919u)) / 4294967296.; float a = fract(sqrt(dimI*2.+1.41421356)*1.61803398875 + dimI*.7548776662); return fract(s + mod(idx * (a*.5+.25), 1.)); }
bool near(vec3 o, vec3 d, float tmax, out float t, out vec3 n, out int m, out vec4 w, out float sdw) {
  t = tmax; w = vec4(0.); sdw = 0.; bool hit = false; if (d.y < -1e-5) { float g = -o.y/d.y; if (g > 1e-3 && g < t) { t = g; n = vec3(0,1,0); m = 0; hit = true; } }
  uvec4 fi; vec3 fn, bc; float sde, dist;
  if (bvhIntersectFirstHit(bA, o, d, fi, fn, bc, sde, dist) && dist < t) { t = dist; vec4 a = textureSampleBarycoord(nA, bc, fi.xyz); n = normalize(a.xyz); m = int(a.w + .002); sdw = fract(a.w + .002); w = textureSampleBarycoord(wA, bc, fi.xyz); hit = true; }
  if (bvhIntersectFirstHit(bB, o, d, fi, fn, bc, sde, dist) && dist < t && o.y + d.y*dist > 0.) { t = dist; vec4 a = textureSampleBarycoord(nB, bc, fi.xyz); n = normalize(a.xyz); m = int(a.w + .002); sdw = fract(a.w + .002); w = textureSampleBarycoord(wB, bc, fi.xyz); hit = true; }
  return hit; }
bool occ(vec3 o, vec3 d, float tmax) { uvec4 fi; vec3 fn, bc; float s, t; if (bvhIntersectFirstHit(bA, o, d, fi, fn, bc, s, t) && t < tmax) return true;
  for (int i = 0; i < 4; i++) { if (!bvhIntersectFirstHit(bB, o, d, fi, fn, bc, s, t) || t >= tmax) return false; if (int(textureSampleBarycoord(nB, bc, fi.xyz).w + .002) != RAIL) return true; o += d*(t + 2e-3); tmax -= t; } return true; }
float h1(float s, float k){ return fract(sin(s*127.1 + k*311.7)*43758.5453); }
vec3 mirror(vec3 d){ return mix(sky, zen, smoothstep(0., .36, d.y))*.8/paper; } // the page's own sky, as glass shows it
// behind a window: a room with walls, a door, curtains or a blind, daylight falling in, a lamp at night
vec3 inside(vec3 p, vec3 d, vec3 n, vec4 w, float s, int m, out vec3 glow, out float far, out vec3 wn) {
  bool own = mat[m].r > mat[m].b*2.5, big = m == SHOP || m == FRONT; vec3 r = vec3(n.z, 0., -n.x), l = vec3(dot(d,r), d.y, max(-dot(d,n), 1e-3)); vec2 P = w.xy*w.zw;
  float D = big ? 6.5 : 3.2 + 2.4*h1(s,1.); vec2 lo = vec2(big ? -3. : -.5, w.w > 2.2 ? -.03 : -.85), hi = vec2(w.z + (big ? 3. : .5), w.w + (big ? .1 : .2));
  l.x = l.x > 0. ? max(l.x, 1e-4) : min(l.x, -1e-4); l.y = l.y > 0. ? max(l.y, 1e-4) : min(l.y, -1e-4); vec3 iv = 1./l; float tx = ((l.x > 0. ? hi.x : lo.x) - P.x)*iv.x, ty = ((l.y > 0. ? hi.y : lo.y) - P.y)*iv.y, tz = D*iv.z, k = min(tz, min(tx, ty));
  vec3 q = vec3(P, 0.) + l*k, wall = own ? vec3(.88,.76,.62) : vec3(.86,.87,.86), A = wall, ln = vec3(0.,0.,-1.);
  if (k == tx) ln = vec3(-sign(l.x), 0., 0.); else if (k == ty) { ln = vec3(0., -sign(l.y), 0.); A = l.y > 0. ? wall*1.06 : wall*(own ? vec3(.62,.46,.34) : vec3(.74)); }
  else { float x = q.x - mix(lo.x + .7, hi.x - .7, h1(s,2.)); if (abs(x) < .46 && q.y < lo.y + 2.1) A *= .5; else if (h1(s,3.) > .5 && abs(x + 1.25) < .42 && abs(q.y - lo.y - 1.65) < .32) A *= vec3(.55,.62,.66); }
  vec3 sl = vec3(dot(sunD,r), sunD.y, -dot(sunD,n)); float zc = .14, cv = 0.; vec3 c = vec3(P, 0.) + l*zc*iv.z; float kind = h1(s,4.), x = c.x/w.z, y = c.y/w.w;
  if (!big) { if (kind < .34) cv = x < .1 + .2*h1(s,5.) || x > .9 - .2*h1(s,6.) ? 1. : 0.; else if (kind < .6) cv = y > 1. - (.16 + .62*h1(s,5.)) ? 2. : 0.; else if (kind < .7) cv = 1.; } if (x < 0. || x > 1. || y < 0. || y > 1.) cv = 0.;
  if (cv > 0.) { q = c; ln = vec3(0.,0.,-1.); A = (own ? vec3(.95,.83,.68) : vec3(.9))*(cv < 1.5 ? .84 + .16*sin(c.x*38. + s*50.) : .97); }
  float lit = 0.; if (sl.z < -.02 && sunE.x > 1e-3) { float cs = dot(ln, sl); vec2 e = q.xy + sl.xy*(q.z/-sl.z); if (cs > 0. && e.x > .06 && e.x < w.z - .06 && e.y > .06 && e.y < w.w - .06 && !occ(p + r*(e.x - P.x) + vec3(0.,e.y - P.y,0.) + n*.01, sunD, 1e5)) lit = cs; }
  vec3 day = A*(skyL*(cv > 0. ? .56 : own ? .09 + .66/(1. + .5*q.z*q.z) : .2 + .72/(1. + .4*q.z*q.z)) + sunE*lit*.72/PI)*(own ? vec3(.6,.8,.85) : vec3(.84,.9,.93));
  vec3 e = emi[m]*(1.25 + .8*h1(s,7.))*(own ? vec3(1.) : vec3(1.15)); vec3 lp = vec3(w.z*.5, hi.y - .55, D*.4); glow = vec3(0.);
  if (e.r > 1e-4) { if (cv > 0.) glow = e*A*(cv < 1.5 ? .74 : .62)*(.7 + .5*y); else { vec3 v = lp - q; float r2 = dot(v,v); glow = e*mix(A, vec3(1.,.84,.6), .4)*(.46 + 1.5*max(.18, dot(ln, v)/sqrt(r2))/(.7 + r2*.42)); if (big) glow = e*A*(.55 + .5*q.y/w.w); vec3 pl = vec3(P,0.) - lp; float hb = dot(pl,l), hc = dot(pl,pl) - .036; if (!big && hb*hb > hc && -hb < k) glow = e*2.4; } }
  far = cv > 0. ? zc*iv.z : k; wn = normalize(r*ln.x + vec3(0.,ln.y,0.) + n*(-ln.z)); return day; }
void basis(vec3 n, out vec3 a, out vec3 b){ float s = n.z >= 0. ? 1. : -1.; float k = -1./(s+n.z), c = n.x*n.y*k; a = vec3(1.+s*n.x*n.x*k, s*c, -s*n.x); b = vec3(c, s+n.y*n.y*k, -n.y); }
vec2 disc(float a, float b){ float r = sqrt(a); return r*vec2(cos(2.*PI*b), sin(2.*PI*b)); }
vec3 soft(vec3 x){ vec3 k = vec3(.88); return mix(x, k + (1.-k)*(1.-exp(-(x-k)/(1.-k))), step(k, x)); }
void main(){
  sd = hash(uint(gl_FragCoord.x) + hash(uint(gl_FragCoord.y)*8192u)); dimI = 0.;
  vec2 j = vec2(rnd(), rnd()); j = vec2(j.x < .5 ? sqrt(2.*j.x)-1. : 1.-sqrt(2.-2.*j.x), j.y < .5 ? sqrt(2.*j.y)-1. : 1.-sqrt(2.-2.*j.y)) * .85; // tent filter
  vec2 ndc = (gl_FragCoord.xy + j) / res * 2. - 1.; vec4 q = pi * vec4(ndc, 1., 1.); vec3 dc = normalize(q.xyz/q.w);
  vec2 l = disc(rnd(), rnd()) * lens; vec3 fp = dc * (focus / -dc.z); vec3 oc = vec3(l, 0.); dc = normalize(fp - oc);
  if (flat2.x > 0.) { oc = vec3(ndc * flat2, 0.); dc = vec3(0., 0., -1.); }
  vec3 o = (cw * vec4(oc, 1.)).xyz, d = normalize(mat3(cw) * dc);
  vec3 T = vec3(1.), L = vec3(0.), em = vec3(0.); float z0 = 1e5; bool mine = false, first = true, spec = true; vec3 n0 = vec3(0.); bool miss = false; float cov = 1.; vec3 back = mix(sky, zen, smoothstep(.0, .36, d.y));
  for (int b = 0; b < bounces; b++) {
    float t, sdw = 0.; vec3 n; int m; vec4 w = vec4(0.); bool hit; if (b == 0 && ghost > .5) { t = -o.y/d.y; n = vec3(0,1,0); m = 0; hit = d.y < 0.; } else hit = near(o, d, 1e5, t, n, m, w, sdw);
    if (first && cut > .5 && (!hit || m == 0)) { cov = 0.; miss = true; break; } if (!hit) { if (first) miss = true; else L += T*(spec ? mirror(d) : skyL); break; }
    if (dot(n, d) > 0.) n = -n; vec4 a = mat[m]; vec3 p = o + d*t + n*2e-3; float cd = max(dot(-d, n), 0.);
    if (a.w > 2.5) { rnd(); float F = .07 + .93*pow(max(0., 1.-cd), 5.); if (rnd() < min(F, .42) && spec) { if (first) { z0 = t; n0 = n; mine = true; first = false; } d = reflect(d, n); o = p; } else { T *= vec3(.88,.9,.89); o += d*(t + 2e-3); } continue; } // a glass balustrade
    if (first) { z0 = t; n0 = n; em = emi[m]; mine = a.r > a.b*2.5; }
    if (a.w > 1.5 && w.z > 0.) { // a window
      bool own = a.r > a.b*2.5; vec2 P = w.xy*w.zw; float km = floor(w.z/1.15 + .5), mx = abs(fract(w.x*km + .5) - .5)*w.z/km; bool bar = !own && (min(P.y, w.w - P.y) < .07 || min(P.x, w.z - P.x) < .07 || (km > 1.5 && w.x*km > .5 && w.x*km < km - .5 && mx < .035));
      if (bar) { a = vec4(.84,.84,.835,0.); if (first) em = vec3(0.); }
      else if (!spec) { L += T*(skyL*.32 + (own ? min(emi[m]*.62, vec3(.6))*.8/paper : vec3(0.))); break; }
      else { float F = .15 + .85*pow(max(0., 1.-cd), 5.); if (rnd() < F) { if (first) { em = vec3(0.); first = false; } d = reflect(d, n); o = p; continue; }
        vec3 gl, wn; float far; L += T*inside(p, d, n, w, sdw, m, gl, far, wn); if (first) { em = gl; z0 = t + far; n0 = wn; } else em += T*gl*.7; break; }
    }
    first = false;
    if (a.w > .5 && a.w < 1.5) { float F = .05 + .95*pow(max(0., 1.-cd), 5.); if (rnd() < F) { d = reflect(d, n); o = p; continue; } } else rnd();
    spec = false; vec3 A = a.rgb; vec3 tx, ty;
    if (sunE.x + sunE.y > 1e-4) { basis(sunD, tx, ty); vec2 k = disc(rnd(), rnd())*sunR; vec3 sdv = normalize(sunD + tx*k.x + ty*k.y); float c = dot(n, sdv); if (c > 0. && !occ(p, sdv, 1e5)) L += T*A*sunE*c/PI; } else { rnd(); rnd(); }
    if (nl > .5) for (int i = 0; i < 4; i++) { vec3 q2 = al[i].p + al[i].u*(rnd()-.5) + al[i].v*(rnd()-.5); vec3 w2 = q2 - p; float r2 = dot(w2,w2), r = sqrt(r2); w2 /= r; float c = dot(n,w2), cl = -dot(al[i].n, w2); if (c > 0. && cl > 0. && !occ(p, w2, r-1e-2)) L += T*A*al[i].L*min(c*cl*length(cross(al[i].u, al[i].v))/r2, 6.)/PI; }
    T *= A; vec2 k = disc(rnd(), rnd()); basis(n, tx, ty); d = normalize(tx*k.x + ty*k.y + n*sqrt(max(0., 1.-dot(k,k)))); o = p;
  }
  float f = miss ? 1. : smoothstep(f0, f1, z0); f = (1.-pow(1.-f, 1.5))*fmax*(mine ? clear : 1.); if (miss) f = 1.;
  vec3 col = mix(paper*min(L, vec3(4.))/.8 + em, miss ? back : sky, f);
  if (!(col.r + col.g + col.b < 1e4)) col = vec3(0.); // never let one bad sample through
  o0 = vec4(col*cov, cov); o1 = vec4(n0, min(z0, 2000.)); float lu = dot(col, vec3(.3,.5,.2)); o2 = vec4(em*(1.-f)*cov, min(lu*lu, 64.)*cov);
}`;

let lastCam, R, W, H, variant, acc, tq, u, post, towerBag, cityBag, kind, base;
const dyn = (t, rise, s) => { if (kind === 'film') return S.moving(t, rise, variant, towerBag, s); if (kind === 'plans') return S.plans(s ?? 0, base); if (kind === 'crowd') return S.crowd(s ?? 1, 130, variant === 'tall'); if (kind === 'kit') return S.kit(s ?? {}); const b = new S.Bag(); b.k('kerb').box(950, -2, 900, 951, -1, 901); return b; };
window.init = async (o) => {
  ({ variant, W, H } = o);
  const canvas = document.createElement('canvas'); document.body.append(canvas); R = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); R.setPixelRatio(1); R.setSize(W, H); R.toneMapping = THREE.NoToneMapping; R.outputColorSpace = THREE.LinearSRGBColorSpace; R.autoClear = false;
  kind = o.scene ?? 'film'; const me = S.me(); base = me; towerBag = me.tower; const pod = me.pod;
  if (kind === 'film') cityBag = S.city(variant, o.city); else if (kind === 'shops') cityBag = S.shops(); else { cityBag = new S.Bag(); cityBag.k('kerb').box(900, -2, 900, 901, -1, 901); }
  const bag = cityBag; if (o.pin) S.pin(bag, 'pin', ...o.pin);
  if (kind === 'film') // the fixed podium joins the city
  for (const [k, g] of Object.entries(pod.g)) { const G = bag.k(k); const i0 = G.p.length / 3; for (let i = 0; i < g.p.length; i += 3) { G.p.push(g.p[i] + S.ME.x, g.p[i + 1], g.p[i + 2] + S.ME.z); G.n.push(g.n[i], g.n[i + 1], g.n[i + 2]); } for (const n of g.w) G.w.push(n); for (const n of g.s) G.s.push(n); for (const i of g.ix) G.ix.push(i + i0); }
  const A = merge(bag), B = merge(dyn(0, 0));
  const tex = () => new THREE.WebGLRenderTarget(W, H, { count: 3, type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false }); acc = tex();
  const V3 = () => new THREE.Vector3(); u = { bA: { value: A.u }, bB: { value: B.u }, nA: { value: A.t }, nB: { value: B.t }, wA: { value: A.w }, wB: { value: B.w }, cw: { value: new THREE.Matrix4() }, pi: { value: new THREE.Matrix4() }, res: { value: new THREE.Vector2(W, H) }, idx: { value: 0 }, mat: { value: KEYS.map((k) => new THREE.Vector4(...M[k])) }, emi: { value: KEYS.map(V3) }, sunD: { value: V3() }, sunE: { value: V3() }, skyL: { value: V3() }, paper: { value: new THREE.Vector3(...S.PAPER) }, sky: { value: V3() }, zen: { value: V3() }, sunR: { value: 0.0065 }, lens: { value: 0 }, focus: { value: 100 }, f0: { value: 150 }, f1: { value: 400 }, fmax: { value: 1 }, bounces: { value: o.bounces ?? 6 }, flat2: { value: new THREE.Vector2() }, cut: { value: 0 }, ghost: { value: 0 }, clear: { value: 1 }, nl: { value: 0 }, al: { value: [0, 1, 2, 3].map(() => ({ p: V3(), u: V3(), v: V3(), n: V3(), L: V3() })) } };
  tq = new FullScreenQuad(new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vs, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor }));
  const q = (f, un) => new FullScreenQuad(new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vs, fragmentShader: 'precision highp float; in vec2 vu; out vec4 oc;' + f, uniforms: Object.fromEntries(Object.entries(un).map(([k, v]) => [k, { value: v }])), depthTest: false, depthWrite: false }));
  const rt = (w, h, lin) => new THREE.WebGLRenderTarget(w, h, { type: THREE.FloatType, minFilter: lin ? THREE.LinearFilter : THREE.NearestFilter, magFilter: lin ? THREE.LinearFilter : THREE.NearestFilter, depthBuffer: false });
  const px = new THREE.Vector2(1 / W, 1 / H);
  post = {
    a: rt(W, H), b: rt(W, H), g: rt(W, H), v: rt(W, H), e0: rt(W >> 1, H >> 1, true), e1: rt(W >> 1, H >> 1, true),
    norm: q('uniform sampler2D t; uniform float n; void main(){ oc = texture(t, vu)/n; }', { t: null, n: 1 }),
    // how uncertain each pixel still is (standard error of its mean, smoothed a little): the filter below leans on it
    vari: q('uniform sampler2D t, m; uniform vec2 px; uniform float n; void main(){ float s = 0., w = 0.; for (int y=-2;y<=2;y++) for (int x=-2;x<=2;x++) { vec2 o = vu + vec2(x,y)*px; float h = (3.-abs(float(x)))*(3.-abs(float(y))), l = dot(texture(t,o).rgb, vec3(.3,.5,.2))/n; s += h*max(0., texture(m,o).a/n - l*l); w += h; } oc = vec4(sqrt(s/w/n)); }', { t: null, m: null, px, n: 1 }),
    den: q(`uniform sampler2D t, g, vr; uniform vec2 px; uniform float st, sc, vk; float L(vec3 c){ return dot(c, vec3(.3,.5,.2)); }
      void main(){ vec4 c = texture(t,vu), gc = texture(g,vu); float lc = L(c.rgb); vec3 s = c.rgb; float w = 1.; float nl = length(gc.xyz); if (gc.w > 1990. || nl < .2 || c.a < .999) { oc = c; return; } float tol = sc*(lc+.02) + vk*texture(vr,vu).r;
        for (int y=-2;y<=2;y++) for (int x=-2;x<=2;x++) { if (x==0&&y==0) continue; vec2 o = vu + vec2(x,y)*px*st; if (o.x<0.||o.y<0.||o.x>1.||o.y>1.) continue; vec4 k = texture(t,o), gk = texture(g,o); if (k.a < .999) continue;
          float h = (x==0?1.:abs(x)==1?.667:.167)*(y==0?1.:abs(y)==1?.667:.167); float dn = length(gc.xyz-gk.xyz); float wn = exp(-dn*dn*40.), wz = exp(-abs(gc.w-gk.w)/(.012*st + .0035*gc.w)), wc = exp(-abs(L(k.rgb)-lc)/tol);
          float ww = h*wn*wz*wc; s += k.rgb*ww; w += ww; } oc = vec4(s/w, c.a); }`, { t: null, g: null, vr: null, px, st: 1, sc: 0.1, vk: 0 }),
    blur: q('uniform sampler2D t; uniform vec2 d; void main(){ vec3 s = vec3(0.); float w = 0.; for (int i=-16;i<=16;i++){ float k = exp(-float(i*i)/90.); s += texture(t, vu + d*float(i)).rgb*k; w += k; } oc = vec4(s/w,1.); }', { t: null, d: new THREE.Vector2() }),
    out: q(`uniform sampler2D c, bl; uniform float glow; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); } vec3 S(vec3 x){ return mix(12.92*x, 1.055*pow(max(x,vec3(0.)), vec3(1./2.4))-.055, step(vec3(.0031308), x)); } vec3 soft(vec3 x){ vec3 k = vec3(.9); return mix(x, k + (1.-k)*(1.-exp(-(x-k)/(1.-k))), step(k, x)); }
      void main(){ vec4 c0 = texture(c, vu); float A = clamp(c0.a, 0., 1.); vec3 x = soft(c0.rgb/max(A, 1e-4)); vec3 b = texture(bl, vu).rgb*glow; x = 1.-(1.-x)*(1.-min(b,vec3(.95))); oc = vec4((S(min(x,1.)) + (h(gl_FragCoord.xy)-.5)/255.)*A, A); }`, { c: null, bl: null, glow: 0.3 }),
  };
  return { tris: A.tris + B.tris, gl: R.getContext().getParameter(R.getContext().getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL) };
};
const pass = (q, dst) => { R.setRenderTarget(dst); q.render(R); };
const set = (v, a) => v.set(a[0], a[1], a[2]);

window.frame = async ({ t, spp, type = 'image/png', q = 0.95, den = true, fog, lens, rest = 0, tiles = 1, cam: ck, light: lo, rise: ro, s: st, focus, ground, al, paper, move, flat, cut, ghost, back = 1, clear = 1 }) => {
  const { ss, lerp } = S; const L = { ...S.lightAt(t, variant), ...lo }, rise = ro ?? S.riseAt(t), cam = flat ? S.flatCam(flat, W / H) : ck ? S.camera(ck, W / H) : S.cameraAt(t, variant, W / H); lastCam = cam; u.flat2.value.set(flat ? (flat[5] / 2) * (W / H) : 0, flat ? flat[5] / 2 : 0); u.cut.value = cut ? 1 : 0; u.clear.value = clear; u.ghost.value = ghost ? 1 : 0;
  u.mat.value[0].set(...(ground ?? M.ground)); set(u.paper.value, paper ?? S.PAPER); const gl = R.getContext();
  const old = [u.bB.value, u.nB.value, u.wB.value], B = merge(dyn(move ?? t, rise, st)); u.bB.value = B.u; u.nB.value = B.t; u.wB.value = B.w; old.forEach((x) => x.dispose());
  u.cw.value.copy(cam.matrixWorld); u.pi.value.copy(cam.projectionMatrixInverse);
  const az = (L.az * Math.PI) / 180, el = (L.el * Math.PI) / 180; u.sunD.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
  const warm = [lerp(1, 1.2, L.gold), lerp(1, 0.86, L.gold), lerp(1, 0.66, L.gold)], nEl = Math.max(Math.sin(el), 0.2); set(u.sunE.value, L.shade.map((s, i) => (Math.PI * (1 - s) * warm[i] * L.sun) / nEl));
  const nightL = S.INK.map((v, i) => (v * 2.0) / S.PAPER[i]); set(u.skyL.value, L.shade.map((s, i) => Math.exp(lerp(Math.log(s), Math.log(nightL[i]), L.night)))); set(u.sky.value, L.sky); set(u.zen.value, L.zen);
  u.f0.value = 150; u.f1.value = 400; u.fmax.value = 1; if (flat) u.fmax.value = 0;
  if (fog) { u.f0.value = fog[0]; u.f1.value = fog[1]; u.fmax.value = fog[2] ?? 1; }
  const top = S.meTop(rise), { x, z, d, pod } = S.ME, zf = z + d / 2, on = ss(0.76, 0.9, t); u.nl.value = on > 0.001 ? 1 : 0;
  const light = (i, p, to, w, h, rgb, k) => { const a = u.al.value[i]; const n = new THREE.Vector3(...to).sub(new THREE.Vector3(...p)).normalize(); const r = new THREE.Vector3(0, 1, 0).cross(n).normalize(); if (r.lengthSq() < 0.1) r.set(1, 0, 0); const up = n.clone().cross(r); a.p.set(...p); a.u.copy(r).multiplyScalar(w); a.v.copy(up).multiplyScalar(h); a.n.copy(n); a.L.set(rgb[0] * k * on, rgb[1] * k * on, rgb[2] * k * on); };
  light(0, [x, top + 3.8, zf + 0.3], [x, top + 2, zf + 30], 19, 4.4, [1, 0.42, 0.16], 0.55); // the sign's own light on the roofs and the square
  light(1, [x, top + 1.1, zf + 2.6], [x, top - 14, zf - 1.2], 18, 0.8, [1, 0.8, 0.62], 20); // floodlight up the facade
  light(2, [x - 19, 24, z + 7], [x - 6, 46, z - 1], 7, 3, [1, 0.84, 0.68], 9); // and up its side, above the neighbour
  light(3, [x, 3.3, zf + 0.6], [x, 0, zf + 7], 18, 2.2, [1, 0.7, 0.42], 1.3); // shop window on the pavement
  KEYS.forEach((k, i) => { let v = 0; if (k.startsWith('lit')) { const j = +k[3]; v = ss(0.7 + j * 0.012, 0.75 + j * 0.012, t) * (1 - ss(0.845 + j * 0.022, 0.86 + j * 0.022, t)) * 0.55; } else if (k.startsWith('mine')) { const j = +k[4]; v = ss(0.73 + j * 0.02, 0.77 + j * 0.02, t) * [1.0, 0.8, 0.62, 0.4, 0.1][j]; } else if (k === 'shop') v = on * 0.95; if (k === 'sign') { v = ss(0.77, 0.86, t); u.emi.value[i].set(0.8 * v, 0.145 * v, 0.014 * v); } else if (k === 'pin') { v = ss(0.78, 0.9, t) * 0.62; u.emi.value[i].set(0.93 * v, 0.95 * v, 0.94 * v); } else if (k === 'orange') { v = ss(0.78, 0.9, t) * 0.17; u.emi.value[i].set(0.87 * v, 0.16 * v, 0.016 * v); } else u.emi.value[i].set(1.0 * v, (0.35 + 0.21 * Math.min(1, v)) * v, (0.055 + 0.155 * Math.min(1, v)) * v); });
  const tgt = new THREE.Vector3(x, Math.min(top, 40) * 0.7, zf); if (al) al.forEach((a, i) => light(i, ...a)); u.focus.value = (focus ? new THREE.Vector3(...focus) : tgt).applyMatrix4(cam.matrixWorldInverse).z * -1; u.lens.value = lens ?? 0;
  const t0 = performance.now(); R.setRenderTarget(acc); R.setClearColor(0, 0); R.clear();
  const px = new Uint8Array(4); const sync = () => { const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); return new Promise((r) => { const c = () => { const s = gl.clientWaitSync(f, 0, 0); if (s === gl.TIMEOUT_EXPIRED) setTimeout(c, 1); else { gl.deleteSync(f); r(); } }; c(); }); };
  acc.scissorTest = true; const th = Math.ceil(H / tiles);
  for (let i = 0; i < spp; i++) { u.idx.value = i + 1; for (let k = 0; k < tiles; k++) { acc.scissor.set(0, k * th, W, th); R.setRenderTarget(acc); tq.render(R); const a0 = performance.now(); await sync(); const dt = performance.now() - a0; const nap = Math.max(rest, dt * back); if (nap > 0.5) await new Promise((r) => setTimeout(r, nap)); } }
  acc.scissorTest = false; acc.scissor.set(0, 0, W, H);
  const nm = post.norm.material.uniforms; nm.n.value = spp; nm.t.value = acc.textures[0]; pass(post.norm, post.a); nm.t.value = acc.textures[1]; pass(post.norm, post.g);
  const vu = post.vari.material.uniforms; vu.t.value = acc.textures[0]; vu.m.value = acc.textures[2]; vu.n.value = spp; pass(post.vari, post.v);
  let a = post.a, b = post.b; const du = post.den.material.uniforms; du.vr.value = post.v.texture; du.g.value = post.g.texture; const k = den === true ? 1 : den; if (k) for (const [st, sc, vk] of [[1, 0.16, 2.4], [2, 0.08, 1.3], [4, 0.045, 0.6], [8, 0.025, 0.28]]) { du.vk.value = vk; du.t.value = a.texture; du.st.value = st; du.sc.value = sc * k; pass(post.den, b); [a, b] = [b, a]; }
  nm.t.value = acc.textures[2]; pass(post.norm, post.e0); const bu = post.blur.material.uniforms; bu.t.value = post.e0.texture; bu.d.value.set(1.3 / (W >> 1), 0); pass(post.blur, post.e1); bu.t.value = post.e1.texture; bu.d.value.set(0, 1.3 / (H >> 1)); pass(post.blur, post.e0);
  const ou = post.out.material.uniforms; ou.c.value = a.texture; ou.bl.value = post.e0.texture; R.setRenderTarget(null); post.out.render(R);
  const ms = performance.now() - t0; const blob = await new Promise((r) => R.domElement.toBlob(r, type, q)); const buf = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let i = 0; i < buf.length; i += 32768) s += String.fromCharCode.apply(null, buf.subarray(i, i + 32768));
  return { b64: btoa(s), ms: Math.round(ms), ...(flat ? { flat: true } : ck ? { quad: (kind === 'shops' ? S.shopQuad() : kind === 'plans' ? S.planSign(st ?? 0) : S.signQuad(rise)).map(P), roof: S.roofQuad(rise).map(P) } : window.quads(t)) };
};
const P = (v) => { const p = v.clone().project(lastCam); return [+(p.x * 0.5 + 0.5).toFixed(5), +(0.5 - p.y * 0.5).toFixed(5)]; };
window.quads = (t) => {
  const cam = S.cameraAt(t, variant, W / H), rise = S.riseAt(t), c0 = S.cameraAt(0, variant, W / H);
  const proj = (v) => { const p = v.clone().project(cam); return [+(p.x * 0.5 + 0.5).toFixed(5), +(0.5 - p.y * 0.5).toFixed(5)]; };
  const G = (a, b) => { const p = new THREE.Vector3(a * 2 - 1, 1 - b * 2, 0.5).unproject(c0).sub(c0.position).normalize(); return c0.position.clone().addScaledVector(p, -c0.position.y / p.y); };
  return { roof: S.roofQuad(rise).map(proj), sign: S.signQuad(rise).map(proj), ground: [G(0, 0), G(1, 0), G(1, 1), G(0, 1)].map((v) => [...proj(v), +(-v.clone().applyMatrix4(cam.matrixWorldInverse).z).toFixed(2)]) };
};
window.ready = true;
