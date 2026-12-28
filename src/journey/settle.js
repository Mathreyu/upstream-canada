/** Parts shared by the places of chapter 2: wooden houses, crops, animals, carts and simple bark canoes. What they rest on is noted in each reach. */
import { THREE, MAT, LITE } from './view.js';
import { Bag, dark, gable, hull } from './kit.js';

/**
 * A house of squared logs on a stone foundation, under a gable roof. The door faces the river.
 * len: along the river. deep: towards the land. posts: upright posts between the logs. lit: light in the windows. snow: snow on the roof.
 */
export function logHouse({ scene, X, Y, smoke }, s, off, { len = 6.6, deep = 5.4, high = 2.5, peak = 3.1, wall = '#a27a4e', roof = '#8d7a5c', door = '#6b4a34', chimney = '#a39a90', shift = -1.4, turn = 0, posts, lit, snow, smokes = true } = {}) {
  const x = X(s, off), y = Y(x, s) - 0.15, b = new Bag(), g = new Bag(), f = -deep / 2, n = Math.round(high / 0.31);
  b.box(deep + 0.3, 0.45, len + 0.3, '#8f8a84', 0, 0, 0);
  for (let i = 0; i < n; i++) { const c = i % 2 ? wall : dark(wall, 0.86), q = i % 2 ? 0.05 : 0; b.box(deep + q, 0.31, len + 0.05 - q, c, 0, 0.45 + i * 0.31, 0); if (!posts) for (const e of [-1, 1]) b.box(0.24, 0.27, 0.24, dark(wall, 0.74), f + 0.02, 0.47 + i * 0.31, e * (len / 2 - 0.06 + q)); }
  if (posts) for (const z of [-len / 2, -1, 1, len / 2]) b.box(0.26, high, 0.26, dark(wall, 0.72), f, 0.45, z).box(0.26, high, 0.26, dark(wall, 0.72), -f, 0.45, z);
  const top = 0.45 + n * 0.31, cover = snow ? '#e6eef8' : roof, W = deep + 0.9, L = len + 0.7;
  b.at(gable(W, peak, L), dark(cover, 0.8), 0, top - 0.05, 0).at(gable(deep - 0.2, peak - 0.42, L + 0.05), dark(wall, 0.92), 0, top, 0);
  for (const q of [-1, 1]) for (let i = 0; i < 7; i++) { const a = i / 7, c = (i + 1) / 7, p = (t, up) => [q * (W / 2 + 0.06) * (1 - t), top - 0.03 + peak * t + up]; const [ax, ay] = p(a, 0.1), [cx, cy] = p(c, 0.02), z = L / 2 + 0.04; const k = i % 2 ? cover : dark(cover, 0.88); if (q < 0) b.quad([ax, ay, z], [cx, cy, z], [cx, cy, -z], [ax, ay, -z], k); else b.quad([ax, ay, -z], [cx, cy, -z], [cx, cy, z], [ax, ay, z], k); }
  b.box(0.85, 1.35, 1, chimney, 0.2, top + peak - 0.7, shift).box(1, 0.16, 1.15, snow ? '#ffffff' : dark(chimney, 0.8), 0.2, top + peak + 0.62, shift);
  b.box(0.1, 1.95, 1.06, dark(door, 0.6), f - 0.04, 0.45, 0.2).box(0.12, 1.85, 0.88, door, f - 0.07, 0.45, 0.2).box(0.8, 0.2, 1.4, '#8f8a84', f - 0.45, 0.1, 0.2);
  for (const z of [-len * 0.3, len * 0.34]) {
    b.box(0.1, 0.98, 0.9, dark(wall, 0.55), f - 0.04, 1.2, z);
    (lit ? g : b).at(new THREE.BoxGeometry(0.1, 0.78, 0.7), lit ? '#ffb552' : '#39485a', f - 0.07, 1.69, z, { boost: lit ? 1.9 : 1 }); b.box(0.12, 0.8, 0.07, dark(wall, 0.5), f - 0.08, 1.3, z).box(0.12, 0.07, 0.7, dark(wall, 0.5), f - 0.08, 1.66, z);
  }
  const m = b.mesh(MAT.moving); m.position.set(x, y, -s); m.rotation.y = turn; scene.add(m);
  if (g.p.length) m.add(g.mesh(MAT.glow));
  if (smokes) smoke(x + 0.2, y + top + peak + 0.9, -s + shift, LITE ? 4 : 6);
}

