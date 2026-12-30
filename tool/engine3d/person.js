// ناس مجسمة بهيكل عظمي: مجسم واحد لكل شخص، والوش مسحوب ومعبّر زي الرسم الأول
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const A = '#c98a5a', B = '#d99a6c', C = '#a9683f', F = '#eab58c', G = '#b87748';
export let Q = 1; export const setQ = q => { Q = q; for (const k in cache) delete cache[k]; }; const sg = (n, m = 6) => Math.max(m, Math.round(n * Q));
export const K = {
  waiter: { sk: A, hair: 'curly', hc: '#2e1510', stub: 1, fit: 'vest', vest: '#c1301f', top: '#fff3dc', pants: '#2b2f4a', bw: .27, h: 1.06 },
  boss: { sk: B, fem: 1, hij: '#f0752e', hij2: '#ffb35c', fit: 'gown', top: '#1f8a80', trim: '#f3bf4a', apron: '#fbeccb', bw: .33 },
  coal: { sk: C, hat: 'imma', hatc: '#f6ecd6', beard: '#f1ece4', eye: 'happy', fit: 'gala', top: '#4a7298', trim: '#24344a', bw: .31 },
  regular: { sk: B, fem: 1, hij: '#7d4aa6', hij2: '#e9d9f3', gl: '#b9791f', fit: 'gown', top: '#5a3474', trim: '#d9b45a', bw: .33 },
  miser: { sk: B, thin: 1, hair: 'sides', hc: '#d8d2ca', gl: '#6b4a2a', must: 'thin', mc: '#e0dad2', fit: 'suit', top: '#8a7648', tie: '#8a2432', pants: '#5b4038', bw: .25, sad: 1 },
  hurry: { sk: F, fem: 1, hair: 'bob', hc: '#5a2416', fit: 'suit', top: '#e0a51f', pants: '#2f3a5c', shoe: '#a8302a', bw: .26 },
  dither: { sk: A, hair: 'short', hc: '#3a1d12', gl: '#2a1a26', fit: 'tee', top: '#2fa89f', stripe: '#fff1d6', short: 1, pants: '#5b6a8a', shoe: '#f0f0ea', bw: .27 },
  n1: { sk: C, hair: 'short', hc: '#1f1210', must: 'thick', mc: '#1f1210', fit: 'shirt', top: '#5f9650', bw: .33, pants: '#4a4038' },
  n3: { sk: A, hat: 'wool', hatc: '#b8342c', fit: 'gala', top: '#9fb0bd', trim: '#4a5a66', must: 'thick', mc: '#9a9088', bw: .3 },
  n5: { sk: B, hair: 'slick', hc: '#6a3a1a', beard: '#6a3a1a', fit: 'shirt', top: '#3f66b4', bw: .3, pants: '#3a4048' },
  n6: { sk: C, hair: 'short', hc: '#1a1010', fit: 'tee', top: '#e04a30', stripe: '#f6e9d0', short: 1, bw: .27, pants: '#33415a', shoe: '#f0f0ea' },
  guest: { sk: F, fem: 1, hair: 'updo', hc: '#8a2a18', fit: 'gown', top: '#cc2a5a', trim: '#f3bf4a', bw: .29, ear: '#f5c04a', flower: 1 },
  seller: { sk: G, hat: 'cap', hatc: '#2f86ba', hair: 'sides', hc: '#3a1d12', stub: 1, fit: 'shirt', top: '#ee8f2c', trim: '#fff1d6', pants: '#4a5a3a', bw: .31 },
  dj: { sk: A, hair: 'curly', hc: '#1f1210', gl: 'dark', must: 'thin', mc: '#1f1210', fit: 'track', top: '#17a8a6', pants: '#5a2a9a', shoe: '#ffffff', bw: .3, band: '#ff4f93' },
  n2: { sk: B, fem: 1, hij: '#2f9c96', hij2: '#c8efe6', fit: 'gown', top: '#b4482f', trim: '#f3bf4a', bw: .3 },
  n4: { sk: G, fem: 1, hair: 'curly', hc: '#3a1a14', fit: 'tee', top: '#f5a83c', pants: '#7a2c50', short: 1, bw: .25, ear: '#fff1d6' },
  groom: { sk: A, hair: 'slick', hc: '#1f1210', stub: 1, fit: 'suit', top: '#262a44', tie: '#d42c3c', pants: '#1c1f30', shoe: '#15121a', bw: .31, rose: 1 },
  bride: { sk: F, fem: 1, hair: 'updo', hc: '#4a2014', fit: 'gown', wide: 1, top: '#fffdf8', trim: '#e6c25a', bw: .26, ear: '#f7e6b0', veil: 1 },
  amthal: { sk: C, fem: 1, hij: '#33283c', hij2: '#f0a32e', fit: 'gown', top: '#d83d70', trim: '#f3bf4a', bw: .35, ear: '#f5c04a' },
  beg: { sk: G, hat: 'wool', hatc: '#7a6a55', beard: '#cfc8c0', fit: 'gala', top: '#94836a', trim: '#5b4a38', bw: .28, sad: 1 },
  hawi: { sk: C, hat: 'fez', hatc: '#b0202a', must: 'thick', mc: '#1f1210', fit: 'suit', top: '#702c94', tie: '#f3bf4a', pants: '#2a1a3a', bw: .3, hair: 'low', hc: '#1f1210' },
  drum: { sk: G, hat: 'imma', hatc: '#f7ecd0', must: 'thick', mc: '#2a1512', fit: 'gala', top: '#f3e6cc', trim: '#a8302a', bw: .32 },
  miz: { sk: C, hat: 'imma', hatc: '#f7ecd0', must: 'thin', mc: '#2a1512', fit: 'gala', top: '#3f8a62', trim: '#f3bf4a', bw: .3 },
  kid: { sk: A, hair: 'short', hc: '#2e1510', fit: 'tee', top: '#e04a30', short: 1, pants: '#2f6f9c', bw: .27, h: .68 },
  x1: { sk: B, fem: 1, hij: '#e58aa8', hij2: '#fff1d6', fit: 'gown', top: '#6452a0', trim: '#f3e2b0', bw: .28 },
  x2: { sk: C, hair: 'sides', hc: '#2a1a14', beard: '#2a1a14', fit: 'shirt', top: '#d2aa4c', trim: '#5b2f1c', pants: '#3a3a48', bw: .34 },
  x3: { sk: F, fem: 1, hair: 'bob', hc: '#1f1210', fit: 'tee', top: '#e85c80', short: 1, pants: '#3f5a8a', bw: .25, ear: '#ffd34d', shoe: '#ffffff' },
  x4: { sk: B, fem: 1, hij: '#f4efe6', hij2: '#d8c8a8', gl: '#6b4a2a', fit: 'gown', top: '#435a70', trim: '#c9b48a', bw: .33 },
  x5: { sk: A, hat: 'cap', hatc: '#c9302f', hair: 'sides', hc: '#2a1512', fit: 'tee', top: '#38477a', short: 1, pants: '#8a7a5a', shoe: '#f0f0ea', bw: .28 },
  x6: { sk: B, hair: 'slick', hc: '#2a1a14', must: 'thick', mc: '#2a1a14', fit: 'suit', top: '#46708e', tie: '#c9a24a', pants: '#2f4458', bw: .3 },
  x7: { sk: F, fem: 1, hair: 'curly', hc: '#8a3a1c', fit: 'shirt', top: '#3fae94', trim: '#fff1d6', pants: '#4a3a5a', bw: .26, ear: '#f5c04a', gl: '#2a1a26' },
  x8: { sk: C, hair: 'short', hc: '#14100e', fit: 'tee', top: '#f5c93f', stripe: '#2f2f3a', short: 1, pants: '#3a4a6a', shoe: '#ffffff', bw: .27 },
  star: { sk: B, hair: 'slick', hc: '#1a1210', gl: 'dark', must: 'thin', mc: '#1a1210', fit: 'suit', top: '#f7f1e2', tie: '#c22f22', pants: '#f1e9d6', shoe: '#2a1a12', bw: .3, rose: 1, h: 1.05 },
  sup: { sk: A, hat: 'cap', hatc: '#6b3416', hair: 'sides', hc: '#2a1512', must: 'thin', mc: '#2a1512', fit: 'shirt', top: '#d2933c', trim: '#fff1d6', pants: '#4a3a2a', bw: .3 },
  gam: { sk: B, fem: 1, hij: '#c9427a', hij2: '#ffe9b0', gl: '#8a5a2a', fit: 'gown', top: '#2f7480', trim: '#f3bf4a', bw: .33 },
  ara: { sk: C, hat: 'wool', hatc: '#2f86ba', must: 'thick', mc: '#4a3a30', fit: 'shirt', top: '#e04a30', trim: '#ffe36a', pants: '#3a3a5a', bw: .3 },
  gas: { sk: A, hat: 'cap', hatc: '#e06a2a', hair: 'sides', hc: '#2a1512', must: 'thick', mc: '#2a1512', fit: 'shirt', top: '#4378b4', trim: '#fff1d6', pants: '#2f3a5c', bw: .31 },
  roba: { sk: C, hat: 'wool', hatc: '#5a6a7a', must: 'thin', mc: '#8a8078', stub: 1, fit: 'shirt', top: '#86754f', pants: '#4a4038', bw: .3 },
  karo: { sk: G, hat: 'imma', hatc: '#f3ecd8', must: 'thick', mc: '#2a1512', fit: 'gala', top: '#3f9a62', trim: '#f3e2b0', bw: .32 },
  veg: { sk: A, hat: 'wool', hatc: '#a8302a', must: 'thick', mc: '#4a3a30', fit: 'gala', top: '#d4954e', trim: '#5b2f1c', bw: .32 },
  erk: { sk: C, hat: 'fez', hatc: '#b0202a', hair: 'low', hc: '#1f1210', must: 'thick', mc: '#1f1210', fit: 'gala', top: '#fbf4e4', trim: '#c9302f', bw: .3 },
  fol: { sk: B, fem: 1, hij: '#f7f3ea', hij2: '#f0a0b8', fit: 'gown', top: '#4fa85c', trim: '#fff1d6', bw: .3 },
  candy: { sk: A, hat: 'cap', hatc: '#f27fb0', hair: 'sides', hc: '#2a1512', fit: 'tee', top: '#fff1f6', stripe: '#f27fb0', short: 1, pants: '#5b6a8a', bw: .29 },
  oil: { sk: C, hat: 'wool', hatc: '#5b7a4a', beard: '#4a3a30', fit: 'gala', top: '#6f8296', trim: '#2f3a4a', bw: .32 },
  lift: { sk: G, hat: 'imma', hatc: '#f7ecd0', beard: '#e8e2da', fit: 'gala', top: '#b85680', trim: '#fff1d6', bw: .3 },
  samir: { sk: A, hair: 'fade', hc: '#241410', must: 'thin', mc: '#241410', fit: 'vest', vest: '#1f7a66', top: '#fff3dc', pants: '#3a2c28', bw: .3 },
  dahab: { sk: G, hat: 'wool', hatc: '#2f3a5c', stub: 1, hair: 'low', hc: '#2a1512', fit: 'shirt', top: '#8a3a2c', trim: '#f3bf4a', pants: '#3a3a48', bw: .32 },
  awatef: { sk: B, fem: 1, hij: '#2f6f9c', hij2: '#ffe9b0', gl: '#2a1a26', fit: 'suit', top: '#a8436a', tie: '#fff1d6', pants: '#2f2a3c', bw: .28 },
  bol: { sk: A, hat: 'cap', hatc: '#f2b22c', hair: 'low', hc: '#2a1512', fit: 'tee', top: '#e0562e', stripe: '#ffe36a', short: 1, pants: '#33415a', shoe: '#ffffff', bw: .27 }
};
const V = (x, y, z) => new T.Vector3(x, y, z), sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export const BN = ['root', 'spine', 'head', 'pup', 'lid', 'brow', 'jaw', 'aL', 'fL', 'aR', 'fR', 'tL', 'sL', 'tR', 'sR'], bi = Object.fromEntries(BN.map((n, i) => [n, i]));
class Kit {
  constructor() { this.g = []; }
  // w: اسم عظمة أو دالة بترجع أوزان
  add(g, col, w, o = {}) {
    g = g.index ? g : g; if (o.r) g.rotateZ(o.r[2] || 0).rotateX(o.r[0] || 0).rotateY(o.r[1] || 0); if (o.p) g.translate(...o.p); if (!g.attributes.normal || o.n) g.computeVertexNormals();
    const n = g.attributes.position.count, c = new Float32Array(n * 3), si = new Uint8Array(n * 4), sw = new Float32Array(n * 4), ol = new Float32Array(n), mt = new Float32Array(n), a = new T.Color(col), b = o.c2 && new T.Color(o.c2), P = g.attributes.position;
    for (let i = 0; i < n; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i), q = b && o.pat(x, y, z) ? b : a; c[i * 3] = q.r; c[i * 3 + 1] = q.g; c[i * 3 + 2] = q.b; ol[i] = o.ol ?? .013; mt[i] = o.gloss || 0;
      const W = typeof w === 'string' ? [[w, 1]] : w(x, y, z); W.forEach(([k, v], j) => { si[i * 4 + j] = bi[k]; sw[i * 4 + j] = v; });
    }
    g.setAttribute('color', new T.BufferAttribute(c, 3)); g.setAttribute('skinIndex', new T.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(sw, 4)); g.setAttribute('ol', new T.BufferAttribute(ol, 1)); g.setAttribute('gl', new T.BufferAttribute(mt, 1)); g.deleteAttribute('uv'); this.g.push(g); return this;
  }
  done() { return mergeGeometries(this.g); }
}
const ell = (x, y, z, a = 16, b = 12) => new T.SphereGeometry(1, sg(a), sg(b, 5)).scale(x, y, z), tube = (pts, r, a = 14, b = 7) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => V(...p))), sg(a, 3), r, sg(b, 4)), lathe = (pts, n = 22) => new T.LatheGeometry(new T.SplineCurve(pts.map(p => new T.Vector2(...p))).getPoints(sg(18, 9)), sg(n, 12));
// طرف ملفوف بمفصل ناعم في النص
const limb = (r0, r1, r2, len, top = 1) => { const g = new T.CylinderGeometry(1, 1, len, sg(12, 8), sg(14, 9), true).translate(0, -len / 2, 0), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const t = -P.getY(i) / len, r = t < .5 ? r0 + (r1 - r0) * t * 2 : r1 + (r2 - r1) * (t * 2 - 1); P.setX(i, P.getX(i) * r); P.setZ(i, P.getZ(i) * r); } g.computeVertexNormals(); return g; };
const skinMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .62, metalness: 0 });
skinMat.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float gl;varying float vGl;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGl=gl;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGl;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(roughness,.12,vGl);')
  .replace('#include <opaque_fragment>', 'float rimL=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.);outgoingLight+=diffuseColor.rgb*rimL*.45*vec3(1.,.86,.66);\n#include <opaque_fragment>'); };
