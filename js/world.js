// The diorama: procedural pixel textures on simple 3D geometry, lit like a stage set.
import * as THREE from 'three';

/* ---------- helpers ---------- */
function mulberry(a) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const rand = mulberry(20261206);
const pick = (arr, r = rand) => arr[Math.floor(r() * arr.length)];

function canvasTex(w, h, draw, { repeat = false, mip = false } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.NearestFilter;
  t.generateMipmaps = mip;
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
const tile = (fn, size = 32) => canvasTex(size, size, (g) => {
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { g.fillStyle = fn(x, y); g.fillRect(x, y, 1, 1); }
}, { repeat: true, mip: true });

function ascii(rows, pal) {
  return canvasTex(rows[0].length, rows.length, (g) => rows.forEach((r, y) => [...r].forEach((ch, x) => {
    if (pal[ch]) { g.fillStyle = pal[ch]; g.fillRect(x, y, 1, 1); }
  })));
}

/* ---------- tile textures (32px per world unit, same density as the hero sprite) ---------- */
const T = {
  grass: tile((x, y) => { const r = rand(); return r < 0.06 ? '#6aa652' : r < 0.3 ? '#3f7a40' : r < 0.6 ? '#478a45' : r < 0.94 ? '#3a713d' : '#2f5f3a'; }),
  dirt: tile((x, y) => { const r = rand(); const band = y < 5 ? 1 : 0; return band ? pick(['#3c6b3a', '#356238', '#2c5433']) : r < 0.08 ? '#8a6a4a' : r < 0.5 ? '#5d4433' : r < 0.9 ? '#52392c' : '#3f2b24'; }),
  rock: tile((x, y) => { const s = (Math.sin(x * 0.9 + Math.floor(y / 6) * 2.1) + 1) / 2; const r = rand() * 0.5 + s * 0.5; return (y % 6 === 0 && rand() < 0.7) ? '#3a3340' : r < 0.25 ? '#4a4252' : r < 0.6 ? '#5d5464' : r < 0.9 ? '#6f6675' : '#857b88'; }),
  brick: (() => { const shades = {}; return tile((x, y) => {
    const row = Math.floor(y / 8), bx = (x + (row % 2) * 8) % 32, col = Math.floor(bx / 16);
    if (y % 8 === 0 || bx % 16 === 0) return '#38333d';
    const k = row + '_' + col; shades[k] ??= pick(['#75707c', '#6a6571', '#827c87', '#5f5a67']);
    return rand() < 0.1 ? '#8d8792' : (y % 8 === 7 ? '#55505c' : shades[k]);
  }); })(),
  wood: tile((x, y) => (x % 8 === 0 ? '#3b2618' : rand() < 0.12 ? '#8a5c36' : rand() < 0.5 ? '#6e4729' : '#623e24')),
  plank: tile((x, y) => (y % 8 === 0 ? '#3b2618' : rand() < 0.12 ? '#9a6b40' : rand() < 0.5 ? '#7c5230' : '#6f482a')),
  metal: tile((x, y) => (rand() < 0.08 ? '#5c6070' : rand() < 0.5 ? '#343744' : '#2b2e3a')),
  cloth: tile((x, y) => { const s = Math.floor(x / 8) % 2; const d = rand() < 0.15; return s ? (d ? '#a23c3c' : '#b84a44') : (d ? '#d9cdb0' : '#e8dec4'); }),
  roof: tile((x, y) => { const row = Math.floor(y / 6); const bx = (x + (row % 2) * 4) % 8; return y % 6 === 0 || bx === 0 ? '#2a2f52' : rand() < 0.15 ? '#5a66a0' : '#454f86'; }),
};
// path with ragged transparent edges, tiles along x
T.path = canvasTex(32, 48, (g) => {
  for (let x = 0; x < 32; x++) {
    const top = 2 + Math.floor(rand() * 4), bot = 45 - Math.floor(rand() * 4);
    for (let y = top; y <= bot; y++) {
      const r = rand();
      g.fillStyle = (y - top < 2 || bot - y < 2) ? '#6d5a43' : r < 0.07 ? '#c2ab84' : r < 0.14 ? '#7a654b' : r < 0.6 ? '#a08a67' : '#94805f';
      g.fillRect(x, y, 1, 1);
    }
  }
}, { repeat: true });

const lam = (map, extra = {}) => new THREE.MeshLambertMaterial({ map, ...extra });
const M = {};
for (const k of ['grass', 'dirt', 'rock', 'brick', 'wood', 'plank', 'metal', 'cloth', 'roof']) M[k] = lam(T[k]);
const flat = (hex) => new THREE.MeshLambertMaterial({ color: hex });
/** unlit colour pushed past 1.0 so the bloom pass picks it up */
const glow = (hex, k = 2.5, extra = {}) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), fog: false, ...extra });

/* ---------- geometry helpers ---------- */
function box(parent, w, h, d, mat, x = 0, y = 0, z = 0) {
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const k = f * 4 + i; uv.setXY(k, uv.getX(k) * dims[f][0], uv.getY(k) * dims[f][1]); }
  const m = new THREE.Mesh(g, mat); m.position.set(x, y + h / 2, z);
  m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}
