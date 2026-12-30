/** Chapter 6: parts used by several of its scenes. Ships, wharves, town houses, crowds, flags and small boats, all made in code. */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, citizen, dark, gable, hash, paint, person, tex } from '../../journey/kit.js';

/* ---------- places on the bank ---------- */
/** at(s, off): a point on the land (off > 0: right bank). wat(s, lat): a point on the water, lat from the middle. */
export const tools = ({ r, X, Y }) => ({
  at: (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; },
  wat: (s, lat) => [r.c(s) + lat, 0, -s],
});
/** Takes grass, reeds, bushes, rocks and trees away where gone(x, s) says so, so nothing grows through a wharf or a floor. */
export function mow(r, gone, keep = []) {
  const m = new THREE.Matrix4(), c = new THREE.Color();
  for (const q of r.chunks) {
    if (keep.includes(q.m.material)) continue; let n = 0;
    for (let i = 0; i < q.m.count; i++) { q.m.getMatrixAt(i, m); if (gone(m.elements[12], -m.elements[14])) continue; q.m.getColorAt(i, c); q.m.setMatrixAt(n, m); q.m.setColorAt(n, c); n++; }
    q.m.count = q.n = n; q.m.instanceMatrix.needsUpdate = true; if (q.m.instanceColor) q.m.instanceColor.needsUpdate = true;
  }
}
/** A flat strip that follows the river with a wall to the water: a stone or concrete quay, or a street. off0 is the water side. side: 1 right bank, -1 left. */
export function quay({ r, B }, { s0, s1, off0 = -1.2, off1 = 14, top = 1.5, face = '#8d8a86', colour = '#a8a49c', edge = '#c4beb2', side = 1, step = 2, slabs = 2.5 }) {
  const w = (s) => r.w(s), px = (s, o) => r.c(s) + side * (w(s) + o), wide = (off1 - off0) / Math.max(1, Math.round((off1 - off0) / slabs));
  const up = (a, b, c, d, k) => (side > 0 ? B.quad(a, b, c, d, k) : B.quad(b, a, d, c, k));
  for (let s = s0; s < s1; s += step) {
    const z = -s, y = -s - step;
    for (let o = off0; o < off1 - 0.01; o += wide) up([px(s, o), top, z], [px(s, o + wide), top, z], [px(s + step, o + wide), top, y], [px(s + step, o), top, y], dark(colour, 0.9 + hash(s, o) * 0.16));
    for (let i = 0; i < 3; i++) { const a = -0.5 + ((top + 0.5) * i) / 3, b = -0.5 + ((top + 0.5) * (i + 1)) / 3, x = px(s, off0), x2 = px(s + step, off0), k = dark(face, 0.84 + hash(s * 3, i) * 0.26); if (side > 0) B.quad([x, a, z], [x, b, z], [x2, b, y], [x2, a, y], k); else B.quad([x2, a, y], [x2, b, y], [x, b, z], [x, a, z], k); }
    up([px(s, off0 - 0.06), top + 0.14, z], [px(s, off0 + 0.5), top + 0.14, z], [px(s + step, off0 + 0.5), top + 0.14, y], [px(s + step, off0 - 0.06), top + 0.14, y], edge);
    const x = px(s, off0 - 0.06), x2 = px(s + step, off0 - 0.06); if (side > 0) B.quad([x, top - 0.1, z], [x, top + 0.14, z], [x2, top + 0.14, y], [x2, top - 0.1, y], dark(edge, 0.9)); else B.quad([x2, top - 0.1, y], [x2, top + 0.14, y], [x, top + 0.14, z], [x, top - 0.1, z], dark(edge, 0.9));
  }
}
/** A deck of planks on round posts. x0..x1 across the river, z0..z1 along it. */
export function wharf(B, x0, x1, z0, z1, top, { colour = '#9a8268', post = '#5a4636', gap = 0.62, posts = 3.2 } = {}) {
  const lo = Math.min(z0, z1), hi = Math.max(z0, z1), n = Math.max(1, Math.round((hi - lo) / (LITE ? gap * 1.8 : gap))), d = (hi - lo) / n;
  for (let i = 0; i < n; i++) B.box(x1 - x0, 0.14, d * 0.92, dark(colour, 0.84 + hash(i, x0) * 0.28), (x0 + x1) / 2, top - 0.14, lo + (i + 0.5) * d);
  B.box(0.2, 0.24, hi - lo, dark(colour, 0.6), x0 + 0.1, top - 0.38, (lo + hi) / 2);
  for (let x = x0 + 0.3; x <= x1; x += posts) for (let z = lo + 0.3; z <= hi; z += posts) B.rod([x, -1.6, z], [x, top - 0.14, z], 0.15, post, 0.13, 5);
}