/** Rails on short posts, from one point to the next. pts: [s, off]. */
export function railFence({ X, Y, B }, pts, colour = '#8c6a46') {
  const posts = [];
  for (let i = 1; i < pts.length; i++) { const [a, p] = pts[i - 1], [b, q] = pts[i], n = Math.max(1, Math.round(Math.hypot(b - a, q - p) / 2.6)); for (let k = i > 1 ? 1 : 0; k <= n; k++) posts.push([a + ((b - a) * k) / n, p + ((q - p) * k) / n]); }
  const at = ([s, off]) => { const x = X(s, off); return [x, Y(x, s), -s]; };
  posts.map(at).forEach(([x, y, z], i, all) => { B.rod([x, y - 0.1, z], [x, y + 1.05, z], 0.07, dark(colour, 0.8), 0.06, 4); if (!i) return; const [u, v, w] = all[i - 1]; for (const h of [0.45, 0.88]) B.rod([u, v + h, w], [x, y + h, z], 0.05, colour, 0.05, 4); });
}

/** A clump of grain: a few stems with heavy heads. */
export const grain = () => {
  const p = [], n = [], g = new THREE.BufferGeometry();
  for (let i = 0; i < 5; i++) { const a = i * 1.26, x = Math.cos(a) * 0.14, z = Math.sin(a) * 0.14, h = 0.9 + (i % 3) * 0.12, u = -Math.sin(a), w = Math.cos(a), tx = x * 2.4, tz = z * 2.4;
    p.push(x - u * 0.035, 0, z - w * 0.035, x + u * 0.035, 0, z + w * 0.035, tx, h, tz, tx - u * 0.07, h - 0.1, tz - w * 0.07, tx + u * 0.07, h - 0.1, tz + w * 0.07, tx * 1.15, h + 0.32, tz * 1.15); for (let k = 0; k < 6; k++) n.push(0, 1, 0); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); return g;
};

/** A cow, a pig or a horse, facing -z. It lowers its head to eat. */
export function animal(r, scene, kind, x, y, z, turn, { colour, patch, still } = {}) {
  const K = { cow: { l: 1.75, h: 1.25, w: 0.42, leg: 0.68, neck: 0.42, head: 0.24, c: '#7a4628' }, pig: { l: 1.0, h: 0.62, w: 0.27, leg: 0.28, neck: 0.12, head: 0.19, c: '#c98a80' }, horse: { l: 1.8, h: 1.45, w: 0.38, leg: 0.84, neck: 0.5, head: 0.2, c: '#5a3a28' } }[kind];
  const c = colour ?? K.c, b = new Bag(), g = new THREE.Group(), e = K.l / 2, d = dark(c, 0.7);
  b.ball(K.w, c, 0, K.h - K.w * 0.7, 0, [0.95, 0.98, K.l / K.w / 2]); if (patch) b.ball(K.w * 0.92, patch, 0.05, K.h - K.w * 0.62, e * 0.25, [1.02, 0.95, 1.2]);
  for (const q of [-1, 1]) for (const f of [-0.66, 0.66]) b.rod([q * K.w * 0.55, K.leg + 0.12, f * e], [q * K.w * 0.55, 0, f * e], K.w * 0.24, f < 0 ? c : d, K.w * 0.2, 5);
  b.rod([0, K.h - 0.1, e * 0.95], [0, K.h * 0.45, e * 1.12], kind === 'horse' ? 0.08 : 0.03, d, 0.03, 4);
  const h = new Bag(), horse = kind === 'horse', up = horse ? 0.5 : 0.12; h.rod([0, -0.08, 0.16], [0, up, -K.neck], K.w * (horse ? 0.72 : 0.5), c, K.w * (horse ? 0.4 : 0.36), 7).ball(K.head, c, 0, up + (horse ? -0.06 : 0.03), -K.neck - K.head * 0.9, [0.8, 0.9, 1.7]).ball(K.head * 0.6, kind === 'pig' ? '#b8695f' : d, 0, up - (horse ? 0.17 : 0.03), -K.neck - K.head * 2.2, [0.9, 0.85, 0.85]);
  for (const q of [-1, 1]) h.ball(0.06, d, q * K.head * 0.85, up + K.head * 0.7, -K.neck - 0.02, [1.4, 0.8, 0.6]); if (kind === 'cow') for (const q of [-1, 1]) h.rod([q * 0.12, up + 0.18, -K.neck], [q * 0.32, up + 0.4, -K.neck - 0.08], 0.035, '#e8d9c0', 0.015, 4); if (kind === 'horse') h.rod([0, 0.2, 0.16], [0, up + 0.2, -K.neck + 0.06], 0.07, d, 0.06, 4);
  const head = h.mesh(MAT.moving); head.position.set(0, K.h - K.w * 0.35, -e * 0.86); g.add(b.mesh(MAT.moving), head); g.position.set(x, y, z); g.rotation.y = turn; scene.add(g);
  if (!still) r.updates.push((t) => { head.rotation.x = -Math.max(0, Math.sin(t * 0.35 + x)) * (kind === 'pig' ? 0.35 : 0.95) - Math.sin(t * 1.9 + z) * 0.04; });
  return g;
}

