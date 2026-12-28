/** Parts shared by the places of chapter 8: people of today, tall buildings, houses, birds and the three sticker pictures. */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, dark, gable, paint } from '../../journey/kit.js';

const SKIN = ['#8a5a3c', '#c08a60', '#e6b894', '#6b4430', '#d8a27a', '#a8704a', '#f0c8a4', '#b57a50'];
const TOP = ['#d0453a', '#2f7f5f', '#ffc23d', '#35558a', '#7a4a63', '#f2efe6', '#e07a3f', '#4f8fa0', '#5f8a5a', '#c0453a'];
const LOW = ['#33405c', '#22242c', '#4a5a7a', '#c2b08a', '#6a6458'];
const HAIR = ['#1a1418', '#241a1a', '#8a5a34', '#1f1820', '#c98a40', '#d9d2c8'];
const STYLE = ['short', 'long', 'curly', 'bun', 'short', 'long', 'scarf'];
/** An everyday person, different each time by number. Nothing marks who belongs to which group. */
export const look = (i, more = {}) => ({ today: true, skin: SKIN[(i * 3) % SKIN.length], top: TOP[(i * 7) % TOP.length], low: LOW[(i * 2) % LOW.length], hair: STYLE[i % 7] === 'scarf' ? '#4f6f8f' : HAIR[(i * 5) % HAIR.length], style: STYLE[i % 7], ...more });
/** spots: [s, off, more, size]. */
export const people = ({ folk }, spots, more = {}) => spots.map(([s, off, m, size], i) => folk(s, off, look(i, { ...more, ...m }), size ?? 1.85));

/**
 * A tall building with floor bands and some lit windows on the two sides the canoe can see: towards the river and towards the viewer.
 * x, y, z: the middle of its foot. w: along the river. d: towards the land.
 */
export function tower({ B, G, rand }, x, y, z, w, h, d, { glass, band, lit = '#ffd58a', share = 0.3, floor = 1.3, boost = 1.6 }) {
  B.box(d, h, w, glass, x, y, z).box(d + 0.3, 0.3, w + 0.3, band, x, y + h, z).box(d * 0.4, 0.8, w * 0.4, dark(band, 0.8), x, y + h, z);
  for (let q = floor; q < h; q += floor) B.box(d + 0.08, 0.16, w + 0.08, band, x, y + q, z);
  const step = LITE ? 1.7 : 1.15;
  for (let q = 0.45; q < h - 0.8; q += floor) {
    for (let a = -w / 2 + 0.7; a <= w / 2 - 0.6; a += step) if (rand() < share) G.at(new THREE.PlaneGeometry(0.55, floor * 0.5), lit, x - d / 2 - 0.06, y + q + floor * 0.35, z + a, { ry: -Math.PI / 2, boost });
    for (let a = -d / 2 + 0.7; a <= d / 2 - 0.6; a += step) if (rand() < share) G.at(new THREE.PlaneGeometry(0.55, floor * 0.5), lit, x + a, y + q + floor * 0.35, z + w / 2 + 0.06, { boost });
  }
}

/** A house of today with a gable roof; the door faces the river. */
export function home({ B, G }, x, y, z, { wall, roof, lit, w = 5, d = 4.4, h = 3, peak = 2, turn = 0 }) {
  const b = new Bag(), g = new Bag(), f = -d / 2;
  b.box(d, h, w, wall, 0, 0, 0).at(gable(w + 0.6, peak, d + 0.6), roof, 0, h, 0, { ry: Math.PI / 2 }).at(gable(w - 0.5, peak - 0.45, d + 0.66), dark(wall, 0.92), 0, h, 0, { ry: Math.PI / 2 }).box(0.5, 1.2, 0.5, '#8a6456', 0.8, h + 0.7, -1.1);
  b.box(0.1, 1.9, 0.95, dark(roof, 0.8), f - 0.03, 0, 0.1);
  for (const q of [-w * 0.3, w * 0.33]) { b.box(0.1, 1.15, 1.05, '#f4efe2', f - 0.02, 1.05, q); if (lit) g.at(new THREE.BoxGeometry(0.12, 0.9, 0.82), '#ffbe5c', f - 0.05, 1.62, q, { boost: 1.7 }); else b.box(0.12, 0.9, 0.82, '#3f5f7f', f - 0.05, 1.17, q); b.box(0.14, 0.9, 0.07, '#f4efe2', f - 0.07, 1.17, q); }
  if (lit) for (const q of [-1.1, 1.1]) g.at(new THREE.BoxGeometry(0.7, 0.75, 0.1), '#ffbe5c', q, 1.6, w / 2 + 0.04, { boost: 1.7 }); else for (const q of [-1.1, 1.1]) b.box(0.7, 0.75, 0.1, '#3f5f7f', q, 1.22, w / 2 + 0.04);
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), turn), new THREE.Vector3(1, 1, 1));
  for (const [from, to] of [[b, B], [g, G]]) { for (let i = 0; i < from.p.length; i += 3) { const p = new THREE.Vector3(from.p[i], from.p[i + 1], from.p[i + 2]).applyMatrix4(m), n = new THREE.Vector3(from.n[i], from.n[i + 1], from.n[i + 2]).transformDirection(m); to.p.push(p.x, p.y, p.z); to.n.push(n.x, n.y, n.z); to.c.push(from.c[i], from.c[i + 1], from.c[i + 2]); } }
}