/* ---------- people ---------- */
/** A person in the clothes of 1914 to 1948. kind: soldier, sailor, man, woman or child, on top of the look of citizen() in kit.js. up: an arm in the air. */
export function figure({ up, coat, beret, sailor, apron, bag, ...look }) {
  const c = citizen(look), g = c.getContext('2d'), p = (x, y, w, h, k) => { g.fillStyle = k; g.fillRect(x, y, w, h); }, lo = dark(look.top ?? '#35558a', 0.68), sk = look.skin ?? '#a8704a';
  if (coat) { p(9, 27, 13, 11, coat); p(18, 27, 4, 11, dark(coat, 0.7)); p(15, 16, 1, 22, dark(coat, 0.6)); p(8, 27, 1, 11, '#241a26'); p(22, 27, 1, 11, '#241a26'); }
  if (apron) { p(12, 20, 7, 16, apron); p(17, 20, 2, 16, dark(apron, 0.85)); }
  if (beret) { p(9, 1, 13, 3, beret); p(19, 3, 4, 2, beret); p(12, 1, 1, 1, '#e0b04a'); }
  if (sailor) { p(9, 1, 13, 3, '#f4f2ec'); p(9, 3, 13, 1, '#1a2340'); p(11, 14, 9, 3, '#2f4f86'); p(11, 16, 9, 1, '#f4f2ec'); }
  if (bag) { p(22, 24, 7, 12, '#241a26'); p(23, 25, 5, 10, bag); p(26, 25, 2, 10, dark(bag, 0.75)); }
  if (up) { g.clearRect(21, 15, 4, 15); p(21, 14, 1, 14, '#241a26'); p(21, 5, 6, 13, '#241a26'); p(22, 7, 4, 10, lo); p(20, 14, 4, 4, lo); p(22, 1, 5, 6, '#241a26'); p(23, 2, 3, 4, sk); }
  return c;
}
export const KHAKI = '#8a7446';
/** 1915: brown wool uniform with a peaked cap. No weapons are drawn on anyone in this chapter. */
export const soldier = (skin, more) => figure({ skin, top: KHAKI, low: '#7d683e', cap: '#7d683e', shoes: '#3a281a', stripe: '#5f4c2c', hair: '#2a1e1a', ...more });
export const lady = (o) => person({ long: true, trim: '#efe6d4', ...o });

