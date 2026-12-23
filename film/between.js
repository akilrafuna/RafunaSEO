// Frames between two finished ones. The camera, the tower, the cars and the people are known at every moment, so each
// surface point of the wanted frame can be looked up where it stood in the finished frame before and the one after.
// The two finds are mixed by time; a point that was hidden in one of them comes from the other. (between.mjs drives this.)
import * as THREE from 'three';
import * as S from './scene.js';

let R, W, H, variant, tower, still, live, flat, sky, scene, big, low, own, copy, copyCam, keys = {};
const cam = (t) => S.cameraAt(t, variant, W / H);

// the moving part at time T, with the people who are there at time `now` (same list as `moving` in scene.js)
function moving(T, now) {
  const bag = new S.Bag(), { ME, lerp, sat } = S, lift = S.meTop(S.riseAt(T)) - ME.floors * ME.fh, t = T;
  for (const [k, g] of Object.entries(tower.g)) { const G = bag.k(k); G.p = g.p.slice(); for (let i = 0; i < G.p.length; i += 3) { G.p[i] += ME.x; G.p[i + 1] += lift; G.p[i + 2] += ME.z; } G.ix = g.ix; }
  S.car(bag, 41.9, lerp(-6, -120, t), 1.571); S.car(bag, 40.2, lerp(-96, -9, Math.min(1, t * 1.25)), 1.571); S.car(bag, lerp(-37, 60, t), -17.6, 0); S.car(bag, lerp(3, -120, t), -19.9, 0); S.car(bag, lerp(-96, 30, t), -17.6, 0); S.car(bag, -20.4, lerp(-3, -70, t), 1.571);
  const r = S.rng(99), N = variant === 'plain' ? 0 : variant === 'tall' ? 26 : 46;
  for (let i = 0; i < N; i++) {
    const a = r(), lane = r(); let x0, z0;
    if (a < 0.5) { x0 = 38 + r() * 18; z0 = 4 + r() * 42; } else if (a < 0.72) { x0 = variant === 'wide' ? 14 + r() * 40 : 30 + r() * 26; z0 = 46 + r() * 22; } else { x0 = -70 + r() * 78; z0 = 1.9 + r() * 1.4; }
    if (variant === 'tall') { const u = r(); x0 = a < 0.55 ? 36 + u * 34 : -8 - u * 62; z0 = 1.9 + r() * 1.5; }
    const dx = ME.x + (lane - 0.5) * 13, len = Math.hypot(dx - x0, 2 - z0), go = 0.02 + r() * 0.55, sp = len / 95, k = sat((t - go) / sp), late = sat((t - go - sp) / 0.03);
    if (sat((now - go - sp) / 0.03) >= 1) continue; S.person(bag, lerp(x0, dx, k), lerp(z0, 1.7, k) - late * 3);
  }
  return bag;
}
const SKIP = new Set(['rail']); // clear balcony glass: what is behind it decides
const flatten = (bag) => { let n = 0, m = 0; const l = Object.entries(bag.g).filter(([k]) => !SKIP.has(k)).map(([, g]) => g); for (const g of l) { n += g.p.length; m += g.ix.length; } const p = new Float32Array(n), ix = new Uint32Array(m); let v = 0, k = 0; for (const g of l) { p.set(g.p, v); for (const i of g.ix) ix[k++] = i + v / 3; v += g.p.length; } return { p, ix }; };