/** upright pixel sprite standing on y */
function sprite(parent, tex, w, h, x, y, z, { lit = true, glowK = 0, shadow = true } = {}) {
  const mat = glowK
    ? new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, color: new THREE.Color(0xffffff).multiplyScalar(glowK), fog: false })
    : new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y + h / 2, z);
  if (shadow && !glowK) { m.castShadow = true; m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 }); }
  parent.add(m); return m;
}
function pointLight(parent, hex, intensity, dist, x, y, z) {
  const l = new THREE.PointLight(hex, intensity, dist, 1.6); l.position.set(x, y, z); parent.add(l); return l;
}

/* ---------- pixel sprites ---------- */
function blobSprite(W, H, circles, pal, trunk) {
  const r = mulberry(W * 31 + circles.length * 7 + Math.floor(circles[0].x * 13));
  return canvasTex(W, H, (g) => {
    if (trunk) for (let y = trunk.y; y < H; y++) { const flare = y > H - 4 ? 1 : 0; for (let x = trunk.x - flare; x < trunk.x + trunk.w + flare; x++) { g.fillStyle = x === trunk.x - flare ? '#7a573a' : x >= trunk.x + trunk.w - 2 ? '#2e1e17' : '#553a29'; g.fillRect(x, y, 1, 1); } }
    const lum = (x, y) => { let best = -9; for (const c of circles) { const dx = x - c.x, dy = y - c.y, q = (dx * dx + dy * dy) / (c.r * c.r); if (q < 1) best = Math.max(best, (-dx - dy * 1.4) / c.r / 1.7 + (1 - q) * 0.2); } return best; };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const l = lum(x, y); if (l === -9) continue;
      const edge = lum(x + 1, y) === -9 || lum(x - 1, y) === -9 || lum(x, y + 1) === -9 || lum(x, y - 1) === -9;
      const t = l + (r() - 0.5) * 0.42;
      g.fillStyle = pal[edge ? 0 : t < -0.3 ? 1 : t < 0.1 ? 2 : t < 0.45 ? 3 : 4]; g.fillRect(x, y, 1, 1);
    }
  });
}
const LEAF = [
  ['#16302b', '#1f4a38', '#2c6a43', '#3f8a4c', '#74b85e'],
  ['#142a33', '#1c4446', '#27665a', '#39876a', '#6dbd8c'],
  ['#3a1a1c', '#6e2a22', '#a8452a', '#d0702f', '#f0b04e'],
  ['#3b2413', '#7a4a17', '#b47a1e', '#dba42e', '#f6dc6a'],
];
function makeTree(seed, palIdx) {
  const r = mulberry(seed), cs = [];
  for (let i = 0; i < 9; i++) cs.push({ x: 32 + (r() - 0.5) * 34, y: 30 + (r() - 0.5) * 26, r: 9 + r() * 7 });
  cs.push({ x: 32, y: 34, r: 15 });
  return blobSprite(64, 88, cs, LEAF[palIdx], { x: 29, y: 44, w: 6 });
}
function makeBush(seed, palIdx) {
  const r = mulberry(seed), cs = [];
  for (let i = 0; i < 5; i++) cs.push({ x: 8 + r() * 24, y: 15 + r() * 4, r: 6 + r() * 4 });
  return blobSprite(40, 24, cs, LEAF[palIdx]);
}
function makeFlame() {
  const F = 4, W = 16, H = 20, r = mulberry(99);
  const t = canvasTex(W * F, H, (g) => {
    for (let f = 0; f < F; f++) for (let y = 0; y < H; y++) {
      const k = y / (H - 1), half = Math.sin(Math.pow(k, 0.7) * Math.PI) * 5.2 * (0.55 + k * 0.6) + (r() - 0.5) * 1.6;
      const cx = 8 + Math.sin(f * 1.7 + y * 0.5) * (1 - k) * 2.2;
      for (let x = 0; x < W; x++) { const d = Math.abs(x + 0.5 - cx) / Math.max(half, 0.01); if (d > 1) continue; g.fillStyle = d < 0.35 && k > 0.45 ? '#fff3b8' : d < 0.7 && k > 0.25 ? '#ffc04a' : k < 0.3 ? '#d8492a' : '#f5822e'; g.fillRect(f * W + x, y, 1, 1); }
    }
  });
  t.repeat.set(1 / F, 1); return t;
}
const S = {
  tuft: ascii(['..g..g..', 'g.g.gG.g', 'gGg.gGgG', '.GgGgGg.', '.GGgGGG.', '..GGGG..'], { g: '#5fa552', G: '#2f6a3c' }),
  flowerA: ascii(['.w.w.', 'wwyww', '.w.w.', '..g..', '.gg..', '..g..'], { w: '#f3ead8', y: '#f2c14e', g: '#3d7d44' }),
  flowerB: ascii(['.p.p.', 'ppypp', '.p.p.', '..g..', '..gg.', '..g..'], { p: '#c58ad8', y: '#f6e27a', g: '#3d7d44' }),
  jelly: ascii(['..ooooo..', '.oOOOOOo.', 'oOwwOOOOo', 'oOwOOOOOo', 'oOOOOOOOo', '.ooooooo.', '.o.o.o.o.', '.o.o.o.o.', 'o..o.o..o', '...o.o...', '..o...o..'], { o: '#58d6e8', O: '#b9f6ff', w: '#ffffff' }),
  sword: ascii(['..w..', '.wyw.', '.wyw.', '.wyw.', '.wyw.', '.wyw.', '.wyw.', '.wyw.', '.wyw.', '.wyw.', 'ooooo', '..b..', '..b..', '.bbb.'], { w: '#ffd08a', y: '#fff6d0', o: '#c9853a', b: '#6b4a2c' }),
  bomb: ascii(['......y..', '.....o...', '....k....', '..kkkkk..', '.kkKkkkk.', 'kkKWkkkkk', 'kkKkkkkkk', 'kkkkkkkkk', '.kkkkkkk.', '..kkkkk..'], { k: '#23232e', K: '#4b4d60', W: '#9a9cb0', o: '#b9773a', y: '#ffd95a' }),
  letter: ascii(['wwwwwwwww', 'wrwwwwwrw', 'wwrwwwrww', 'wwwrrrwww', 'wwwwwwwww', 'wwwwwwwww'], { w: '#f3ead8', r: '#b84a44' }),
  flag: ascii(['rrrrrrr.', 'rryrrrrr', 'rrrrrrr.', 'rrrrr...'], { r: '#c8483f', y: '#f2c14e' }),
};
const flameTex = makeFlame();