/**
 * Birds that circle or cross the sky. at: [x, y, z] of the middle of their path. kind: body and wing colour.
 * spread: how they stand from the leader. path: (t) to an [x, y, z] offset and a heading.
 */
export function birds(r, scene, at, spread, { colour = '#ffffff', tip = '#3a4150', size = 1, path, flap = 7 }) {
  const list = spread.map(([dx, dy, dz], i) => {
    const g = new THREE.Group(), body = new Bag().ball(0.14, colour, 0, 0, 0, [0.8, 0.7, 2.4]).ball(0.09, tip, 0, 0.04, -0.4), wings = [-1, 1].map((q) => { const w = new Bag(); w.quad([0, 0, -0.14], [q * 0.55, 0, -0.1], [q * 0.55, 0, 0.14], [0, 0, 0.16], colour); w.quad([q * 0.55, 0, -0.1], [q * 1.0, 0, 0.1], [q * 0.95, 0, 0.18], [q * 0.55, 0, 0.14], tip); const m = w.mesh(MAT.moving); g.add(m); return m; });
    g.add(body.mesh(MAT.moving)); g.scale.setScalar(size); scene.add(g); return { g, wings, dx, dy, dz, i };
  });
  r.updates.push((t) => { const [x, y, z, turn] = path(t); for (const b of list) { b.g.position.set(at[0] + x + b.dx, at[1] + y + b.dy + Math.sin(t * 2 + b.i) * 0.12, at[2] + z + b.dz); b.g.rotation.y = turn; b.wings.forEach((w, k) => { w.rotation.z = (k ? 1 : -1) * Math.sin(t * flap + b.i * 1.7) * 0.45; }); } });
}

/** The pixel pictures that go on the suitcase. */
export const ICONS = {
  'c8-ferry': () => paint(20, 20, (p) => { p(0, 0, 20, 20, '#ffcf9a'); p(0, 14, 20, 6, '#2f7f9c'); p(2, 12, 16, 3, '#8a2f2a'); p(3, 9, 14, 3, '#f7f3e8'); p(5, 6, 10, 3, '#f7f3e8'); for (let x = 4; x < 16; x += 2) p(x, 10, 1, 1, '#24466e'); for (let x = 6; x < 14; x += 2) p(x, 7, 1, 1, '#24466e'); p(8, 3, 3, 3, '#24466e'); p(3, 16, 5, 1, '#8fd0ea'); p(11, 17, 6, 1, '#8fd0ea'); }),
  'c8-lorry': () => paint(20, 20, (p) => { p(0, 0, 20, 20, '#bfe0f4'); p(0, 16, 20, 4, '#5f6672'); p(1, 5, 12, 9, '#e8e4da'); p(1, 12, 12, 2, '#b7b2a6'); p(14, 8, 5, 6, '#c92a24'); p(16, 9, 3, 3, '#35506a'); p(13, 13, 2, 1, '#22242c'); for (const x of [2, 5, 15]) { p(x, 14, 3, 3, '#22242c'); p(x + 1, 15, 1, 1, '#c9ccd2'); } }),
  'c8-leaf': () => paint(20, 20, (p) => { p(0, 0, 20, 20, '#5fa8e0'); for (const [y, x, w] of [[2, 9, 2], [3, 8, 4], [4, 6, 8], [5, 5, 10], [6, 4, 12], [7, 4, 12], [8, 4, 12], [9, 4, 12], [10, 5, 10], [11, 5, 10], [12, 6, 8], [13, 8, 4]]) { p(x, y, w, 1, '#ffc23d'); p(x + w - 2, y, 2, 1, '#e09a1c'); } p(9, 4, 1, 14, '#9a6a20'); for (const [x, y] of [[7, 7], [12, 7], [6, 10], [13, 10]]) p(x, y, 1, 1, '#9a6a20'); p(8, 8, 1, 1, '#9a6a20'); p(11, 8, 1, 1, '#9a6a20'); }),
};