const VS = 'in vec3 pa, pb; uniform mat4 va, vb; centroid out vec4 a, b; void main(){ a = va*vec4(pa,1.); b = vb*vec4(pb,1.); gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }';
const VSKY = 'uniform mat4 va, vb, inv; out vec4 a, b; void main(){ vec4 p = inv*vec4(position.xy,1.,1.), q = inv*vec4(position.xy,-1.,1.); vec3 d = p.xyz/p.w - q.xyz/q.w; a = va*vec4(d,0.); b = vb*vec4(d,0.); gl_Position = vec4(position.xy,.9999999,1.); }';
const FS = (q, far) => /* glsl */ `precision highp float; precision highp sampler2D; ${q} in vec4 a, b; uniform sampler2D ca, cb, da, db, la, lb; uniform int part; uniform float k; uniform vec2 res; out vec4 o;
vec3 cr(sampler2D t, vec2 uv){ vec2 p = uv*res, c = floor(p-.5)+.5, f = p-c, w0 = f*(-.5+f*(1.-.5*f)), w1 = 1.+f*f*(-2.5+1.5*f), w2 = f*(.5+f*(2.-1.5*f)), w3 = f*f*(-.5+.5*f), w = w1+w2, u0 = (c-1.)/res, u1 = (c+w2/w)/res, u3 = (c+2.)/res; // sharp (Catmull-Rom)
  vec3 s = textureLod(t,vec2(u0.x,u0.y),0.).rgb*w0.x*w0.y + textureLod(t,vec2(u1.x,u0.y),0.).rgb*w.x*w0.y + textureLod(t,vec2(u3.x,u0.y),0.).rgb*w3.x*w0.y
    + textureLod(t,vec2(u0.x,u1.y),0.).rgb*w0.x*w.y + textureLod(t,u1,0.).rgb*w.x*w.y + textureLod(t,vec2(u3.x,u1.y),0.).rgb*w3.x*w.y
    + textureLod(t,vec2(u0.x,u3.y),0.).rgb*w0.x*w3.y + textureLod(t,vec2(u1.x,u3.y),0.).rgb*w.x*w3.y + textureLod(t,vec2(u3.x,u3.y),0.).rgb*w3.x*w3.y; return clamp(s,0.,1.); }
const float RING[9] = float[9](2.,3.,4.5,6.,8.,10.5,13.5,17.,21.), TRUST[9] = float[9](.002,.003,.005,.012,.04,.14,.38,.68,.92), HARD[9] = float[9](.02,.05,.2,.5,.8,1.,1.,1.,1.);
float step2(float q, float z){ return smoothstep(.08,.35,1.-q/z); } // 0: a house in the fog a little in front of another, 1: the tower in front of the city. Its dark edge must never win over a merely doubtful spot
// how far a finished frame can be believed at this point: hidden there, right beside something in front of it (what is out of
// focus glows a few pixels past its edge), or in the clear. It changes gradually, so that no line shows where one frame takes over
float seen(sampler2D d, vec4 c, vec2 uv, float slope){ if (c.w <= 0. || uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) return 1e-6; ivec2 p = ivec2(uv*res), hi = ivec2(res)-1; float z = ${far ? '450.' : 'min(c.w,450.)'}, tol = .1+.002*z, sl = min(slope,30.), front = 0., gone = 0., n = z; // beyond 450 m all is fog, so it counts as one distance
  for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++) { float q = min(450., texelFetch(d, clamp(p+ivec2(x,y), ivec2(0), hi), 0).r); float s = step(q, z-tol-1.5*sl); front += s; n = min(n, mix(z,q,s)); gone += step(z+tol+1.5*sl, q); }
  if (front > 8.5) return 1e-5; float w = mix(1., .05, gone/9.); if (front > .5) return .002*w*mix(1.,.02,step2(n,z));
  for (int j=0;j<9;j++) { float r = RING[j], hit = 0.; n = z; for (int i=0;i<12;i++) { float h = (float(i)+.5*float(j%2))*.5236, q = min(450., texelFetch(d, clamp(p+ivec2(round(vec2(cos(h),sin(h))*r)), ivec2(0), hi), 0).r); if (q < z-tol-sl*(r+.5)) { hit = 1.; n = min(n,q); } } if (hit > .5) return TRUST[j]*w*mix(1.,HARD[j],step2(n,z)); }
  return w; }
vec4 tone(sampler2D t, vec2 uv){ vec4 c = vec4(0.); float w = 1.; for (float l=1.; l<8.; l+=1.) { c += textureLod(t, uv, l)*w; w *= .3; } return c; } // the nearest surroundings that both frames see
void main(){ vec2 ua = a.xy/a.w*.5+.5, ub = b.xy/b.w*.5+.5; float sa = seen(da,a,ua,${far ? '0.' : 'fwidth(min(a.w,450.))'}), sb = seen(db,b,ub,${far ? '0.' : 'fwidth(min(b.w,450.))'}); vec3 A = cr(ca,clamp(ua,0.,1.)), B = cr(cb,clamp(ub,0.,1.));
  if (part > 0) { float v = smoothstep(.5,.95,min(sa,sb)); o = vec4((part==1?A:B)*v, v); return; }
  float f = k*sb/((1.-k)*sa+k*sb); vec2 uv = gl_FragCoord.xy/res; vec4 ta = tone(la,uv), tb = tone(lb,uv); // f: how much of the point comes from the later frame; k would be right
  if (ta.a > .004) { vec3 m = mix(ta.rgb,tb.rgb,k)+.004*ta.a; A *= pow(clamp(m/(ta.rgb+.004*ta.a),.4,2.5), vec3(clamp((k-f)/k,0.,1.))); B *= pow(clamp(m/(tb.rgb+.004*ta.a),.4,2.5), vec3(clamp((f-k)/(1.-k),0.,1.))); }
  o = vec4(clamp(mix(A,B,f),0.,1.), 1.); }`;