/* ---------- reusable props ---------- */
function flame(parent, updaters, x, y, z, size = 0.8) {
  const tex = flameTex.clone(); tex.needsUpdate = true;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size * 1.25), new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, color: new THREE.Color(0xffffff).multiplyScalar(2.6), fog: false }));
  m.position.set(x, y + size * 0.62, z); parent.add(m);
  const ph = rand() * 9;
  updaters.push((t) => { tex.offset.x = Math.floor((t * 9 + ph) % 4) / 4; });
  return m;
}
function lantern(parent, updaters, x, z, withLight) {
  box(parent, 0.14, 2.3, 0.14, M.wood, x, 0, z);
  box(parent, 0.7, 0.1, 0.1, M.wood, x + 0.3, 2.2, z);
  box(parent, 0.34, 0.08, 0.34, M.metal, x + 0.55, 2.02, z);
  const lamp = box(parent, 0.26, 0.34, 0.26, glow('#ffb656', 3.2), x + 0.55, 1.68, z); lamp.castShadow = false;
  box(parent, 0.34, 0.06, 0.34, M.metal, x + 0.55, 1.62, z);
  if (withLight) { const l = pointLight(parent, 0xffa64d, 16, 11, x + 0.55, 1.8, z + 0.5); const ph = rand() * 9; updaters.push((t) => { l.intensity = 16 + Math.sin(t * 7 + ph) * 1.2 + Math.sin(t * 13.3 + ph) * 0.8; }); }
}