/** A cart made only of wood, with two wheels taller than its box and spokes that angle outward. cover: a hide over hoops. */
export function woodCart({ cover, load } = {}) {
  const b = new Bag(), g = new THREE.Group(), wood = '#a4774a', d = '#7a5234';
  b.box(1.15, 0.1, 2.1, wood, 0, 0.98, 0); for (const q of [-1, 1]) { b.rod([q * 0.52, 1.02, 1.05], [q * 0.44, 1.0, -3.0], 0.055, d, 0.05, 5); for (let i = 0; i < 6; i++) b.rod([q * 0.56, 1.05, -0.95 + i * 0.38], [q * 0.62, 1.75, -0.95 + i * 0.38], 0.035, wood, 0.035, 4); b.rod([q * 0.62, 1.75, -1.02], [q * 0.62, 1.75, 1.02], 0.045, d, 0.045, 4); }
  b.rod([-0.95, 0.82, 0], [0.95, 0.82, 0], 0.09, d, 0.09, 6);
  if (cover) { const h = (a) => [Math.cos(a) * 0.68, 1.55 + Math.sin(a) * 0.95]; for (let i = 0; i < 8; i++) { const [ax, ay] = h((i / 8) * Math.PI), [cx, cy] = h(((i + 1) / 8) * Math.PI); b.quad([ax, ay, 1.1], [cx, cy, 1.1], [cx, cy, -1.1], [ax, ay, -1.1], i % 2 ? '#d9c39a' : '#cbb386'); } }
  if (load) for (let i = 0; i < 6; i++) b.ball(0.3, i % 2 ? '#8a6a48' : '#a88a62', ((i % 2) - 0.5) * 0.5, 1.28 + (i > 3 ? 0.3 : 0), -0.6 + (i % 3) * 0.6, [1, 0.7, 1.1]);
  g.add(b.mesh(MAT.moving)); const wheels = [];
  for (const q of [-1, 1]) {
    const w = new Bag(), R = 0.82; w.at(new THREE.TorusGeometry(R, 0.06, 5, LITE ? 16 : 22), d, q * 0.12, 0, 0, { ry: Math.PI / 2 }).rod([-0.12, 0, 0], [0.12, 0, 0], 0.13, '#5a3a26', 0.13, 7);
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; w.rod([0, Math.sin(a) * 0.1, Math.cos(a) * 0.1], [q * 0.12, Math.sin(a) * R, Math.cos(a) * R], 0.035, wood, 0.03, 4); }
    const m = w.mesh(MAT.moving); m.position.set(q * 0.82, 0.86, 0); g.add(m); wheels.push(m);
  }
  g.userData.wheels = wheels; return g;
}

/** An empty bark canoe with few faces, for a shore with many of them. */
export function shoreCanoe(colour, len = 5) {
  const b = new Bag(); hull(b, { len, w: 0.62, h: 0.42, lift: 0.5, n: LITE ? 10 : 16, colour, inside: dark(colour, 0.75), stripe: '#7a4a29' });
  for (const z of [-0.3, 0, 0.3]) b.box(1.1 - Math.abs(z) * 0.8, 0.05, 0.1, '#8a5a34', 0, 0.36, z * len); return b.mesh(MAT.moving);
}