window.init = async (o) => {
  ({ variant, W, H } = o); const canvas = document.createElement('canvas'); document.body.append(canvas); R = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); R.setPixelRatio(1); R.setSize(W, H); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping; R.autoClear = false;
  const me = S.me(); tower = me.tower; const city = S.city(variant), pod = me.pod; for (const [k, g] of Object.entries(pod.g)) { const G = city.k(k), i0 = G.p.length / 3; for (let i = 0; i < g.p.length; i += 3) G.p.push(g.p[i] + S.ME.x, g.p[i + 1], g.p[i + 2] + S.ME.z); for (const i of g.ix) G.ix.push(i + i0); }
  const D = 1900; { const G = city.k('ground'), i0 = G.p.length / 3; G.p.push(-D, 0, -D, D, 0, -D, D, 0, D, -D, 0, D); G.ix.push(i0, i0 + 2, i0 + 1, i0, i0 + 3, i0 + 2); }
  const u = { va: { value: new THREE.Matrix4() }, vb: { value: new THREE.Matrix4() }, inv: { value: new THREE.Matrix4() }, ca: { value: null }, cb: { value: null }, da: { value: null }, db: { value: null }, la: { value: null }, lb: { value: null }, part: { value: 0 }, k: { value: 0.5 }, res: { value: new THREE.Vector2(W, H) } };
  const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: FS('centroid', false), uniforms: u, side: THREE.DoubleSide }), mlive = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: FS('centroid', false), uniforms: { ...u, ...(own = { la: { value: null }, lb: { value: null } }) }, side: THREE.DoubleSide }), msky = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VSKY, fragmentShader: FS('', true), uniforms: u, depthWrite: false });
  flat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: 'out float z; void main(){ vec4 p = viewMatrix*vec4(position,1.); z = -p.z; gl_Position = projectionMatrix*p; }', fragmentShader: 'precision highp float; in float z; out vec4 o; void main(){ o = vec4(z,0.,0.,1.); }', side: THREE.DoubleSide });
  const mesh = (p, ix, one) => { const g = new THREE.BufferGeometry(), at = new THREE.BufferAttribute(p, 3); g.setAttribute('position', at); g.setAttribute('pa', one ? at : new THREE.BufferAttribute(p.slice(), 3)); g.setAttribute('pb', one ? at : new THREE.BufferAttribute(p.slice(), 3)); g.setIndex(new THREE.BufferAttribute(ix, 1)); const m = new THREE.Mesh(g, one ? mat : mlive); m.frustumCulled = false; return m; };
  mesh.make = mesh; const c = flatten(city); still = mesh(c.p, c.ix, true); window.mesh = mesh; window.mat = mat; window.u = u;
  sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), msky); sky.frustumCulled = false; sky.renderOrder = -1; scene = new THREE.Scene(); scene.add(sky, still);
  big = new THREE.WebGLRenderTarget(W, H, { samples: 8, type: THREE.UnsignedByteType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  low = [1, 2, 1, 2].map(() => new THREE.WebGLRenderTarget(W >> 2, H >> 2, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter }));
  copy = new THREE.Scene(); copy.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: 'void main(){ gl_Position = vec4(position.xy,0.,1.); }', fragmentShader: 'precision highp float; uniform sampler2D t; out vec4 o; void main(){ o = vec4(texelFetch(t, ivec2(gl_FragCoord.xy), 0).rgb, 1.); }', uniforms: { t: { value: big.texture } } }))); copyCam = new THREE.Camera();
  return { tris: c.ix.length / 3, samples: R.getContext().getParameter(R.getContext().MAX_SAMPLES) };
};
const near = (c) => { c.near = 4; c.far = 6000; c.updateProjectionMatrix(); return c; }; // same picture, better depth
const swap = (m) => { if (live) { scene.remove(live); live.geometry.dispose(); } live = m; scene.add(live); };