/* ---------- landmarks: one per portfolio entry ---------- */
const BUILD = {
  about(g, up) { // traveller's camp
    const tent = new THREE.Mesh(new THREE.ConeGeometry(1.75, 2.1, 4, 1), lam((() => { const t = T.cloth.clone(); t.repeat.set(5, 2); t.needsUpdate = true; return t; })())); tent.rotation.y = Math.PI / 4; tent.position.set(-0.9, 1.05, -1.2); tent.castShadow = tent.receiveShadow = true;
    g.add(tent);
    box(g, 0.14, 0.14, 0.9, M.wood, 0.95, 0.02, 0.1).rotation.y = 0.6;
    box(g, 0.14, 0.14, 0.9, M.wood, 0.95, 0.1, 0.1).rotation.y = -0.7;
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; box(g, 0.2, 0.14, 0.2, M.brick, 0.95 + Math.cos(a) * 0.5, 0, 0.1 + Math.sin(a) * 0.5); }
    flame(g, up, 0.95, 0.12, 0.12, 0.85);
    box(g, 1.1, 0.3, 0.34, M.wood, 2.0, 0, -0.6).rotation.y = -0.35;
    const l = pointLight(g, 0xff8a3c, 26, 12, 0.95, 1.0, 0.7);
    up.push((t) => { l.intensity = 26 + Math.sin(t * 9) * 3 + Math.sin(t * 15.7) * 2; });
    return { h: 2.6, embers: [0.95, 0.5, 0.12] };
  },
  'pixel-pet'(g, up, ctx) { // painter's easel showing the pet itself
    const a = box(g, 0.09, 2.2, 0.09, M.wood, -0.55, 0, -0.9); a.rotation.z = -0.13;
    const b = box(g, 0.09, 2.2, 0.09, M.wood, 0.55, 0, -0.9); b.rotation.z = 0.13;
    const c = box(g, 0.09, 2.1, 0.09, M.wood, 0, 0, -1.5); c.rotation.x = -0.3;
    box(g, 1.3, 0.08, 0.2, M.wood, 0, 0.72, -0.82);
    box(g, 1.2, 1.3, 0.07, flat('#efe6d2'), 0, 0.8, -0.86);
    const tex = ctx.petTex.clone(); tex.needsUpdate = true;
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.083), new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.5, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.35 }));
    pic.position.set(0, 1.47, -0.82); g.add(pic);
    const rows = [8, 3, 4, 6], lens = [6, 4, 5, 6];
    up.push((t) => { const k = Math.floor(t / 2.4) % rows.length, f = Math.floor(t * 6) % lens[k]; tex.offset.set(f / 8, 1 - (rows[k] + 1) / 9); });
    box(g, 0.5, 0.45, 0.5, M.plank, 1.25, 0, -0.5);
    [['#c8483f', 0], ['#f2c14e', 0.17], ['#4f8fd0', -0.17]].forEach(([col, dx]) => box(g, 0.13, 0.14, 0.13, flat(col), 1.25 + dx, 0.45, -0.5 + Math.abs(dx) * 0.6));
    return { h: 2.6 };
  },
  forge(g, up) {
    box(g, 1.9, 1.5, 1.4, M.brick, -0.5, 0, -1.4);
    box(g, 1.5, 0.5, 1.1, M.brick, -0.5, 1.5, -1.4);
    box(g, 0.6, 1.5, 0.6, M.brick, -0.9, 2.0, -1.6);
    const mouth = box(g, 0.9, 0.7, 0.1, glow('#ff7a2a', 3.4), -0.5, 0.3, -0.69); mouth.castShadow = false;
    up.push((t) => { mouth.material.color.setRGB(3.4 + Math.sin(t * 8) * 0.5, 1.3 + Math.sin(t * 11) * 0.2, 0.42); });
    box(g, 0.7, 0.2, 0.45, M.metal, 1.25, 0, -0.5);
    box(g, 0.34, 0.34, 0.3, M.metal, 1.25, 0.2, -0.5);
    box(g, 0.95, 0.24, 0.42, M.metal, 1.3, 0.54, -0.5);
    const sw = sprite(g, S.sword, 0.34, 0.95, 1.3, 0.78, -0.5, { glowK: 2.2 }); sw.rotation.z = -1.45; sw.position.y = 0.86;
    box(g, 0.5, 0.42, 0.5, M.plank, 2.2, 0, -1.1);
    const l = pointLight(g, 0xff7a2a, 30, 12, -0.3, 0.9, 0.2);
    up.push((t) => { l.intensity = 30 + Math.sin(t * 2.2) * 6 + Math.sin(t * 13) * 2; }); // breathing, like a bellows on the beat
    return { h: 3.7, embers: [-0.5, 0.6, -0.5] };
  },
  unmoored(g, up) { // the climbing tower, with an anchor line
    box(g, 2.0, 2.0, 1.6, M.brick, 0, 0, -1.6);
    box(g, 1.7, 1.8, 1.4, M.brick, 0, 2.0, -1.6);
    box(g, 1.4, 1.5, 1.2, M.brick, 0, 3.8, -1.6);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.25, 1.1, 4), lam(T.roof)); roof.rotation.y = Math.PI / 4; roof.position.set(0, 5.85, -1.6); roof.castShadow = true; g.add(roof);
    [[0, 1.1], [0.3, 2.9], [-0.25, 4.5]].forEach(([x, y]) => { const w = box(g, 0.3, 0.5, 0.06, glow('#ffc76a', 2.4), x, y, -0.79 + (y > 3.8 ? 0.2 : y > 2 ? 0.1 : 0)); w.castShadow = false; });
    box(g, 0.5, 0.9, 0.06, flat('#241a1c'), 0, 0, -0.79);
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 4.7, 5), flat('#c9b48a')); rope.position.set(1.55, 2.25, -0.75); rope.rotation.z = 0.42; g.add(rope);
    box(g, 0.18, 0.4, 0.18, M.metal, 2.5, 0, -0.75);
    const fl = sprite(g, S.flag, 0.7, 0.35, 0.36, 6.5, -1.6, { shadow: false });
    box(g, 0.05, 0.9, 0.05, M.wood, 0, 6.2, -1.6);
    up.push((t) => { fl.scale.x = 1 + Math.sin(t * 5) * 0.07; });
    return { h: 6.9 };
  },
  'mana-mingle'(g, up) { // rune circle and a floating mana crystal
    const ring = canvasTex(64, 64, (c) => { c.strokeStyle = '#b9a6ff'; c.lineWidth = 2; c.beginPath(); c.arc(32, 32, 28, 0, 7); c.stroke(); c.lineWidth = 1; c.beginPath(); c.arc(32, 32, 20, 0, 7); c.stroke(); c.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, b = a + Math.PI * 2 / 3; c.moveTo(32 + Math.cos(a) * 20, 32 + Math.sin(a) * 20); c.lineTo(32 + Math.cos(b) * 20, 32 + Math.sin(b) * 20); } c.stroke(); });
    const circ = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), new THREE.MeshBasicMaterial({ map: ring, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: new THREE.Color('#8f7bff').multiplyScalar(2.2), fog: false }));
    circ.rotation.x = -Math.PI / 2; circ.position.set(0, 0.03, -1.1); g.add(circ);
    const cry = new THREE.Mesh(new THREE.OctahedronGeometry(0.42), new THREE.MeshLambertMaterial({ color: 0x8f7bff, emissive: 0x6a4dff, emissiveIntensity: 2.2, flatShading: true }));
    cry.scale.y = 1.7; cry.position.set(0, 1.7, -1.1); g.add(cry);
    const orbs = [0, 1, 2].map((i) => { const o = new THREE.Mesh(new THREE.OctahedronGeometry(0.1), glow(i === 1 ? '#ff8ad0' : '#7fd4ff', 3)); g.add(o); return o; });
    for (let i = 0; i < 5; i++) { const a = Math.PI * (0.1 + i * 0.2); const h = 0.7 + rand() * 0.9; box(g, 0.34, h, 0.3, M.rock, Math.cos(a) * 1.75, 0, -1.1 - Math.sin(a) * 1.3).rotation.y = rand(); }
    const l = pointLight(g, 0x8f7bff, 22, 11, 0, 1.6, -0.3);
    up.push((t) => {
      cry.rotation.y = t * 0.8; cry.position.y = 1.7 + Math.sin(t * 1.4) * 0.14; circ.rotation.z = t * 0.2; l.intensity = 22 + Math.sin(t * 1.4) * 5;
      orbs.forEach((o, i) => { const a = t * 1.3 + i * 2.094; o.position.set(Math.cos(a) * 0.95, 1.5 + Math.sin(t * 2 + i) * 0.25, -1.1 + Math.sin(a) * 0.95); });
    });
    return { h: 3.1 };
  },
  'rising-ground'(g, up) { // destructible voxel hill, mid-explosion
    const mats = [M.dirt, M.grass, M.rock], s = 0.5, heights = [[1, 2, 3, 2, 1], [2, 3, 4, 3, 1], [1, 3, 5, 4, 2], [1, 2, 3, 2, 1]];
    heights.forEach((row, zi) => row.forEach((h, xi) => { for (let y = 0; y < h; y++) {
      if ((xi === 3 && zi <= 1 && y >= 1) || (xi === 4 && zi <= 2 && y >= 1)) continue; // the crater
      box(g, s, s, s, y === h - 1 ? mats[1] : (y + xi) % 3 === 0 ? mats[2] : mats[0], -1.2 + xi * s, y * s, -2.3 + zi * s);
    } }));
    const debris = [[0.9, 1.5, -1.0], [1.5, 2.3, -1.4], [1.9, 1.2, -0.7], [1.2, 3.0, -1.8], [2.3, 2.0, -1.2]].map(([x, y, z], i) => { const m = box(g, 0.32, 0.32, 0.32, i % 2 ? M.dirt : M.rock, x, y, z); m.userData = { y, ph: i * 1.3 }; return m; });
    const bomb = sprite(g, S.bomb, 0.56, 0.62, 1.6, 0, -0.3);
    const spark = new THREE.Mesh(new THREE.OctahedronGeometry(0.09), glow('#ffd95a', 4)); spark.position.set(1.74, 0.63, -0.29); g.add(spark);
    const l = pointLight(g, 0xffb040, 6, 6, 1.6, 0.9, 0.2);
    up.push((t) => { debris.forEach((m) => { m.position.y = m.userData.y + Math.sin(t * 1.1 + m.userData.ph) * 0.18; m.rotation.x = t * 0.5 + m.userData.ph; m.rotation.y = t * 0.37; }); const k = 0.6 + Math.abs(Math.sin(t * 6)) * 0.8; spark.scale.setScalar(k); l.intensity = 4 + k * 4; });
    return { h: 3.4 };
  },
  'exit-code'(g, up) { // a terminal that should not be out here
    box(g, 1.9, 0.1, 0.9, M.plank, 0, 0.85, -1.1);
    [[-0.85, -0.75], [0.85, -0.75], [-0.85, -1.45], [0.85, -1.45]].forEach(([x, z]) => box(g, 0.1, 0.85, 0.1, M.wood, x, 0, z));
    box(g, 1.0, 0.82, 0.7, flat('#3b3d4c'), -0.25, 0.95, -1.15);
    const scr = canvasTex(40, 30, (c) => { c.fillStyle = '#04140a'; c.fillRect(0, 0, 40, 30); c.fillStyle = '#3dff8a'; c.font = 'bold 8px monospace'; c.fillText('> run', 3, 9); c.fillText('EXIT', 3, 18); c.fillText('CODE:1', 3, 27); });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.62), new THREE.MeshBasicMaterial({ map: scr, color: new THREE.Color(0xffffff).multiplyScalar(1.9), fog: false }));
    screen.position.set(-0.25, 1.37, -0.79); g.add(screen);
    box(g, 0.6, 0.05, 0.25, flat('#2a2c38'), -0.25, 0.95, -0.72);
    box(g, 0.6, 1.9, 0.7, M.metal, 1.5, 0, -1.3);
    const leds = [0, 1, 2, 3, 4].map((i) => { const m = box(g, 0.07, 0.07, 0.03, glow(i % 2 ? '#3dff8a' : '#ff4d5e', 3), 1.34 + (i % 2) * 0.16, 0.4 + i * 0.3, -0.94); m.castShadow = false; return m; });
    const l = pointLight(g, 0x3dff8a, 12, 9, -0.25, 1.4, 0.2);
    up.push((t) => { const fl = Math.sin(t * 31) > 0.96 ? 0.5 : 1; screen.material.color.setScalar(1.9 * fl); l.intensity = 12 * fl; leds.forEach((m, i) => { m.visible = Math.sin(t * (3 + i * 1.7) + i) > -0.3; }); });
    return { h: 2.5 };
  },
  'env-secrets'(g, up) { // a pond being restored, glowing jellyfish above it
    const pond = new THREE.Mesh(new THREE.CircleGeometry(1.9, 20), new THREE.MeshLambertMaterial({ color: 0x1d6f86, emissive: 0x1aa7b8, emissiveIntensity: 0.6 }));
    pond.rotation.x = -Math.PI / 2; pond.scale.y = 0.62; pond.position.set(0, 0.03, -1.3); pond.receiveShadow = true; g.add(pond);
    for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2 + rand() * 0.2; const s = 0.22 + rand() * 0.22; box(g, s, s * 0.7, s, M.rock, Math.cos(a) * 1.95, 0, -1.3 + Math.sin(a) * 1.2).rotation.y = rand() * 3; }
    const js = [[-0.8, 1.5, -1.5, 0.62], [0.3, 2.1, -1.8, 0.8], [1.0, 1.3, -1.1, 0.5]].map(([x, y, z, s], i) => { const m = sprite(g, S.jelly, s, s * 1.22, x, y, z, { glowK: 1.9 }); m.userData = { y: y + s * 0.6, ph: i * 2.1, x }; return m; });
    const rod = box(g, 0.05, 2.4, 0.05, M.wood, 2.1, 0, -0.6); rod.rotation.z = 0.75; rod.position.y = 0.9;
    const line = box(g, 0.015, 1.5, 0.015, flat('#e8dec4'), 1.27, 0.25, -0.6); line.castShadow = false;
    const l = pointLight(g, 0x4de3f0, 18, 10, 0, 1.5, -0.4);
    up.push((t) => { js.forEach((m) => { m.position.y = m.userData.y + Math.sin(t * 1.2 + m.userData.ph) * 0.2; m.position.x = m.userData.x + Math.sin(t * 0.5 + m.userData.ph) * 0.15; m.scale.x = 1 + Math.sin(t * 2.4 + m.userData.ph) * 0.08; }); pond.material.emissiveIntensity = 0.6 + Math.sin(t * 1.2) * 0.15; });
    return { h: 3.4 };
  },
  'scene-gen'(g, up) { // hologram table assembling a scene from primitives
    box(g, 1.7, 0.5, 1.3, M.brick, 0, 0, -1.2);
    box(g, 1.3, 0.14, 1.0, M.metal, 0, 0.5, -1.2);
    const grid = new THREE.GridHelper(1.6, 8, 0x6fe8ff, 0x6fe8ff); grid.material = new THREE.LineBasicMaterial({ color: new THREE.Color('#58d6ff').multiplyScalar(1.6), transparent: true, opacity: 0.8, fog: false }); grid.position.set(0, 0.72, -1.2); g.add(grid);
    const wire = (geo, x, y, z, col = '#7fe9ff') => { const m = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: new THREE.Color(col).multiplyScalar(2.4), fog: false })); m.position.set(x, y, z); g.add(m); return m; };
    const shapes = [wire(new THREE.BoxGeometry(0.5, 0.5, 0.5), -0.45, 1.2, -1.2), wire(new THREE.ConeGeometry(0.3, 0.6, 5), 0.42, 1.25, -1.0, '#ffd27a'), wire(new THREE.IcosahedronGeometry(0.32), 0.05, 2.0, -1.3, '#c9a6ff')];
    box(g, 0.45, 1.2, 0.45, M.metal, -1.5, 0, -1.2);
    const eye = box(g, 0.2, 0.2, 0.06, glow('#58d6ff', 3), -1.5, 0.8, -0.96); eye.castShadow = false;
    const l = pointLight(g, 0x58d6ff, 16, 10, 0, 1.6, -0.2);
    up.push((t) => { shapes.forEach((m, i) => { m.rotation.y = t * (0.6 + i * 0.25); m.rotation.x = t * 0.3 * (i - 1); m.position.y += Math.sin(t * 1.5 + i * 2) * 0.0015; }); grid.material.opacity = 0.55 + Math.sin(t * 3) * 0.2; });
    return { h: 2.9 };
  },
  contact(g, up) { // mailbox and notice board at the end of the road
    box(g, 0.14, 1.1, 0.14, M.wood, -1.0, 0, -0.8);
    box(g, 0.55, 0.42, 0.75, flat('#b84a44'), -1.0, 1.1, -0.8);
    box(g, 0.06, 0.4, 0.06, flat('#f2c14e'), -0.68, 1.3, -0.6);
    box(g, 0.12, 1.9, 0.12, M.wood, 0.3, 0, -1.3); box(g, 0.12, 1.9, 0.12, M.wood, 2.0, 0, -1.3);
    box(g, 2.0, 1.1, 0.1, M.plank, 1.15, 0.75, -1.3);
    box(g, 2.2, 0.12, 0.4, M.roof, 1.15, 1.9, -1.3);
    [[0.65, 1.3, '#efe6d2'], [1.2, 1.15, '#e8d9a8'], [1.7, 1.35, '#efe6d2'], [0.9, 0.9, '#d9cdb0']].forEach(([x, y, col]) => { const p = box(g, 0.36, 0.44, 0.02, flat(col), x, y, -1.24); p.rotation.z = (rand() - 0.5) * 0.25; p.castShadow = false; });
    const let1 = sprite(g, S.letter, 0.5, 0.33, -1.0, 2.0, -0.8, { glowK: 1.25 });
    up.push((t) => { let1.position.y = 2.15 + Math.sin(t * 1.8) * 0.12; let1.rotation.z = Math.sin(t * 1.1) * 0.12; });
    return { h: 2.8 };
  },
};

