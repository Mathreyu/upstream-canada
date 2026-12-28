/**
 * 1792, Halifax harbour, a January morning before the fleet sails. A hard stop. What the picture rests on:
 * - 15 ships that left on 15 January 1792 with about 1,200 people who had gathered in Halifax: Dictionary of Canadian Biography, "Thomas Peters". All fifteen are drawn. A letter of the 1792 Project in Halifax (a search excerpt) calls them schooners, ships and barques; which was which was not found;
 * - people brought from different parts of the province; low early houses giving way to larger ones after 1783; St. Peter's chapel, painted red, with a steeple at its west end; the blockhouse on Citadel Hill gone since 1789, its flag and signal poles still there; water up to Water Street: T. B. Akins, "History of Halifax City" (1895), Project Gutenberg;
 * - St. Paul's, a wooden church without a steeple until 1812: St. Paul's Church, "History"; most houses of wood: a packet surgeon's journal, maritimeviews.co.uk (a search excerpt; its date was not found).
 * The poles on the hill carry no flags here. Snow on the ground is a guess from the month: no source read gives the weather that day.
 * The people are families waiting with their things. Nobody is crying, begging or in chains. The cards say why they left.
 */
import { THREE, LITE } from '../../journey/view.js';
import { Bag, bend, few, smooth } from '../../journey/kit.js';
import { aboard, church, daySky, goods, house, rowboat, ship } from './parts.js';

const c = bend(4, 2, 0.9), w = (s) => 13 + 34 * smooth(128, 196, s);
const town = (s) => smooth(92, 74, Math.abs(s - 122));
/** The fifteen ships: how far up the river, how far to the side of its middle, which way they point, which kind. */
export const FLEET = [
  [140, 1, 0.5, 0], [149, 14, 0.7, 1], [156, -9, 0.4, 2], [161, 5, 0.6, 1], [167, 23, 0.8, 0], [170, -3, 0.5, 1], [176, 12, 0.55, 2], [180, -15, 0.45, 0], [183, 31, 0.8, 1], [188, 3, 0.6, 0], [192, 21, 0.7, 2], [197, -8, 0.5, 1], [201, 11, 0.6, 1], [205, 36, 0.8, 0], [208, 26, 0.7, 1],
];
const KIND = [{ len: 23, wide: 3 }, { len: 18, wide: 2.5, high: 2.4, masts: [[-0.2, 13], [0.17, 14]], colour: '#3f4440' }, { len: 15, wide: 2.2, high: 2, masts: [[-0.2, 11.5], [0.16, 12.5]], rig: 'fore', colour: '#5a4032' }];

export default {
  len: 226, stop: 108, side: 1, view: { from: [-8, 8.4, 15.5], look: [10.5, 4.2, -14] }, tall: { from: [-4.5, 8.6, 15], look: [9.4, 2.6, -15] },
  c, w, hill: 8, rocks: 60, seed: 92, trees: 330, ever: 0.8, snow: true, lamp: 12, hills: 0.6,
  clear: (x, s, side) => (side > 0 ? town(s) * smooth(84, 72, Math.abs(x - c(s)) - w(s)) : 0),
  raise: (dx, s, d) => (dx > 0 ? town(s) * (4 * smooth(9, 28, d) + 15 * smooth(26, 74, d)) : 0),
  leaf: ['#b8c4d6', '#a3b2ca'], spruce: '#2f5560',
  ground: ['#9aa0b4', '#e8eaf4', '#d2d6e6', '#a9adc4'], grass: ['#8c8078', '#a89a88', '#cdd2e0'],
  water: ['#1c2f4e', '#4f6f94', '#ffc8b0', '#7f86a0'], sky: ['#4a6aa8', '#a3b0d4', '#ffc9b4'], sun: [-0.14, 0.07, '#ffd9b8'], disc: 0.03,
  cloud: ['#ffdccc', '#8f92b8'], cover: 0.5, range: '#6f7fa8', shafts: 0.12, lift: '#565f88', light: ['#ffd0b0', 1.9, [-10, 8, 9]], fill: ['#b4c0e4', '#6f7290', 1.6], fog: '#dcc4c8',
  build,
};