// a finished frame: its picture, and how far away everything in it is
async function key(id, t, url) {
  if (keys[id]) return keys[id]; const bmp = await createImageBitmap(await (await fetch(url)).blob(), { imageOrientation: 'flipY', colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
  const tex = new THREE.Texture(bmp); tex.flipY = false; tex.generateMipmaps = false; tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.colorSpace = THREE.NoColorSpace; tex.needsUpdate = true;
  const d = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, format: THREE.RedFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); const b = flatten(moving(t, t)); swap(window.mesh(b.p, b.ix)); const c = near(cam(t));
  scene.overrideMaterial = flat; sky.visible = false; R.setRenderTarget(d); R.setClearColor(new THREE.Color(1e5, 0, 0), 1); R.getContext().clearBufferfv(R.getContext().COLOR, 0, [1e5, 0, 0, 1]); R.clear(false, true, false); R.render(scene, c); scene.overrideMaterial = null; sky.visible = true; R.setRenderTarget(null);
  return (keys[id] = { t, tex, d, vp: new THREE.Matrix4().multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse) });
}
window.between = async ({ t, a, b, k }) => {
  for (const id of Object.keys(keys)) if (id !== a.id && id !== b.id) { keys[id].tex.image.close?.(); keys[id].tex.dispose(); keys[id].d.dispose(); delete keys[id]; }
  const t0 = performance.now(), A = await key(a.id, a.t, a.url), B = await key(b.id, b.t, b.url), n = flatten(moving(t, t)), m = window.mesh(n.p, n.ix); m.geometry.attributes.pa.array.set(flatten(moving(A.t, t)).p); m.geometry.attributes.pb.array.set(flatten(moving(B.t, t)).p); swap(m);
  const c = near(cam(t)), u = window.u; u.va.value.copy(A.vp); u.vb.value.copy(B.vp); u.inv.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse).invert(); u.ca.value = A.tex; u.cb.value = B.tex; u.da.value = A.d.texture; u.db.value = B.d.texture; u.k.value = k ?? (t - A.t) / (B.t - A.t);
  R.setClearColor(0, 0); u.la.value = u.lb.value = own.la.value = own.lb.value = null; low.forEach((l, i) => { live.visible = i > 1; u.part.value = i % 2 + 1; R.setRenderTarget(l); R.clear(); R.render(scene, c); }); // the city's brightness is matched by the city alone: the tower's orange must not tint the houses behind it
  live.visible = true; u.part.value = 0; u.la.value = low[0].texture; u.lb.value = low[1].texture; own.la.value = low[2].texture; own.lb.value = low[3].texture;
  R.setRenderTarget(big); R.setClearColor(0, 1); R.clear(); R.render(scene, c); R.setRenderTarget(null); R.render(copy, copyCam);
  const blob = await new Promise((r) => R.domElement.toBlob(r, 'image/png')), buf = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let i = 0; i < buf.length; i += 32768) s += String.fromCharCode.apply(null, buf.subarray(i, i + 32768)); return { b64: btoa(s), ms: Math.round(performance.now() - t0) };
};
window.ready = true;