export const STATION_IDS = ['about', 'pixel-pet', 'forge', 'unmoored', 'mana-mingle', 'rising-ground', 'exit-code', 'env-secrets', 'scene-gen', 'contact'];
export const BOUNDS = { x0: -21.5, x1: 30.5, z0: 0.45, z1: 4.7 };

export function buildWorld(scene, petTex) {
  const updaters = [];
  const X0 = -27, X1 = 36, CX = (X0 + X1) / 2, LEN = X1 - X0;

  /* sky, moon, far ridges */
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(420, 130), new THREE.MeshBasicMaterial({ fog: false, map: canvasTex(64, 256, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 256);
    [[0, '#0b0f2a'], [0.35, '#1a1b47'], [0.58, '#3a2a63'], [0.72, '#7a3f6e'], [0.8, '#c8646a'], [0.86, '#f0a070'], [1, '#f6c98a']].forEach(([s, c]) => gr.addColorStop(s, c));
    g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
  }) }));
  sky.material.map.magFilter = THREE.LinearFilter; sky.position.set(CX, 26, -90); scene.add(sky);
  const starGeo = new THREE.BufferGeometry(), sp = [];
  for (let i = 0; i < 260; i++) sp.push(CX + (rand() - 0.5) * 260, 22 + rand() * 60, -88);
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: new THREE.Color(0xdfe6ff).multiplyScalar(1.6), size: 2.2, sizeAttenuation: false, fog: false })));
  const moon = new THREE.Mesh(new THREE.CircleGeometry(4.2, 24), glow('#fff1cf', 2.6)); moon.position.set(CX + 30, 46, -87); scene.add(moon);
  const ridge = (z, y, h, col, seed) => { const r = mulberry(seed); const tex = canvasTex(256, 48, (g) => { g.fillStyle = col; for (let x = 0; x < 256; x++) { const hh = 14 + Math.sin(x * 0.045 + seed) * 9 + Math.sin(x * 0.13 + seed * 2) * 5 + Math.sin(x * 0.31) * 2 + r() * 1.5; g.fillRect(x, 48 - hh, 1, hh); } }); const m = new THREE.Mesh(new THREE.PlaneGeometry(300, h), new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, fog: false })); m.position.set(CX, y, z); scene.add(m); };
  ridge(-80, 9, 40, '#5a3a66', 3); ridge(-62, 5, 30, '#33284f', 11); ridge(-44, 3, 22, '#1d1b3a', 23);

  /* the slab: a cut-away block of land, like a model on a table */
  const slab = box(scene, LEN, 4, 12, [M.dirt, M.dirt, M.grass, M.dirt, M.dirt, M.dirt], CX, -4, 0.2); slab.castShadow = false;
  const terrace = box(scene, LEN, 2.4, 9, [M.rock, M.rock, M.grass, M.rock, M.rock, M.rock], CX, 0, -10.3); terrace.castShadow = false;
  const pathTex = T.path; pathTex.repeat.set(LEN, 1);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(LEN, 3), new THREE.MeshLambertMaterial({ map: pathTex, alphaTest: 0.5 }));
  path.rotation.x = -Math.PI / 2; path.position.set(CX, 0.012, 1.7); path.receiveShadow = true; scene.add(path);

  /* water all around */
  const water = new THREE.Mesh(new THREE.PlaneGeometry(500, 160), new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 } }, fog: false,
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float time; varying vec3 vW;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
      void main(){
        vec2 p = floor(vW.xz * vec2(8.0, 16.0)) / vec2(8.0, 16.0);
        float w = sin(p.x * 1.3 + time * 0.8 + sin(p.y * 2.0 + time * 0.5) * 1.5) * 0.5 + 0.5;
        float sp = step(0.93, w) * step(0.55, h(floor(p * vec2(2.0, 8.0)) + floor(time * 1.5)));
        float far = smoothstep(8.0, -70.0, vW.z);
        vec3 c = mix(vec3(0.035, 0.07, 0.16), vec3(0.42, 0.2, 0.28), far * far);
        c += w * 0.02 + sp * mix(vec3(0.05, 0.09, 0.16), vec3(1.3, 0.75, 0.5), far);
        gl_FragColor = vec4(c, 1.0);
      }`,
  }));
  water.rotation.x = -Math.PI / 2; water.position.set(CX, -1.3, -10); scene.add(water);
  updaters.push((t) => { water.material.uniforms.time.value = t; });

  /* vegetation */
  const trees = [0, 1, 2, 3, 4, 5, 6].map((i) => makeTree(100 + i * 17, [0, 1, 0, 2, 1, 3, 0][i]));
  for (let x = X0 + 1; x < X1 - 1; x += 1.6 + rand() * 1.6) { const s = 4.2 + rand() * 2.4; sprite(scene, pick(trees), s * 0.727, s, x, 2.4, -6.3 - rand() * 2.2); }
  for (let x = X0 + 2; x < X1 - 2; x += 2.2 + rand() * 2) { const s = 5.5 + rand() * 2.5; sprite(scene, pick(trees), s * 0.727, s, x, 2.4, -10 - rand() * 3); }
  STATION_IDS.forEach((_, i) => { const x = -18 + i * 5 + 2.5; if (i < 9) { const s = 3.6 + rand() * 1.2; sprite(scene, pick(trees), s * 0.727, s, x + (rand() - 0.5), 0, -3.4 - rand() * 1.4); } });
  const bushes = [0, 1, 2].map((i) => makeBush(50 + i * 9, [0, 1, 2][i]));
  for (let x = X0 + 1; x < X1 - 1; x += 1.3 + rand() * 2.4) sprite(scene, pick(bushes), 1.5, 0.9, x, 0, 5.75 + rand() * 0.3);
  for (let x = X0 + 1; x < X1 - 1; x += 2 + rand() * 3) sprite(scene, pick(bushes), 1.7, 1.02, x, 0, -5.2 - rand() * 0.4);
  const scatter = (tex, w, h, n, zr) => { for (let i = 0; i < n; i++) { const z = zr(); sprite(scene, tex, w, h, X0 + 1 + rand() * (LEN - 2), z < -5.8 ? 2.4 : 0, z, { shadow: false }); } };
  const offPath = () => { const r = rand(); return r < 0.4 ? -0.3 - rand() * 4.4 : r < 0.85 ? 3.4 + rand() * 2.2 : -6 - rand() * 2; };
  scatter(S.tuft, 0.34, 0.26, 240, offPath); scatter(S.flowerA, 0.2, 0.24, 46, offPath); scatter(S.flowerB, 0.2, 0.24, 40, offPath);

  /* lanterns between landmarks */
  [-15.5, -10.5, -5.5, -0.5, 4.5, 9.5, 14.5, 19.5, 24.5].forEach((x, i) => lantern(scene, updaters, x, -0.35, i % 2 === 0));

  /* landmarks */
  const emberSpots = [];
  const stations = STATION_IDS.map((id, i) => {
    const g = new THREE.Group(); const x = -18 + i * 5; g.position.set(x, 0, 0); scene.add(g);
    const info = BUILD[id](g, updaters, { petTex });
    if (info.embers) emberSpots.push([x + info.embers[0], info.embers[1], info.embers[2]]);
    const marker = new THREE.Mesh(new THREE.OctahedronGeometry(0.17), glow('#ffd27a', 2.6)); marker.scale.y = 1.5; marker.position.set(0, info.h + 0.5, -1.0); g.add(marker);
    const hit = new THREE.Mesh(new THREE.BoxGeometry(3.6, info.h + 0.8, 2.6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.set(0.3, (info.h + 0.8) / 2, -1.0); hit.userData.index = i; g.add(hit);
    updaters.push((t) => { marker.position.y = info.h + 0.5 + Math.sin(t * 2.2 + i) * 0.12; marker.rotation.y = t * 1.6 + i; });
    return { id, index: i, x, stand: new THREE.Vector3(x + 0.3, 0, 1.25), top: info.h, marker, hit, visited: false };
  });

  /* fireflies + embers */
  const P = [], PH = [], K = [];
  for (let i = 0; i < 150; i++) { P.push(X0 + rand() * LEN, 0.4 + rand() * 3.2, -5 + rand() * 11); PH.push(rand() * 100); K.push(0); }
  emberSpots.forEach((s) => { for (let i = 0; i < 16; i++) { P.push(s[0] + (rand() - 0.5) * 0.5, s[1], s[2] + (rand() - 0.5) * 0.4); PH.push(rand() * 100); K.push(1); } });
  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); pg.setAttribute('ph', new THREE.Float32BufferAttribute(PH, 1)); pg.setAttribute('kind', new THREE.Float32BufferAttribute(K, 1));
  const motes = new THREE.Points(pg, new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, scale: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float ph; attribute float kind; uniform float time; uniform float scale; varying float vA; varying float vK;
      void main(){ vec3 p = position; vK = kind;
        if (kind < 0.5) { p.x += sin(time * 0.31 + ph) * 0.9; p.y += sin(time * 0.53 + ph * 1.7) * 0.45; p.z += cos(time * 0.27 + ph) * 0.6; vA = smoothstep(0.2, 1.0, sin(time * 1.3 + ph * 3.0)); }
        else { float k = fract(time * 0.33 + ph); p.y += k * 2.6; p.x += sin(k * 9.0 + ph) * 0.25; vA = 1.0 - k; }
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = scale * (kind < 0.5 ? 3.4 : 2.6) / -mv.z; }`,
    fragmentShader: `varying float vA; varying float vK; void main(){ vec2 d = gl_PointCoord - 0.5; if (max(abs(d.x), abs(d.y)) > 0.36) discard; vec3 c = vK < 0.5 ? vec3(1.6, 2.2, 0.7) : vec3(3.0, 1.2, 0.3); gl_FragColor = vec4(c * vA, 1.0); }`,
  }));
  motes.frustumCulled = false; scene.add(motes);
  updaters.push((t) => { motes.material.uniforms.time.value = t; });

  /* lights */
  scene.add(new THREE.HemisphereLight(0x8fa2ff, 0x40304c, 1.25));
  const sun = new THREE.DirectionalLight(0xa9c2ff, 1.5);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 12, bottom: -10, near: 1, far: 50 });
  sun.shadow.bias = -0.0015; sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);
  const dusk = new THREE.DirectionalLight(0xff9a6a, 0.55); dusk.position.set(6, 3, -10); scene.add(dusk); // warm rim from the horizon

  return { stations, updaters, sun, motes, hits: stations.map((s) => s.hit) };
}