const lineMat = new T.MeshBasicMaterial({ color: '#2b120e', side: T.BackSide });
lineMat.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float ol;').replace('#include <begin_vertex>', 'vec3 transformed=position+normal*ol;'); };
/* ضل على الأرض: نفس الجسم مفرود ناحية الشمس، ومن غير ما يتقل فوق بعضه */
const SUN = { value: new T.Vector3(5, -11, 3.8).normalize() }; export const setSun = a => SUN.value.set(...a).normalize();
const shadeMat = new T.MeshBasicMaterial({ color: '#2a1206', transparent: true, opacity: .3, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilFunc: T.NotEqualStencilFunc, stencilZPass: T.ReplaceStencilOp, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }); shadeMat.keep = 1;
shadeMat.onBeforeCompile = s => { s.uniforms.uSun = SUN; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 uSun;').replace('#include <project_vertex>', 'vec4 wp=modelMatrix*vec4(transformed,1.);wp.xyz+=uSun*(max(wp.y,.012)-.012)/-uSun.y;wp.y=.012;vec4 mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;'); };
const cache = {};
const HIP = .74, SPN = 1.28, HEAD = 1.42;
function build(k) {
  const o = K[k], m = new Kit(), fem = o.fem, bw = o.bw, sk = o.sk, skd = '#' + new T.Color(sk).multiplyScalar(.8).getHexString(), gown = o.fit === 'gown' || o.fit === 'gala', ink = '#23100e', dz = .74; let sp;
  const stripe = o.stripe ? { c2: o.stripe, pat: (x, y) => ((y * 9) % 1 + 1) % 1 < .42 } : {};
  // رجلين
  sp = (x, y) => { const a = sm(HIP + .02, HIP + .22, y); return [['root', 1 - a], ['spine', a]]; };
  const dots = o.dots ? { c2: o.dots, pat: (x, y, z) => { const a = Math.atan2(x, z) * 4.2, b = y * 11; return Math.hypot(((a % 1) + 1) % 1 - .5, ((b % 1) + 1) % 1 - .5) < .24; } } : {};
  const lx = bw * .5, pants = o.pants || '#33415a', legW = s => (x, y) => { const b = sm(.44, .32, y); return [['t' + s, 1 - b], ['s' + s, b]]; };
  for (const [s, q] of [['L', 1], ['R', -1]]) {
    if (!gown) m.add(limb(.135, .115, .1, .68), pants, legW(s), { p: [q * lx, HIP + .02, 0] });
    else m.add(limb(.08, .075, .07, .66), o.fit === 'gala' ? '#f1e8d8' : '#4a3a40', legW(s), { p: [q * lx, HIP, 0] });
    m.add(ell(.105, .075, .17, 14, 10), o.shoe || '#3a2018', 's' + s, { p: [q * lx * 1.04, .072, .06], gloss: .5 }); m.add(ell(.108, .026, .175, 14, 6), '#efe3cf', 's' + s, { p: [q * lx * 1.04, .026, .062], ol: .008 });
  }
  if (gown) {
    const f = bw * (o.wide ? 2.0 : fem ? 1.28 : 1.1), sw = (x, y, z) => { const side = x > 0 ? 'L' : 'R', c = Math.min(1, Math.abs(x) / (bw * .5)) * .5 + .5, a = sm(HIP + .04, HIP - .2, y), b = sm(.46, .26, y), ot = side === 'L' ? 'R' : 'L'; const th = a * (1 - b), sh = a * b; return [['root', 1 - a], ['t' + side, th * c + .0001], ['s' + side, sh * c], ['t' + ot, (th + sh) * (1 - c)]]; };
    m.add(lathe([[f * 1.06, .1], [f, .22], [bw * 1.08, .5], [bw * 1.05, HIP], [bw * 1.0, HIP + .16]], 26).scale(1, 1, .9), o.top, sw, dots); if (o.apron) m.add(new T.LatheGeometry([[f * 1.0, .3], [bw * 1.12, .5], [bw * 1.09, HIP], [bw * 1.07, HIP + .16], [bw * .97, HIP + .32], [bw * 1.05, HIP + .42]].map(p => new T.Vector2(...p)), 14, -.72, 1.44).scale(1, 1, .92), o.apron, (x, y, z) => y > HIP + .04 ? sp(x, y) : sw(x, y, z)); m.add(new T.TorusGeometry(f * 1.05, .02, 6, 26).rotateX(Math.PI / 2), o.trim, sw, { p: [0, .11, 0], ol: .008 });
  } else m.add(ell(bw * .98, .15, .2), pants, 'root', { p: [0, HIP + .04, 0] });
  // جسم
  
  const body = lathe([[.001, HIP - .04], [bw * .92, HIP], [bw * 1.02, HIP + .16], [bw * (fem ? .92 : 1.02), HIP + .32], [bw * 1.02, HIP + .46], [bw * .78, HIP + .57], [.1, HIP + .64]], 26).scale(1, 1, dz); m.add(body, o.top, sp, o.dots ? dots : stripe);
  const zf = y => bw * dz * (y > HIP + .46 ? .9 : 1.02);
  if (o.fit === 'vest') { const vg = new T.LatheGeometry(new T.SplineCurve([[bw * .96, HIP - .03], [bw * 1.05, HIP + .16], [bw * 1.05, HIP + .32], [bw * 1.05, HIP + .46], [bw * .84, HIP + .56]].map(p => new T.Vector2(...p))).getPoints(12), 26, .34, Math.PI * 2 - .68).scale(1, 1, dz + .02); m.add(vg, o.vest, sp); for (let i = 0; i < 3; i++) m.add(ell(.017, .017, .012, 8, 6), '#ffc83a', sp, { p: [.0, HIP + .1 + i * .12, zf(1) + .012], ol: .005, gloss: 1 }); m.add(new T.BoxGeometry(.2, .3, .03, 2, 3, 1), '#fff8ea', sp, { p: [bw * .75, HIP - .04, .19], r: [0, .5, .05], c2: '#1f9c8e', pat: (x, y) => y < HIP - .09 && y > HIP - .19 }); }
  if (o.fit === 'suit') { m.add(new T.ConeGeometry(.1, .3, 3).rotateX(Math.PI), '#fff6e6', sp, { p: [0, HIP + .44, zf(1) - .03], ol: .006 }); m.add(new T.ConeGeometry(.035, .26, 4).rotateX(Math.PI), o.tie || '#24a59c', sp, { p: [0, HIP + .42, zf(1) + .035], ol: .006 }); for (const q of [-1, 1]) m.add(new T.BoxGeometry(.075, .32, .02), '#' + new T.Color(o.top).multiplyScalar(.8).getHexString(), sp, { r: [-.05, 0, q * .3], p: [q * .095, HIP + .43, zf(1) + .015], ol: .006 }); for (let i = 0; i < 2; i++) m.add(ell(.016, .016, .01, 8, 6), ink, sp, { p: [0, HIP + .1 + i * .11, zf(1) + .01], ol: 0 }); }
  if (o.fit === 'shirt' || o.fit === 'gala') { m.add(new T.BoxGeometry(.055, .4, .015), o.trim || '#ffffff', sp, { p: [0, HIP + .36, zf(1) + .008], ol: .005 }); for (let i = 0; i < 3; i++) m.add(ell(.013, .013, .01, 8, 6), '#fff', sp, { p: [0, HIP + .24 + i * .1, zf(1) + .02], ol: 0 }); }
  if (o.apron) m.add(new T.BoxGeometry(.17, .13, .02), '#ecd29a', sp, { p: [0, HIP + .12, bw * .99 + .012], ol: .006 });
  if (o.fit === 'track') { m.add(new T.BoxGeometry(.022, .5, .015), '#fff', sp, { p: [0, HIP + .3, zf(1) + .008], ol: .004 }); for (const q of [-1, 1]) m.add(new T.BoxGeometry(.06, .5, .02), '#ff4f93', sp, { r: [0, q * .5, 0], p: [q * bw * .62, HIP + .28, bw * dz * .84], ol: 0 }); m.add(new T.TorusGeometry(.1, .035, 7, 18).rotateX(Math.PI / 2), '#ffe36a', sp, { p: [0, HIP + .6, 0], ol: .006 }); }
  if (o.rose) { for (let i = 0; i < 5; i++) m.add(ell(.022, .022, .015, 8, 6), '#e0304a', sp, { p: [bw * .52 + Math.cos(i * 1.26) * .02, HIP + .42 + Math.sin(i * 1.26) * .02, bw * dz * .9 + .02], ol: .003 }); }
  // دراعات
  const ax = bw * 1.0, ay = HIP + .49, L = .56;
  for (const [s, q] of [['L', 1], ['R', -1]]) {
    const wf = (x, y) => { const b = sm(ay - L * .4, ay - L * .6, y); return [['a' + s, 1 - b], ['f' + s, b]]; }, r = o.thin ? .85 : 1;
    m.add(ell(.1 * r, .1, .1 * r), o.top, 'a' + s, { p: [q * ax, ay, 0], ...stripe }); m.add(limb(.097 * r, .085 * r, .078 * r, L), o.top, wf, { p: [q * ax, ay, 0], ...(o.short ? { c2: sk, pat: (x, y) => y < ay - .23 } : stripe) });
    m.add(ell(.083, .09, .07, 14, 10), sk, 'f' + s, { p: [q * ax, ay - L - .05, 0] }); m.add(ell(.026, .05, .028, 8, 6), sk, 'f' + s, { r: [.5, 0, 0], p: [q * ax - q * .03, ay - L - .05, .07], ol: .008 }); for (let i = 0; i < 4; i++) m.add(new T.CapsuleGeometry(.021, .06, 3, 7), sk, 'f' + s, { p: [q * ax, ay - L - .13, -.045 + i * .03], ol: .008 });
  }
  // راس
  const hx = fem ? .235 : o.thin ? .215 : .245, hy = fem ? .3 : o.thin ? .36 : .34, hz = .24, hc = HEAD + hy * .92, H = 'head', prof = v => fem ? 1 - .3 * sm(.1, -1, v) : 1 - .44 * sm(.25, -1, v) + .05 * sm(-.2, .5, v);
  const head = new T.SphereGeometry(1, sg(30), sg(24)), P = head.attributes.position; for (let i = 0; i < P.count; i++) { const v = P.getY(i), p = prof(v); P.setXYZ(i, P.getX(i) * p * hx, v * hy, P.getZ(i) * (p * .6 + .4) * hz); } head.computeVertexNormals(); m.add(head, sk, H, { p: [0, hc, 0], ...(o.stub ? { c2: skd, pat: (x, y, z) => y < hc - hy * .42 && z > -.02 } : {}) });
  m.add(new T.CylinderGeometry(.085, .1, .2, 12), sk, H, { p: [0, HEAD - .03, 0] });
  const zAt = (x, y) => { const v = (y - hc) / hy, p = prof(v), r = Math.sqrt(Math.max(0, 1 - v * v)), u = Math.min(.98, Math.abs(x) / (r * p * hx + 1e-4)); return Math.sqrt(1 - u * u) * r * (p * .6 + .4) * hz; };
  if (!o.hij) for (const q of [-1, 1]) { m.add(ell(.05, .075, .035), sk, H, { p: [q * (hx + .012), hc - .02, 0] }); m.add(ell(.026, .042, .02, 10, 8), skd, H, { p: [q * (hx + .03), hc - .02, .022], ol: 0 }); }
  const ey = hc + .035, ex = .098; if (o.eye === 'happy') for (const q of [-1, 1]) m.add(tube([[q * ex - .055, ey - .015, zAt(ex, ey) + .012], [q * ex, ey + .035, zAt(ex, ey) + .02], [q * ex + .055, ey - .015, zAt(ex, ey) + .012]], .013), ink, H, { ol: 0 });
  else for (const q of [-1, 1]) { const z = zAt(ex, ey); m.add(ell(.073, .086, .04, 18, 14), '#fffdf6', H, { p: [q * ex, ey, z - .002], ol: .009, gloss: 1 }); m.add(ell(.036, .042, .018, 14, 10), '#5a2c12', 'pup', { p: [q * (ex - .008), ey - .004, z + .027], ol: 0, gloss: 1 }); m.add(ell(.02, .024, .014, 10, 8), '#120706', 'pup', { p: [q * (ex - .008), ey - .004, z + .037], ol: 0, gloss: 1 }); m.add(ell(.011, .012, .008, 8, 6), '#ffffff', 'pup', { p: [q * (ex - .008) + .013, ey + .014, z + .047], ol: 0 });
    m.add(new T.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI * .5).scale(.08, .09, .052), fem ? '#b0607a' : skd, 'lid', { p: [q * ex, ey + (o.sad ? .004 : .03), z - .002], ol: .002 }); if (fem) for (let i = 0; i < 3; i++) m.add(tube([[q * (ex + .045 + i * .012), ey + .05 - i * .017, z + .015], [q * (ex + .085 + i * .012), ey + .085 - i * .022, z + .01]], .006, 3, 5), ink, H, { ol: 0 }); }
  for (const q of [-1, 1]) { const by = ey + .125, z = zAt(ex, by) + .014, sl = o.sad ? -.02 : .015; m.add(tube([[q * .035, by - sl - .005, zAt(.035, by) + .014], [q * ex, by + .02, z], [q * (ex + .075), by - .012 + (o.sad ? -.02 : 0), zAt(ex + .075, by) + .012]], fem ? .012 : .021), o.beard && !o.hair ? o.beard : o.hair === 'sides' ? o.hc : o.hc || ink, 'brow', { ol: .005 }); }
  m.add(ell(fem ? .036 : .058, fem ? .05 : .07, fem ? .045 : .07, 14, 12), '#' + new T.Color(sk).lerp(new T.Color('#e8604a'), .24).getHexString(), H, { p: [0, ey - .085, zAt(0, ey - .085) + .025], ol: .008 });
  for (const q of [-1, 1]) m.add(ell(.05, .036, .012, 12, 8), '#' + new T.Color(sk).lerp(new T.Color('#f0523c'), .32).getHexString(), H, { p: [q * .135, ey - .11, zAt(.135, ey - .11) - .002], ol: 0 });
  const my = ey - (fem ? .175 : .2), mz = zAt(0, my); if (fem) m.add(tube([[-.06, my + .006, zAt(.06, my) + .006], [0, my - .018, mz + .012], [.06, my + .012, zAt(.06, my) + .006]], .018), '#d42c3c', 'jaw', { ol: .004 });
  else if (o.sad) m.add(tube([[-.065, my - .02, zAt(.065, my) + .006], [0, my + .01, mz + .01], [.065, my - .02, zAt(.065, my) + .006]], .011), ink, 'jaw', { ol: 0 });
  else { m.add(new T.SphereGeometry(1, 18, 10, 0, Math.PI * 2, Math.PI * .5, Math.PI * .5).scale(.078, .062, .03), '#5a1016', 'jaw', { p: [0, my + .022, mz - .002], ol: .008 }); m.add(new T.BoxGeometry(.13, .022, .016), '#fffdf6', 'jaw', { p: [0, my + .012, mz + .02], ol: 0 }); }
  if (o.must) { const t = o.must === 'thick' ? .032 : .016; for (const q of [-1, 1]) m.add(tube([[0, my + .062, mz + .035], [q * .05, my + .062, zAt(.05, my) + .032], [q * .105, my + .035, zAt(.1, my) + .012]], t), o.mc, H, { ol: .007 }); }
  if (o.beard) { const g = new T.SphereGeometry(1, sg(26), sg(14), 0, Math.PI * 2, Math.PI * .5, Math.PI * .5), Qp = g.attributes.position; for (let i = 0; i < Qp.count; i++) { const v = Qp.getY(i), z = Qp.getZ(i), p = prof(v * .9); Qp.setXYZ(i, Qp.getX(i) * p * hx * 1.12, v * hy * .98, z * hz * (z > 0 ? 1.12 : .9)); } g.computeVertexNormals(); m.add(g, o.beard, H, { p: [0, my + .05, .004] }); for (const q of [-1, 1]) { m.add(tube([[0, my + .072, mz + .05], [q * .06, my + .07, mz + .035], [q * .12, my + .03, zAt(.12, my) + .025]], .034), o.beard, H, { ol: .007 }); } m.add(ell(.05, .022, .016), '#7a1c1c', 'jaw', { p: [0, my + .012, mz + .045], ol: .006 }); }
  if (o.gl) for (const q of [-1, 1]) { const z = zAt(ex, ey) + .05; if (o.gl === 'dark') m.add(ell(.092, .078, .02, 16, 10), '#15101c', H, { p: [q * ex, ey, z], ol: .006, gloss: 1 }); m.add(new T.TorusGeometry(.086, .012, 7, 24), o.gl === 'dark' ? '#f3bf4a' : o.gl, H, { p: [q * ex, ey, z], ol: .004, gloss: .7 }); m.add(tube([[q * .18, ey + .01, z - .01], [q * (hx + .02), ey + .01, .02]], .009, 3, 5), o.gl === 'dark' ? '#f3bf4a' : o.gl, H, { ol: 0 }); if (q > 0) m.add(tube([[-.02, ey, z], [.02, ey, z]], .01, 3, 5), o.gl === 'dark' ? '#f3bf4a' : o.gl, H, { ol: 0 }); }
  // شعر وطرح وعمم
  const cap = (a, s = 1.06, c = o.hc, back = 0) => { const g = new T.SphereGeometry(1, sg(26), sg(14), 0, Math.PI * 2, 0, a), Qp = g.attributes.position; for (let i = 0; i < Qp.count; i++) { const v = Qp.getY(i), p = prof(v), z = Qp.getZ(i); Qp.setXYZ(i, Qp.getX(i) * p * hx * s, v * hy * s, z * (p * .6 + .4) * hz * s - (z > 0 ? back : 0)); } g.computeVertexNormals(); return m.add(g, c, H, { p: [0, hc, 0] }); };
  let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  if (o.hair === 'curly') { cap(Math.PI * .38, 1.05); for (let i = 0; i < 34; i++) { const a = rnd() * 6.283, e = .28 + rnd() * .95, y = Math.sin(e), r = Math.cos(e), fr = Math.sin(a) > .3; if (fr && y < .7) continue; m.add(ell(.082 + rnd() * .03, .075 + rnd() * .025, .082 + rnd() * .02, 10, 8), o.hc, H, { p: [Math.cos(a) * r * hx * 1.1, hc + y * hy * 1.0, Math.sin(a) * r * hz * 1.06], ol: .01 }); } m.add(ell(.1, .075, .08, 12, 10), o.hc, H, { p: [.05, hc + hy * .8, hz * .72] }); m.add(ell(.085, .07, .07, 12, 10), o.hc, H, { p: [-.09, hc + hy * .78, hz * .66] }); }
  if (o.hair === 'low' || o.hair === 'fade') { cap(Math.PI * (o.hair === 'fade' ? .34 : .3), 1.045); for (const q of [-1, 1]) m.add(ell(.02, .1, .1, 10, 8), o.hc, H, { p: [q * hx * .985, hc + .08, -.06], ol: .004 }); m.add(ell(.19, .18, .08), o.hc, H, { p: [0, hc + .05, -hz * .86] }); }
  if (o.hair === 'updo') { cap(Math.PI * .4, 1.1); m.add(ell(.17, .15, .16), o.hc, H, { p: [0, hc + hy * 1.12, -.07] }); m.add(ell(.1, .07, .1), o.hc, H, { p: [.05, hc + hy * 1.42, -.06] }); m.add(ell(.2, .07, .09), o.hc, H, { r: [0, 0, .3], p: [.06, hc + hy * .74, hz * .7] }); m.add(ell(.1, .06, .07), o.hc, H, { r: [0, 0, -.5], p: [-.13, hc + hy * .72, hz * .62] }); for (const q of [-1, 1]) m.add(tube([[q * hx * .95, hc + .12, .1], [q * hx * 1.06, hc - .05, .11], [q * hx * .98, hc - .2, .1]], .022, 8, 6), o.hc, H, { ol: .006 }); }
  if (o.flower) for (let i = 0; i < 6; i++) m.add(ell(.042, .042, .025, 9, 7), i ? '#ff5a86' : '#ffd34d', H, { p: [hx * .86 + (i ? Math.cos(i * 1.257) * .05 : 0), hc + hy * .78 + (i ? Math.sin(i * 1.257) * .05 : 0), hz * .5 + (i ? 0 : .025)], ol: .005 });
  if (o.ear) for (const q of [-1, 1]) m.add(o.hij ? ell(.03, .04, .02, 9, 7) : new T.TorusGeometry(.036, .011, 6, 16), o.ear, H, { p: [q * (hx + (o.hij ? .075 : .02)), hc - .13, .06], ol: .004, gloss: 1 });
  if (o.band) m.add(new T.TorusGeometry(hx * 1.12, .03, 7, 26).rotateX(Math.PI / 2 - .12), o.band, H, { p: [0, hc + hy * .5, 0], ol: .006 });
  if (o.veil) { m.add(new T.LatheGeometry([[.31, -.62], [.3, -.3], [.27, .05], [.2, .28], [.02, .36]].map(p => new T.Vector2(...p)), 18, Math.PI * .52, Math.PI * .96), '#ffffff', H, { p: [0, hc + .06, -.03], ol: .006 }); for (let i = 0; i < 7; i++) m.add(ell(.03, .034, .03, 8, 6), i % 2 ? '#fff6d8' : '#ffd96a', H, { p: [Math.cos(i / 6 * Math.PI) * hx * .95, hc + hy * .72 + Math.sin(i / 6 * Math.PI) * .08, .1], ol: .004, gloss: 1 }); }
  if (o.hat === 'cap') { cap(Math.PI * .42, 1.13, o.hatc); m.add(ell(.19, .022, .16, 18, 8), '#' + new T.Color(o.hatc).multiplyScalar(.82).getHexString(), H, { r: [.12, 0, 0], p: [0, hc + hy * .36, hz * 1.12] }); m.add(ell(.025, .02, .025, 8, 6), '#fff1d6', H, { p: [0, hc + hy * 1.13, 0], ol: .005 }); }
  if (o.hat === 'fez') { m.add(new T.CylinderGeometry(.15, .2, .24, sg(22), 1), o.hatc, H, { r: [-.06, 0, .05], p: [0, hc + hy * .98, -.01] }); m.add(tube([[0, hc + hy * 1.33, 0], [.12, hc + hy * 1.34, .02], [.2, hc + hy * 1.05, .03]], .012, 8, 5), '#1a1210', H, { ol: 0 }); m.add(ell(.02, .045, .02, 8, 6), '#1a1210', H, { p: [.2, hc + hy * .97, .03], ol: 0 }); }
  if (o.hair === 'short') { cap(Math.PI * .36, 1.07); m.add(ell(.19, .08, .1), o.hc, H, { p: [.02, hc + hy * .82, hz * .55] }); for (const q of [-1, 1]) m.add(ell(.03, .12, .13), o.hc, H, { p: [q * hx * .99, hc + .1, -.07] }); m.add(ell(.2, .2, .1), o.hc, H, { p: [0, hc + .06, -hz * .85] }); }
  if (o.hair === 'slick') { cap(Math.PI * .37, 1.09); m.add(ell(.2, .1, .13), o.hc, H, { r: [-.3, 0, .1], p: [.02, hc + hy * .9, hz * .3] }); m.add(ell(.2, .22, .1), o.hc, H, { p: [0, hc + .06, -hz * .85] }); }
  if (o.hair === 'sides') { for (const q of [-1, 1]) for (let i = 0; i < 4; i++) m.add(ell(.05, .06, .06, 10, 8), o.hc, H, { p: [q * hx * 1.02, hc + .02 + i * .045, -.1 + (i % 2) * .06], ol: .009 }); for (let i = 0; i < 3; i++) m.add(tube([[-.1 + i * .02, hc + hy * .93, 0], [0, hc + hy * 1.1 + i * .03, .02], [.1 + i * .02, hc + hy * .98, 0]], .009, 6, 5), o.hc, H, { ol: .004 }); }
  if (o.hair === 'bob') { cap(Math.PI * .4, 1.1, o.hc, .0); for (const q of [-1, 1]) m.add(ell(.085, .24, .16), o.hc, H, { p: [q * hx * 1.0, hc - .03, -.03] }); m.add(ell(.25, .3, .14), o.hc, H, { p: [0, hc - .02, -hz * .7] }); m.add(ell(.2, .07, .09), o.hc, H, { r: [0, 0, .25], p: [.05, hc + hy * .72, hz * .72] }); }
  if (o.hij) { const g = new T.SphereGeometry(1, sg(32), sg(26)), Qp = g.attributes.position; for (let i = 0; i < Qp.count; i++) { let x = Qp.getX(i), y = Qp.getY(i), z = Qp.getZ(i), d = Math.hypot(x / .74, (y + .02) / .8), f = z > 0 ? sm(1.12, .86, d) : 0, low = 1 + .16 * sm(0, -1, y); Qp.setXYZ(i, x * hx * 1.3 * low, y * hy * 1.22 + (y < 0 ? y * .06 : 0), z * hz * 1.3 * (1 - f * .82) * low); } g.computeVertexNormals(); m.add(g, o.hij, H, { p: [0, hc + .005, -.012] });
    m.add(new T.TorusGeometry(1, .1, 8, 26, Math.PI * .9).rotateZ(Math.PI * .05).scale(hx * .88, hy * .86, .28), o.hij2, H, { p: [0, hc + .0, hz * .55], ol: .007 }); m.add(new T.TorusGeometry(.17, .085, 10, 24).rotateX(Math.PI / 2 - .2).scale(1.12, 1, .9), o.hij, 'spine', { p: [0, HEAD - .03, .015] }); m.add(new T.TorusGeometry(.2, .06, 8, 24).rotateX(Math.PI / 2 - .3), '#' + new T.Color(o.hij).multiplyScalar(.86).getHexString(), 'spine', { p: [0, HEAD - .1, .01] }); }
  if (o.hat === 'imma') { for (let i = 0; i < 4; i++) m.add(new T.TorusGeometry(.2 - i * .022, .072, 9, 26).rotateX(Math.PI / 2 + (i % 2 ? .13 : -.12)).rotateY(i), i % 2 ? '#' + new T.Color(o.hatc).multiplyScalar(.93).getHexString() : o.hatc, H, { p: [0, hc + hy * .52 + i * .072, -.005], ol: .009 }); m.add(ell(.17, .1, .17), o.hatc, H, { p: [0, hc + hy * .52 + .27, 0] }); }
  if (o.hat === 'wool') { cap(Math.PI * .4, 1.12, o.hatc); m.add(new T.TorusGeometry(.245, .04, 9, 26).rotateX(Math.PI / 2 - .08), '#' + new T.Color(o.hatc).multiplyScalar(.8).getHexString(), H, { p: [0, hc + hy * .34, 0] }); }
  const geo = m.done(); geo.computeBoundingSphere(); geo.boundingSphere.radius = 3;
  return { geo, hc, hy, hx, J: { spine: [0, HIP + .1, 0], head: [0, HEAD, 0], pup: [0, 0, 0], lid: [0, ey + .03, zAt(ex, ey)], brow: [0, ey + .12, .2], jaw: [0, my + .02, mz], aL: [ax, ay, 0], aR: [-ax, ay, 0], fL: [ax, ay - L / 2, 0], fR: [-ax, ay - L / 2, 0], tL: [lx, HIP, 0], tR: [-lx, HIP, 0], sL: [lx, .38, 0], sR: [-lx, .38, 0] }, o, tris: geo.index.count / 3 };
}
const FIG = { ready: { aL: [-1.0, 0, .2], fL: [-1.7, 0, -.2], aR: [-.8, 0, -.25], fR: [-1.9, 0, .2], spine: [.08, .35, 0], tL: [-.25], sL: [.3], tR: [.2], sR: [.3] }, punch: { aL: [-.8, 0, .2], fL: [-1.8, 0, -.2], aR: [-1.55, .1, -.05], fR: [-.05], spine: [.22, -.45, 0], tL: [-.45], sL: [.35], tR: [.35], sR: [.15] }, slip: { aL: [-.8, 0, .2], fL: [-1.8], aR: [-2.7, 0, -.2], fR: [-.5], spine: [-.12, -.2, 0], tL: [-.4], sL: [.3], tR: [.3], sR: [.2] }, block: { aL: [-1.5, 0, .1], fL: [-1.9, 0, -.55], aR: [-1.5, 0, -.1], fR: [-1.9, 0, .55], spine: [.18, 0, 0], head: [.15] }, hurt: { aL: [-.5, 0, 1.3], fL: [-.6], aR: [-.4, 0, -1.2], fR: [-.7], spine: [-.4, .3, .1], head: [-.35, .4, .2], tL: [-.4], sL: [.5], tR: [.1], sR: [.2] } }; for (const k in FIG) for (const n in FIG[k]) while (FIG[k][n].length < 3) FIG[k][n].push(0);
const PAR = { spine: 'root', head: 'spine', pup: 'head', lid: 'head', brow: 'head', jaw: 'head', aL: 'spine', aR: 'spine', fL: 'aL', fR: 'aR', tL: 'root', tR: 'root', sL: 'tL', sR: 'tR' };
export class Person extends T.Group {
  constructor(k) {
    super(); const c = cache[k] = cache[k] || build(k), b = this.b = {}; this.k = k; this.tris = c.tris; const abs = { root: [0, 0, 0], ...c.J }; BN.forEach(n => { b[n] = new T.Bone(); b[n].rotation.order = 'YXZ'; }); BN.forEach(n => { if (PAR[n]) { b[PAR[n]].add(b[n]); const a = abs[n], p = abs[PAR[n]]; b[n].position.set(a[0] - p[0], a[1] - p[1], a[2] - p[2]); } });
    b.root.updateMatrixWorld(true); const sk = new T.Skeleton(BN.map(n => b[n])); this.m = new T.SkinnedMesh(c.geo, skinMat); this.m.add(b.root); this.m.bind(sk, new T.Matrix4()); this.m.castShadow = true; this.m.receiveShadow = true; this.l = new T.SkinnedMesh(c.geo, lineMat); this.l.bind(sk, new T.Matrix4()); this.sh = new T.SkinnedMesh(c.geo, shadeMat); this.sh.bind(sk, new T.Matrix4()); this.sh.renderOrder = -1; this.sh.frustumCulled = this.l.frustumCulled = this.m.frustumCulled = false; this.add(this.m, this.l, this.sh); this.scale.setScalar(c.o.h || 1);
    this.ry0 = { head: b.head.position.y, root: 0 }; this.pose = 'stand'; this.ph = Math.random() * 6; this.sp = 0; this.t = Math.random() * 9; this.look = null; this.blink = 2 + Math.random() * 3; this.talk = 0; this.R = {}; BN.forEach(n => this.R[n] = [0, 0, 0]); this.y = 0; this.lean = 0;
  }
  kill() { this.m.skeleton.dispose(); }
  // حاجة في الإيد أو على الجسم: بتتحط بمكانها والشخص واقف مظبوط
  hold(bone, obj, p) { const j = bone === 'root' ? [0, 0, 0] : cache[this.k].J[bone], P = PAR[bone]; obj.position.set(p[0] - j[0], p[1] - j[1], p[2] - j[2]); this.b[bone].add(obj); return obj; }
  // حركة: بتقرّب كل مفصل للوضع المطلوب بنعومة، فالنقلة بين المشي والقعدة طبيعية
  step(dt) {
    const b = this.b, R = {}, t = this.t += dt, S = Math.sin, sit = this.pose === 'sit', set = (n, x = 0, y = 0, z = 0) => R[n] = [x, y, z]; let y = 0, k = 9;
    const br = S(t * 1.7) * .02; set('spine', br); set('head', -br + S(t * .6) * .03, S(t * .43) * .12, S(t * .5) * .03); set('aL', .05, 0, .14 + br); set('aR', .05, 0, -.14 - br); set('fL', -.22); set('fR', -.22); set('tL'); set('tR'); set('sL'); set('sR');
    const w = Math.min(1, this.sp / 1.2); if (w > .02 && !sit) { this.ph += dt * this.sp * 3.5; const p = this.ph, s = S(p), c = Math.cos(p), a = .62 * w; k = 22; set('tL', -s * a); set('tR', s * a); set('sL', Math.max(0, c) * 1.0 * w); set('sR', Math.max(0, -c) * 1.0 * w); set('aL', s * a * .85, 0, .12); set('aR', -s * a * .85, 0, -.12); set('fL', -.35 - Math.max(0, -s) * .5 * w); set('fR', -.35 - Math.max(0, s) * .5 * w); set('spine', .07 * w, s * .09, 0); set('head', -.05, -s * .06, S(p * 2) * .02); y = Math.abs(c) * .035 * w - .015; this.b.root.rotation.z = c * .025 * w; } else this.b.root.rotation.z *= .9;
    if (sit) { y = -.27; set('tL', -1.5, .12); set('tR', -1.5, -.12); set('sL', 1.45); set('sR', 1.45); set('spine', .04 + br); if (this.act === 'wait') { set('aL', -.75, 0, .22); set('fL', -.85); set('aR', -.75, 0, -.22); set('fR', -.85 + S(t * 6) * .06); } else if (this.act === 'call') { set('aR', -2.7, 0, -.25); set('fR', -.35 + S(t * 9) * .28); set('aL', -.7, 0, .2); set('fL', -.9); } else if (this.act === 'drink') { const q = sm(.3, .7, S(t * .9) * .5 + .5); set('aR', -.6 - q * .55, 0, -.15); set('fR', -.9 - q * 1.15, .35 * q); set('head', -.12 * q); set('aL', -.6, 0, .25); set('fL', -.9); } else { set('aL', -.55, 0, .15); set('fL', -.8); set('aR', -.6 + S(t * 2.1) * .2, 0, -.3); set('fR', -1.1 + S(t * 3.3) * .3); } }
    if (this.tray) { set('aR', -.75, 0, -.55); set('fR', -1.95, 0, .35); } if (this.act === 'fan') { set('aR', -.9, .3, -.2); set('fR', -.8 + S(t * 11) * .4); set('spine', .3); } if (this.act === 'wave') { set('aL', -.2, 0, 2.3); set('fL', -.3, 0, S(t * 7) * .35 + .3); set('aR', .15, 0, -.6); set('fR', -1.3, 0, .9); } if (this.act === 'dance') { const s = S(t * 5.2), c = Math.cos(t * 5.2), h = S(t * 2.6); set('aL', -.2, 0, 2.2 + s * .35); set('fL', -.5, 0, .5 + s * .3); set('aR', -.2, 0, -2.2 + s * .35); set('fR', -.5, 0, -.5 + s * .3); set('spine', .04, h * .3, s * .1); set('head', -.05, h * .2, -s * .12); set('tL', -Math.max(0, s) * .5, 0, .06); set('sL', Math.max(0, s) * .8); set('tR', -Math.max(0, -s) * .5, 0, -.06); set('sR', Math.max(0, -s) * .8); y = Math.abs(c) * .05 - .03; k = 16; }
    if (this.act === 'sing') { const s = S(t * 3.4); set('aR', -1.05, .25, -.1); set('fR', -1.5, .3, .25); set('aL', -.3, 0, 1.2 + s * .5); set('fL', -.5, 0, .3); set('spine', -.03, s * .16, s * .06); set('head', -.14, s * .14, s * .08); y = Math.abs(S(t * 3.4)) * .02; }
    if (this.act === 'drum') { const s = S(t * 10.4); set('aL', -.75, 0, .3); set('fL', -1.0 + s * .3, 0, -.5); set('aR', -.75, 0, -.3); set('fR', -1.0 - s * .3, 0, .5); set('spine', .03, 0, S(t * 5.2) * .07); y = Math.abs(S(t * 5.2)) * .04; k = 24; }
    if (this.act === 'pipe') { set('aL', -1.0, -.25, .15); set('fL', -1.25, 0, -.35); set('aR', -1.1, .25, -.15); set('fR', -1.25, 0, .35); set('head', -.12, S(t * 2.6) * .2); y = Math.abs(S(t * 5.2)) * .035; }
    if (this.act === 'box') { const s = S(t * 5.2); set('aR', -2.6, 0, -.35); set('fR', -.9, 0, .3); set('aL', -.4, 0, .9 + s * .5); set('fL', -.9 + s * .4); set('spine', .04, s * .2, s * .08); set('tL', -Math.max(0, s) * .4); set('sL', Math.max(0, s) * .7); set('tR', -Math.max(0, -s) * .4); set('sR', Math.max(0, -s) * .7); y = Math.abs(s) * .05 - .02; k = 16; }
    if (this.act === 'clap' || (sit && this.clap)) { const s = Math.abs(S(t * 7)); set('aL', -1.0, -.1, .18); set('fL', -.95, 0, -.35 - s * .4); set('aR', -1.0, .1, -.18); set('fR', -.95, 0, .35 + s * .4); set('spine', 0, S(t * 3.5) * .08, S(t * 3.5) * .05); k = 22; }
    if (this.act === 'talk') { set('aR', -.7 + S(t * 2.3) * .25, 0, -.35); set('fR', -1.2 + S(t * 3.7) * .4); set('aL', .1, 0, .5); set('fL', -1.1, 0, -.6); set('head', S(t * 2.9) * .05, S(t * 1.3) * .16, 0); }
    if (this.act === 'cards') { set('aL', -.62, 0, .12); set('fL', -1.12, 0, -.55); set('aR', -.62, 0, -.12); set('fR', -1.12, 0, .55); }
    if (this.act === 'point') { set('aL', .12, 0, .55); set('fL', -1.25, 0, -.85); set('aR', -.5, 0, -.5); set('fR', -2.05, 0, .15); }
    if (this.act === 'give') { set('aL', -1.15, 0, .05); set('fL', -.35); set('spine', .2); }
    if (this.act === 'show') { set('aL', -.4, 0, 1.0); set('fL', -1.0, 0, .5); set('aR', -.35, 0, -.35); set('fR', -1.5); }
    if (this.fig) { const F = FIG[this.fig]; k = 40; for (const n in F) R[n] = F[n].slice(); if (this.fig === 'ready') R.spine[1] += S(t * 4) * .05; }
    if (this.act === 'hip') { set('aL', .15, 0, .62); set('fL', -1.35, 0, -.9); set('aR', -.35, 0, -.2); set('fR', -1.9 + S(t * 3) * .12); }
    R.head[0] -= sit ? .3 : .12; if (this.look) { const v = this.worldToLocal(V(this.look.x, 1.5, this.look.z)), a = Math.max(-1, Math.min(1, Math.atan2(v.x, v.z))); R.head[1] += a * .75; b.pup.position.x += (a * .018 - b.pup.position.x) * .2; }
    const f = 1 - Math.exp(-dt * k); for (const n in R) { const q = this.R[n]; for (let i = 0; i < 3; i++) q[i] += (R[n][i] - q[i]) * f; b[n].rotation.set(q[0], q[1], q[2]); } this.y += (y - this.y) * (1 - Math.exp(-dt * (w > .02 ? 25 : 7))); b.root.position.y = this.y;
    this.blink -= dt; if (this.blink < -.12) this.blink = 1.5 + Math.random() * 4; b.lid.scale.y = this.blink < 0 ? -1.0 : .55; b.brow.position.y = K[this.k] && (.0 + this.browY || (this.browY = b.brow.position.y)) + (this.act === 'call' ? .02 : S(t * .8) * .006); b.jaw.scale.y = this.talk > 0 ? .7 + Math.abs(S(t * 13)) * .7 : 1; this.talk -= dt;
  }
}