function build({ r, scene, B, X, Y, folk, smoke, fire, drift }) {
  daySky(scene);
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; }, kit = { scene, X, Y, smoke };
  const paint = ['#d9d2c0', '#a8785c', '#c9b98f', '#8f9aa0', '#b8b0a0', '#94705a', '#dcd6c8'];

  /* streets of wooden houses, one above the other on the hill */
  const row = (off, list, o) => list.forEach(([s, floors = 2], i) => house(kit, s, off + (i % 2) * 0.8, { len: 7.4 + (i % 3), deep: 6, high: floors * 2.35, floors, cols: 3 + (i % 2) * 2, peak: 2.9, wall: paint[(i * 3 + Math.round(off)) % 7], roof: '#6b6460', chimneys: i % 2 ? [-2.4, 2.4] : [0], lit: true, snow: true, smokes: i % 2 === 0, dig: 1.6, ...o }));
  row(12, [[78], [88], [98.5, 1], [108.5], [130, 1], [140], [150]]);
  row(24, [[84], [94.5, 1], [105, 2], [116, 2], [150, 2]]);
  if (!LITE) row(36, [[90, 1], [101, 2], [113], [126, 1], [138], [150, 1]], { smokes: false });
  church(kit, 126, 24.5, { len: 15, deep: 8.4, high: 5.2, peak: 3.8, tower: 0, wall: '#e2dccd', roof: '#6b6460', snow: true, lit: true });
  church(kit, 141, 23.5, { len: 11, deep: 6.4, high: 4.4, peak: 3.4, tower: 3.4, wide: 2.4, spire: 5.4, wall: '#a83a30', trim: '#e9dccb', tip: '#8f5a4c', snow: true, near: 1, bays: 3 });

  /* the signal poles on top of the hill */
  for (const [s, off, h] of [[122, 68, 12], [128, 70, 9.5]]) { const [x, y, z] = at(s, off); B.rod([x, y - 0.5, z], [x, y + h, z], 0.16, '#5a4a40', 0.09, 5).rod([x, y + h * 0.72, z - 2.4], [x, y + h * 0.72, z + 2.4], 0.08, '#5a4a40', 0.08, 4); }

  /* a wharf with low sheds */
  const wharf = (s, out) => {
    const b = new Bag(), x0 = X(s, 4.5), x1 = X(s, 0.1) - out, L = x0 - x1, z = -s, y = 1.15; b.box(L, 0.22, 5, '#d9dfea', (x0 + x1) / 2, y, z).box(L, 0.3, 5.1, '#6b5848', (x0 + x1) / 2, y - 0.31, z);
    for (let u = x1 + 0.3; u < x0; u += 2) for (const q of [-2.3, 0, 2.3]) b.rod([u, -2, z + q], [u, y + (q ? 0.75 : 0), z + q], 0.19, '#54443a', 0.17, 6); scene.add(b.mesh()); return [x1, y + 0.22, z];
  };
  const [tip, deck, wz] = wharf(120, 6.4); wharf(145, 5);
  house(kit, 119.8, 7.6, { len: 7, deep: 4.6, high: 2.7, peak: 2.2, skin: 'boards', wall: '#7f6a58', trim: '#5f5044', door: '#4a3a30', cols: 1, chimneys: [], snow: true, smokes: false, dig: 1 });

  /* the fleet: fifteen ships at anchor, sails rolled up */
  FLEET.forEach(([s, dx, a, k], i) => { const m = ship({ ...KIND[k], band: ['#c9a25a', '#d9d2c0', '#a8553f'][i % 3], snow: true }); m.position.set(r.c(s) + dx, 0, -s); m.rotation.y = a; scene.add(m); if (!i) r.first = m; r.updates.push((t) => { m.position.y = Math.sin(t * 0.7 + i * 1.7) * 0.05; m.rotation.z = Math.sin(t * 0.5 + i) * 0.01; }); });

  /* families in winter clothes, waiting with their things. Skin, coats and hats as different as people are. */
  const skins = ['#5a3a28', '#6b4630', '#4a2f22', '#7d5238', '#8a5c40'], coat = ['#35507a', '#7a3a34', '#5a5f48', '#6b5a7a', '#8a6a48', '#3f4a58', '#94604a'];
  const who = (i, more) => ({ skin: skins[i % 5], hair: '#1a1416', top: coat[i % 7], low: ['#4a4038', '#5a4a40', '#3a3a48'][i % 3], trim: '#e2d6c0', ...more }), hats = ['#2a2428', '#5a4432', '#3f3a44'];
  const dock = (x, z, i, more, size = 1.85) => { const g = new THREE.Group(); g.position.set(x, deck, wz + z); scene.add(g); aboard(r, g, who(i, more), 0, -0.04, 0, size); };
  dock(tip + 1.6, 1.3, 0, { hat: hats[0] }); dock(tip + 2.7, 1.7, 1, { long: true, wrapUp: true }); dock(tip + 2.2, 0.4, 5, {}, 1.2); dock(tip + 4.4, 1.2, 3, { long: true }); dock(tip + 5.3, 1.6, 2, { hat: hats[1] }); dock(tip + 4.9, 0.2, 6, { long: true }, 1.3); dock(tip + 6.8, -0.4, 4, { hat: hats[2] }); dock(tip + 7.7, 0.9, 8, { long: true, wrapUp: true });
  [[113, 3.4, { hat: hats[0] }], [114.1, 3.8, { long: true, wrapUp: true }], [116, 4.4, { hat: hats[1] }], [111, 5, { long: true }], [109.8, 4.4, { hat: hats[2] }], [106.6, 4.2, { long: true, wrapUp: true }], [105.4, 4.8, { hat: hats[0] }], [126, 4.2, { hat: hats[1] }], [127.2, 4.6, { long: true }], [129, 4, { long: true, wrapUp: true }], [102, 4, {}], [133, 4.6, { hat: hats[0] }]].slice(0, LITE ? 10 : 12).forEach(([s, off, more], i) => folk(s, off, who(i + 3, more), 1.85));
  for (const [s, off, i] of [[113.6, 2.9, 2], [110.4, 4, 6], [128.2, 3.8, 4], [106, 3.6, 9]]) folk(s, off, who(i, { long: i % 4 === 2 }), i % 3 ? 1.2 : 1);
  [[-3.4, 0.4, 'box'], [-2.9, 1.5, 'bundle'], [-5.9, 0.9, 'bundle'], [-6.2, 1.9, 'cask'], [-8.6, 1.7, 'box']].forEach(([dx, dz, kind], i) => goods(B, kind, tip - dx, deck, wz + dz - 0.4, i)); [[112, 3, 'bundle'], [115, 3.4, 'box'], [107.6, 3.8, 'bundle'], [127.8, 3.2, 'box'], [104.6, 3.4, 'cask']].forEach(([s, off, kind], i) => goods(B, kind, ...at(s, off), i + 1));
  fire(108.3, 5.6, true);

  /* boats that carry people and their things out to the ships */
  [[127, 4, 0.5, 0], [136, 9, 0.7, 5]].forEach(([s, dx, a, i]) => { const g = rowboat(i ? '#6b7f8a' : '#8a6a48', 6.4); aboard(r, g, who(i, { hat: hats[1] }), 0, -0.35, 0.3); aboard(r, g, who(i + 1, { long: true, wrapUp: true }), 0.1, -0.35, 1.7); aboard(r, g, who(i + 2, { hat: hats[0] }), -0.1, -0.35, -1.4); scene.add(g); r.updates.push((t) => { const q = Math.sin(t * 0.06 + i); g.position.set(r.c(s) + dx - q * 1.5, 0.06 + Math.sin(t * 1.3 + i) * 0.05, -s - q * 3); g.rotation.set(0, a, Math.sin(t * 1.1 + i) * 0.02); }); });
  drift(few(150, 0.5), { colours: ['#ffffff', '#f4ecf4'], size: 0.09, vel: [0.35, -0.45, 0.15], box: [54, 22, 50], sway: 1.2 });
}