/** One person as a flat picture that turns to the traveller, standing at a height of your choice. */
export function stand({ r, scene }, [x, y, z], canvas, size = 1.8) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size * 0.652, size), new THREE.MeshLambertMaterial({ map: tex(canvas), alphaTest: 0.5, side: THREE.DoubleSide }));
  const n = m.geometry.attributes.normal; for (let i = 0; i < 4; i++) n.setXYZ(i, 0, 0.5, 0.86);
  m.position.set(x, y + size / 2 - 0.05, z); m.castShadow = true; m.userData.y = m.position.y; scene.add(m); r.people.push(m); return m;
}
/** Many people from a few pictures, one draw for each picture. They face the point the traveller stops at and move up and down a little. list: [x, y, z, look, size]. */
export function crowd({ r, scene }, looks, list, [ex, ez], lively = 0.06) {
  const g = new THREE.PlaneGeometry(0.652, 1), n = g.attributes.normal; for (let i = 0; i < 4; i++) n.setXYZ(i, 0, 0.5, 0.86);
  const o = new THREE.Object3D(), groups = looks.map((c, k) => {
    const own = list.filter((e) => e[3] % looks.length === k); if (!own.length) return null;
    const m = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ map: tex(c), alphaTest: 0.5, side: THREE.DoubleSide }), own.length); m.castShadow = true; m.frustumCulled = false; scene.add(m); return { m, own };
  }).filter(Boolean);
  const place = (t) => { for (const { m, own } of groups) { own.forEach(([x, y, z, , size = 1.8], i) => { o.position.set(x, y + size / 2 - 0.05 + Math.max(0, Math.sin(t * 2.6 + x * 3 + z)) * lively, z); o.rotation.set(0, Math.atan2(ex - x, ez - z), 0); o.scale.setScalar(size); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; } };
  place(0); if (lively) r.updates.push(place);
}

/* ---------- flags of the time ---------- */
const jack = (p, x, y, w, h) => { // the Union Jack, as it looks at this size
  p(x, y, w, h, '#24356e'); const d = (k, t) => { for (let i = 0; i < w; i++) { const j = Math.round((i / (w - 1)) * (h - 1)); p(x + i, y + Math.max(0, j - (t >> 1)), 1, t, k); p(x + i, y + Math.max(0, h - 1 - j - (t >> 1)), 1, t, k); } }; d('#ffffff', 2);
  p(x + (w >> 1) - 2, y, 4, h, '#ffffff'); p(x, y + (h >> 1) - 1, w, 3, '#ffffff'); p(x + (w >> 1) - 1, y, 2, h, '#c4202c'); p(x, y + (h >> 1), w, 1, '#c4202c');
};
export const FLAGS = {
  dutch: () => paint(24, 16, (p) => { p(0, 0, 24, 16, '#f7f5ee'); p(0, 0, 24, 5, '#b8232f'); p(0, 11, 24, 5, '#23468c'); }),
  /** The Canadian flag at sea and of its forces abroad in 1945: red, a small Union Jack, and a shield. */
  ensign: () => paint(32, 18, (p) => { p(0, 0, 32, 18, '#c4202c'); jack(p, 0, 0, 16, 9); p(21, 5, 7, 8, '#e8c04a'); p(22, 5, 5, 5, '#24356e'); p(22, 10, 5, 2, '#f7f5ee'); p(23, 12, 3, 1, '#f7f5ee'); p(23, 10, 3, 2, '#3f7f46'); }),
  pennant: () => paint(12, 16, (p) => { p(0, 0, 12, 16, '#f08a24'); p(9, 0, 3, 16, '#d8741a'); }),
};
/** Flags that share one moving cloth. add(kind, x, y, z, w, h, turn): the pole end is at x, y, z, and the cloth hangs along +x before the turn. */
export function flags({ r, scene }) {
  const cloth = new THREE.PlaneGeometry(1, 1, 8, 2); cloth.translate(0.5, 0, 0); const p0 = cloth.attributes.position.array.slice(), mats = {};
  r.updates.push((t) => { const a = cloth.attributes.position; for (let i = 0; i < a.count; i++) { const q = p0[i * 3], u = q * 5 - t * 4.2; a.array[i * 3 + 2] = Math.sin(u) * 0.11 * q; a.array[i * 3 + 1] = p0[i * 3 + 1] - q * q * 0.1; } a.needsUpdate = true; cloth.computeVertexNormals(); });
  return (kind, x, y, z, w = 2, h = w * 0.62, turn = 0) => { const m = new THREE.Mesh(cloth, (mats[kind] ??= new THREE.MeshLambertMaterial({ map: tex(FLAGS[kind]()), side: THREE.DoubleSide }))); m.position.set(x, y, z); m.scale.set(w, h, 1); m.rotation.y = turn; m.frustumCulled = false; scene.add(m); return m; };
}

/* ---------- ships ---------- */
/**
 * A steamship along z, bow at -z, waterline at y = 0, as one shape. free: height of the side. bands: [height share, colour] up the side.
 * funnels: { z, h, r, colour, top }. masts: z values. house: { z0, z1, w, h, colour }. All z values are shares of half the length.
 */
export function steamer({ len, beam, free = 4, sheer = 1.4, colour = '#23262e', boot = '#7a2f2a', line, upper = '#efe9dc', deck = '#a08662', funnels = [], masts = [], house = [], holds = [], boats = 0, ports = 0, mast = 9, rails = true, vents = 0, lit }) {
  const b = new Bag(), G = lit && new Bag(), n = LITE ? 18 : 28, L = len / 2;
  const half = (t) => Math.max(0.03, beam / 2 * (t < 0 ? (1 - Math.abs(t) ** 2.7) ** 0.85 : (1 - t ** 5) ** 0.6)), top = (t) => free + sheer * Math.abs(t) ** 2.4 * (t < 0 ? 1 : 0.55);
  const lv = (t) => { const h = top(t); return [-0.9, 0.34, h * 0.52, h - 0.62, h]; };
  const pt = (t, k, q) => { const y = lv(t)[k], f = Math.min(1, Math.max(0, y / top(t))), pinch = t < 0 ? 1 - 0.42 * (1 - f) * Math.abs(t) ** 1.6 : 1 - 0.5 * (1 - f) * t ** 2.4; return [q * half(t) * pinch, y, t * L + (t < 0 ? 0.028 : -0.055) * len * (1 - f) * Math.abs(t) ** 7]; };
  const skin = [boot, colour, colour, line ?? colour];
  for (let i = 0; i < n; i++) { const a = -1 + (2 * i) / n, c = -1 + (2 * (i + 1)) / n; for (const q of [-1, 1]) for (let k = 0; k < 4; k++) b.quad(pt(a, k, q), pt(a, k + 1, q), pt(c, k + 1, q), pt(c, k, q), i % 2 ? skin[k] : dark(skin[k], 0.93)); const d = (t, q) => [q * half(t) * 0.97, top(t) - 0.55, t * L]; b.quad(d(a, -1), d(a, 1), d(c, 1), d(c, -1), i % 2 ? deck : dark(deck, 0.9)); }
  const dk = (z) => top(z) - 0.55;
  for (const h of house) { const z = ((h.z0 + h.z1) / 2) * L, l = (h.z1 - h.z0) * L, y = dk((h.z0 + h.z1) / 2) + (h.y ?? 0), w = h.w ?? beam * 0.72, k = h.colour ?? upper; b.box(w, h.h, l, k, 0, y, z).box(w + 0.7, 0.16, l + 0.6, dark(k, 0.9), 0, y + h.h, z);
    const m = Math.max(1, Math.floor(l / 1.5)); for (let i = 0; i < m; i++) for (const q of [-1, 1]) for (let f = 0; f < Math.max(1, Math.floor(h.h / 2.1)); f++) (G && hash(i, h.z0 * 9 + f) > 0.35 ? G : b).box(0.08, 0.6, 0.6, G ? '#ffcf7a' : '#39485a', q * (w / 2 + 0.01), y + 0.95 + f * 2.1, z - l / 2 + (i + 0.5) * (l / m), { boost: G ? 1.6 : 1 });
    if (rails) for (const q of [-1, 1]) { b.rod([q * (w / 2 + 0.3), y + h.h + 0.95, z - l / 2], [q * (w / 2 + 0.3), y + h.h + 0.95, z + l / 2], 0.035, '#e8e2d4', 0.035, 4); for (let i = 0; i <= m; i += 2) b.rod([q * (w / 2 + 0.3), y + h.h, z - l / 2 + (i / m) * l], [q * (w / 2 + 0.3), y + h.h + 0.95, z - l / 2 + (i / m) * l], 0.03, '#e8e2d4', 0.03, 4); } }
  for (const h of holds) b.box(beam * 0.46, 0.55, 3, dark(deck, 0.72), 0, dk(h), h * L).box(beam * 0.5, 0.1, 3.3, dark(deck, 0.55), 0, dk(h) + 0.55, h * L);
  for (const f of funnels) { const z = f.z * L, y = dk(f.z) + (f.y ?? 0), rake = f.h * 0.06, r = f.r ?? 1.1, N = LITE ? 10 : 14; b.rod([0, y, z], [0, y + f.h * 0.78, z + rake * 0.78], r, f.colour, r * 0.97, N).rod([0, y + f.h * 0.78, z + rake * 0.78], [0, y + f.h, z + rake], r * 1.0, f.top ?? '#1c1d22', r * 0.98, N); }
  for (const m of masts) { const z = m * L, y = dk(m); b.rod([0, y, z], [0, y + mast, z + mast * 0.05], 0.17, '#a4814e', 0.09, 6); const boom = m < 0 ? 1 : -1; for (const q of [-1, 1]) { b.rod([0, y + 1.6, z], [q * beam * 0.22, y + mast * 0.6, z + boom * mast * 0.36], 0.08, '#a4814e', 0.06, 5).rod([0, y + mast * 0.94, z], [q * beam * 0.45, y, z + 1.2], 0.025, '#4a4650', 0.025, 3).rod([0, y + mast * 0.94, z], [q * beam * 0.45, y, z - 1.2], 0.025, '#4a4650', 0.025, 3); } }
  const mid = house[0]; if (boats && mid) for (let i = 0; i < boats; i++) { const z = ((mid.z0 + ((i + 0.5) / boats) * (mid.z1 - mid.z0)) * L), y = dk((mid.z0 + mid.z1) / 2) + mid.h + 0.75; for (const q of [-1, 1]) b.ball(0.55, '#f2efe6', q * ((mid.w ?? beam * 0.72) / 2 + 0.25), y, z, [0.8, 0.75, 2.4]).rod([q * (mid.w ?? beam * 0.72) / 2, y - 0.7, z - 1], [q * ((mid.w ?? beam * 0.72) / 2 + 0.35), y + 0.75, z - 1], 0.045, '#d8d2c4', 0.045, 4); }
  for (let i = 0; i < vents; i++) { const z = (-0.3 + (0.6 * i) / Math.max(1, vents - 1)) * L, q = i % 2 ? 1 : -1, y = dk(0) + (mid?.h ?? 0); b.rod([q * beam * 0.2, y, z], [q * beam * 0.2, y + 1.7, z], 0.16, upper, 0.16, 6).ball(0.34, upper, q * beam * 0.2, y + 1.85, z - 0.12); }
  for (let i = 0; i < ports; i++) { const t = -0.78 + (1.5 * i) / ports; for (const q of [-1, 1]) { const x = half(t) * q; (G && hash(i, q) > 0.5 ? G : b).box(0.12, 0.3, 0.3, G ? '#ffcf7a' : '#c9d4da', x * 0.985, top(t) - 1.75, t * L, { boost: G ? 1.6 : 1 }); } }
  if (rails) for (const [a, c] of [[-0.98, -0.5], [0.55, 0.97]]) for (let i = 0; i < 6; i++) { const t = a + ((c - a) * i) / 6, u = a + ((c - a) * (i + 1)) / 6; for (const q of [-1, 1]) b.rod([q * half(t), top(t) + 0.75, t * L], [q * half(u), top(u) + 0.75, u * L], 0.03, '#d8d2c4', 0.03, 3).rod([q * half(t), top(t), t * L], [q * half(t), top(t) + 0.75, t * L], 0.03, '#d8d2c4', 0.03, 3); }
  const g = new THREE.Group(); g.add(b.mesh(MAT.moving)); if (G) g.add(G.mesh(MAT.glow));
  /** A place on deck for a person: t along the ship, q across (-1 to 1), up above the deck. */
  g.userData.deck = (t, q = 0, up = 0) => [q * half(t) * 0.86, dk(t) + up, t * L]; return g;
}
/** Puts a ship or boat on the water: middle at s and lat, turned to follow the river, moving a little. */
export function moor({ r, scene }, m, s, lat, { turn = 0, bob = 0.05, y = 0 } = {}) {
  const heading = -(r.c(s + 6) - r.c(s - 6)) / 12 + turn; m.position.set(r.c(s) + lat, y, -s); m.rotation.y = heading; scene.add(m);
  if (bob) r.updates.push((t) => { m.position.y = y + Math.sin(t * 0.7 + s) * bob; m.rotation.z = Math.sin(t * 0.5 + s * 2) * bob * 0.12; }); return m;
}

/** A small open or decked boat with ends lifted: dory, punt, launch. cabin: { z, l, h, colour }. */
export function smallBoat({ len = 4.4, w = 0.75, h = 0.6, lift = 0.35, colour = '#d8b04a', inside = '#c9a878', trim = '#f2efe6', cabin, square, mast: tall, deck, oars, n = 9 } = {}) {
  const b = new Bag(), half = (t) => w * Math.max(0.06, 1 - Math.abs(t) ** (square && t > 0 ? 6 : 2.4)) ** 0.8, top = (t) => h + lift * Math.abs(t) ** 2.6, low = (t) => lift * 0.35 * t ** 4 - 0.18;
  for (let i = 0; i < n; i++) { const a = -1 + (2 * i) / n, c = -1 + (2 * (i + 1)) / n, P = (t, q, k) => (k ? [q * half(t), top(t), (t * len) / 2] : [q * half(t) * 0.55, low(t), (t * len) / 2 * 0.92]), I = (t, q) => [q * half(t) * 0.55, low(t) + 0.16, (t * len) / 2 * 0.92];
    for (const q of [-1, 1]) { b.quad(P(a, q, 0), P(a, q, 1), P(c, q, 1), P(c, q, 0), i % 2 ? colour : dark(colour, 0.94)); if (!deck) b.quad([P(a, q, 1)[0] * 0.95, P(a, q, 1)[1], P(a, q, 1)[2]], I(a, q), I(c, q), [P(c, q, 1)[0] * 0.95, P(c, q, 1)[1], P(c, q, 1)[2]], inside); b.rod(P(a, q, 1), P(c, q, 1), 0.05, trim, 0.05, 4); }
    if (deck) b.quad([-half(a), top(a) - 0.1, (a * len) / 2], [half(a), top(a) - 0.1, (a * len) / 2], [half(c), top(c) - 0.1, (c * len) / 2], [-half(c), top(c) - 0.1, (c * len) / 2], i % 2 ? deck : dark(deck, 0.92)); else b.quad(I(a, -1), I(a, 1), I(c, 1), I(c, -1), dark(inside, 0.85)); b.quad(P(a, -1, 0), P(a, 1, 0), P(c, 1, 0), P(c, -1, 0), dark(colour, 0.7)); }
  if (!deck) for (const z of [-0.22, 0.2]) b.box(half(z) * 1.8, 0.06, 0.26, dark(inside, 0.8), 0, h * 0.62, z * len);
  if (cabin) { const { z = -0.2, l = 1.3, h: ch = 1.2, colour: k = '#f2efe6', roof = '#5a6470' } = cabin, y = h - 0.05, cw = w * 1.25; b.box(cw, ch, l, k, 0, y, z * len).box(cw + 0.22, 0.1, l + 0.3, roof, 0, y + ch, z * len); for (const q of [-1, 1]) b.box(0.05, 0.36, l * 0.55, '#2c3846', q * (cw / 2 + 0.01), y + ch * 0.5, z * len); b.box(cw * 0.7, 0.36, 0.05, '#2c3846', 0, y + ch * 0.5, z * len - l / 2 - 0.01); }
  if (tall) b.rod([0, h, tall.z * len], [0, h + tall.h, tall.z * len], 0.05, '#a4814e', 0.035, 5);
  if (oars) for (const q of [-1, 1]) b.rod([q * 0.22, h * 0.8, -len * 0.3], [q * 0.3, h * 0.86, len * 0.36], 0.035, '#d9c08c', 0.035, 4);
  return b.mesh(MAT.moving);
}
/** A two-masted sailing schooner with its sails tied down. */
export function schooner({ len = 24, beam = 5, colour = '#2b3a34' } = {}) {
  const b = new Bag(), L = len / 2, n = LITE ? 14 : 20, half = (t) => Math.max(0.04, (beam / 2) * (t < 0 ? (1 - Math.abs(t) ** 2.2) ** 0.8 : (1 - t ** 4 * 0.55))), top = (t) => 1.5 + (t < 0 ? 1.1 : 0.5) * Math.abs(t) ** 2;
  for (let i = 0; i < n; i++) { const a = -1 + (2 * i) / n, c = -1 + (2 * (i + 1)) / n, P = (t, q, y) => [q * half(t) * (y < 0.4 ? 0.8 : 1), y, t * L + (y < 0.4 ? -t * Math.abs(t) ** 5 * 1.2 : 0)]; for (const q of [-1, 1]) { b.quad(P(a, q, -0.6), P(a, q, 0.3), P(c, q, 0.3), P(c, q, -0.6), '#7a3a30'); b.quad(P(a, q, 0.3), P(a, q, top(a) - 0.35), P(c, q, top(c) - 0.35), P(c, q, 0.3), i % 2 ? colour : dark(colour, 0.92)); b.quad(P(a, q, top(a) - 0.35), P(a, q, top(a)), P(c, q, top(c)), P(c, q, top(c) - 0.35), '#e6dcc4'); } b.quad(P(a, -1, top(a) - 0.4), P(a, 1, top(a) - 0.4), P(c, 1, top(c) - 0.4), P(c, -1, top(c) - 0.4), i % 2 ? '#b8986c' : '#a88a60'); }
  b.quad([-half(1), -0.4, L], [-half(1), top(1), L], [half(1), top(1), L], [half(1), -0.4, L], colour); b.rod([0, 2.4, -L * 0.94], [0, 3.6, -L * 1.34], 0.13, '#a4814e', 0.07, 6);
  for (const [z, h] of [[-0.34, 14], [0.18, 15]]) { b.rod([0, 1.2, z * L], [0, h, z * L + 0.5], 0.17, '#b8925a', 0.08, 7); b.rod([0, 2.9, z * L + 0.2], [0, 3.2, z * L + L * 0.48], 0.09, '#b8925a', 0.07, 5).rod([0, 3.25, z * L + 0.4], [0, 3.5, z * L + L * 0.46], 0.24, '#ece2cc', 0.16, 7); for (let i = 0; i < 4; i++) b.at(new THREE.TorusGeometry(0.24, 0.03, 3, 7), '#7a6a50', 0, 3.28 + i * 0.05, z * L + 1 + i * L * 0.11); for (const q of [-1, 1]) for (const e of [0, 0.9]) b.rod([q * half(z), 1.5, z * L + e], [0, h * 0.86, z * L + 0.4], 0.022, '#3a3640', 0.022, 3); }
  b.rod([0, 3.6, -L * 1.34], [0, 13.4, -L * 0.34], 0.025, '#3a3640', 0.025, 3).rod([0, 13.6, -L * 0.34], [0, 14.6, L * 0.18], 0.025, '#3a3640', 0.025, 3).box(2.2, 0.8, 3, '#e6dcc4', 0, 1.15, L * 0.62).box(2.4, 0.1, 3.2, '#5a6470', 0, 1.95, L * 0.62).box(1.8, 0.45, 2, '#8a6a48', 0, 1.15, -L * 0.08);
  return b.mesh(MAT.moving);
}

/* ---------- houses ---------- */
/** A window that faces the river. f: the x of the wall. dir: -1 when the wall looks towards -x. */
export function pane(B, G, f, y, z, { w = 0.85, h = 1.25, trim = '#e8e0d0', lit, dir = -1, bars = true, glass = '#3c4c60', shut }) {
  B.box(0.08, h + 0.2, w + 0.2, trim, f + dir * 0.03, y - 0.1, z); (lit ? G : B).box(0.1, h, w, lit ? '#ffb95c' : glass, f + dir * 0.05, y, z, { boost: lit ? 1.7 : 1 });
  if (bars) B.box(0.12, h, 0.05, trim, f + dir * 0.06, y, z).box(0.12, 0.05, w, trim, f + dir * 0.06, y + h * 0.55, z); if (shut) for (const q of [-1, 1]) B.box(0.08, h + 0.1, w * 0.42, shut, f + dir * 0.05, y - 0.05, z + q * (w * 0.78));
}
/**
 * A town house whose front faces the river. x: middle, y: ground, w: along the river, d: towards the land.
 * roof: along (ridge follows the river), across (gable to the river), flat. snow: white roofs. lit: share of windows with light.
 */
export function townHouse(B, G, x, y, z, { w = 7, d = 8, floors = 2, fh = 2.7, wall = '#b8a88c', trim = '#efe8d8', cover = '#5a5f6a', peak = 3, roof = 'along', door = '#5a3a2c', snow, lit = 0, dormers = 0, seed = 1, cols, chimney = 1, base = '#8a867e', boards, dir = -1, win = {}, quoin } = {}) {
  const h = floors * fh + 0.3, f = x + (dir * d) / 2, top = snow ? '#e4ecf7' : cover, n = cols ?? Math.max(2, Math.round(w / 2.1));
  B.box(d, h, w, wall, x, y, z).box(d + 0.14, 0.4, w + 0.14, base, x, y - 0.1, z); if (boards) for (let i = 1; i < h / 0.5; i++) B.box(0.04, 0.05, w, dark(wall, 0.82), f + dir * 0.02, y + i * 0.5, z);
  if (quoin) for (const e of [-1, 1]) for (let i = 0; i < h / 0.55 - 1; i++) B.box(0.1, 0.4, i % 2 ? 0.6 : 0.4, quoin, f + dir * 0.03, y + 0.2 + i * 0.55, z + e * (w / 2 - (i % 2 ? 0.28 : 0.18)));
  if (roof === 'flat') B.box(d + 0.4, 0.35, w + 0.4, snow ? top : dark(trim, 0.92), x, y + h - 0.05, z).box(d + 0.6, 0.12, w + 0.6, snow ? '#ffffff' : trim, x, y + h + 0.3, z);
  else { const o = roof === 'across' ? { ry: Math.PI / 2 } : {}, a = roof === 'across' ? [w + 0.7, d + 0.5] : [d + 0.7, w + 0.4]; B.at(gable(a[0], peak, a[1]), top, x, y + h, z, o).at(gable(a[0] - 0.9, peak - 0.5, a[1] + 0.04), roof === 'across' ? wall : dark(wall, 0.92), x, y + h, z, o).box(a[roof === 'across' ? 1 : 0] + 0.05, 0.14, a[roof === 'across' ? 0 : 1] + 0.05, trim, x, y + h - 0.1, z); if (roof === 'across') pane(B, G, f, y + h + 0.35, z, { w: 0.7, h: 0.9, trim, dir, lit: hash(seed, 77) < lit, ...win }); }
  for (let k = 0; k < floors; k++) for (let i = 0; i < n; i++) { const q = z - w / 2 + ((i + 0.5) * w) / n; if (!k && i === (n >> 1)) { B.box(0.1, 2.15, 1.2, trim, f + dir * 0.03, y + 0.1, q).box(0.12, 2, 0.95, door, f + dir * 0.05, y + 0.1, q).box(0.7, 0.2, 1.3, base, f + dir * 0.35, y - 0.05, q); continue; } pane(B, G, f, y + k * fh + 0.95, q, { trim, dir, lit: hash(seed * 7 + i, k + 3) < lit, ...win }); }
  for (let i = 0; i < dormers; i++) { const q = z - w / 2 + ((i + 0.5) * w) / dormers, dx = x + dir * d * 0.3; B.box(1.5, 1.35, 1.25, wall, dx, y + h + 0.25, q).at(gable(1.6, 0.7, 1.9), top, dx, y + h + 1.6, q, { ry: Math.PI / 2 }); pane(B, G, dx + dir * 0.75, y + h + 0.5, q, { w: 0.6, h: 0.85, trim, dir, bars: false, lit: hash(seed + i, 9) < lit }); }
  for (let i = 0; i < chimney; i++) { const q = z + (i % 2 ? -1 : 1) * w * 0.32; B.box(0.75, 1.9, 0.75, '#9a5f4a', x + 0.4, y + h + (roof === 'flat' ? 0 : peak * 0.6), q).box(0.92, 0.14, 0.92, snow ? '#ffffff' : '#c9bca8', x + 0.4, y + h + (roof === 'flat' ? 1.9 : peak * 0.6 + 1.9), q); }
  return { f, h, top: y + h + (roof === 'flat' ? 0.4 : peak) };
}
/** A square tower with a pointed roof. n: sides of the roof. */
export function spire(B, x, y, z, { w = 3, h = 9, point = 7, wall = '#a8a090', cover = '#5a6470', n = 4, bell = true, tip = '#e0b04a' } = {}) {
  B.box(w, h, w, wall, x, y, z).box(w + 0.3, 0.3, w + 0.3, dark(wall, 0.85), x, y + h - 0.1, z).at(new THREE.ConeGeometry(w * (n === 4 ? 0.76 : 0.56), point, n), cover, x, y + h + 0.2 + point / 2, z, { ry: n === 4 ? Math.PI / 4 : 0 }).rod([x, y + h + point, z], [x, y + h + point + 1.2, z], 0.06, tip, 0.04, 4);
  if (bell) for (const [a, b] of [[-1, 0], [0, 1], [0, -1]]) B.box(a ? 0.1 : w * 0.34, h * 0.2, a ? w * 0.34 : 0.1, '#2c2a34', x + a * (w / 2 + 0.02), y + h * 0.7, z + b * (w / 2 + 0.02));
}
/** Boxes and barrels in a heap. */
export function crates(B, [x, y, z], n, seed = 1, colours = ['#b08a5c', '#9a7448', '#c4a070']) {
  for (let i = 0; i < n; i++) { const a = hash(seed, i), k = 0.6 + hash(i, seed) * 0.35, lift = i > n * 0.6 ? 0.72 : 0, px = x + ((i % 3) - 1) * 0.95 + a * 0.15, pz = z + ((Math.floor(i / 3) % 3) - 1) * 0.95; B.box(k, 0.7, k, colours[i % colours.length], px, y + lift, pz, { ry: (a - 0.5) * 0.5 }).box(k + 0.04, 0.08, k + 0.04, dark(colours[i % colours.length], 0.7), px, y + lift + 0.3, pz, { ry: (a - 0.5) * 0.5 }); }
}
export const lamp = (B, G, [x, y, z], { h = 3.8, lit, post = '#2f3640' } = {}) => { B.rod([x, y, z], [x, y + h, z], 0.08, post, 0.05, 5).box(0.5, 0.08, 0.5, post, x, y + h + 0.5, z); (lit ? G : B).box(0.34, 0.48, 0.34, lit ? '#ffc873' : '#f4ecd4', x, y + h, z, { boost: lit ? 2 : 1 }); };
/** Trees without leaves: a trunk that splits into thinner and thinner branches. list: [x, y, z, height]. All of them share one shape, turned and stretched. */
export function bareTrees({ inst }, list, { colour = '#6f5a4c', reach = 150, seed = 3 } = {}) {
  const b = new Bag(), grow = (from, dir, l, w, k) => { const to = from.map((v, i) => v + dir[i] * l); b.rod(from, to, w, '#ffffff', w * 0.62, k ? 5 : 3); if (!k) return; const n = LITE || k < 3 ? 2 : 3; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + hash(l * 31 + i, k * 7 + seed) * 2.4, lean = 0.42 + hash(k + i, l * 17 + seed) * 0.36, d = [dir[0] + Math.cos(a) * lean, dir[1] * 0.92 + 0.08, dir[2] + Math.sin(a) * lean], m = Math.hypot(...d); grow(i ? from.map((v, j) => v + dir[j] * l * (0.72 + i * 0.1)) : to, d.map((v) => v / m), l * (0.66 + hash(i, k + seed) * 0.14), w * 0.6, k - 1); } };
  grow([0, 0, 0], [0, 1, 0], 0.34, 0.034, LITE ? 3 : 4); const m = b.mesh(MAT.wood);
  inst(m.geometry, MAT.wood, list, (o, [x, y, z, h], c, i) => { o.position.set(x, y - 0.1, z); o.scale.set(h * 1.05, h, h * 1.05); o.rotation.y = i * 2.4; c.set(colour).offsetHSL(0, 0, ((i * 0.618) % 1) * 0.08 - 0.04); }, { reach });
}
/** Gulls: two bent wings each, circling. */
export function gulls({ r, scene }, n, s, lat, y = 10, wide = 14) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.25, 0, 0, 0.25, -0.75, 0.22, 0.12, 0, 0, 0.25, 0, 0, -0.25, 0.75, 0.22, 0.12], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Array(6).fill([0, 1, 0]).flat(), 3));
  const m = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ color: '#ffffff', side: THREE.DoubleSide }), n), o = new THREE.Object3D(); m.frustumCulled = false; scene.add(m);
  r.updates.push((t) => { for (let i = 0; i < n; i++) { const a = t * (0.18 + (i % 3) * 0.05) + i * 2.4, w = wide * (0.5 + ((i * 0.37) % 1) * 0.7); o.position.set(r.c(s) + lat + Math.cos(a) * w, y + Math.sin(t * 0.6 + i) * 1.2 + (i % 4) * 1.1, -s + Math.sin(a) * w); o.rotation.set(0, -a, 0); o.scale.set(1, 1 + Math.sin(t * 5 + i * 2) * 1.6, 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; });
}
