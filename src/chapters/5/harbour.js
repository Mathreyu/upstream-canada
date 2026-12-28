/**
 * Vancouver harbour in 1904, a wet winter afternoon. A hard stop. What the picture rests on:
 * - from 1890 to 1914 guards led Chinese passengers from the ship to a shed owned by the railway at the foot of Burrard Street: University of British Columbia Library, "The Head Tax"; a photograph of Chinese passengers in a line outside it, 1907 to 1911: Canada's History, "Beyond Gold Mountain";
 * - the ship: white all over, two yellow funnels, three masts, 485 feet long: Scientific American, "The Empress of India". It is drawn at about a third of its real length;
 * - railway cars on the wharf and mountains across the water: University of British Columbia Library, Chung Collection, "Empress of Japan at wharf"; steamships at the railway's wharf: McCord Museum, "C.P.R. station and harbour, 1904".
 * How the shed looked in 1904 is not described in what was read, so it is a plain wooden wharf shed. People walk in ordinary clothes and carry their bags. No cells, no guards' faces, no flag, no writing. The card says what they had to pay.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, gable, noise, smooth } from '../../journey/kit.js';
import { building, car, railway, steamship } from './parts.js';

const c = bend(2, 0.6, 0.3), W = 24, Q = 2.1; // Q: how high the wharf stands
export default {
  len: 214, stop: 100, side: 1, view: { from: [-6, 7.6, 14], look: [15, 6.4, -15] }, tall: { from: [-1, 7.6, 14], look: [16.5, 4.6, -13] }, hills: 2.3,
  c, w: () => W, hill: 13, rocks: 60, seed: 104, trees: 520, ever: 0.9, woods: 0.9, lamp: 14,
  clear: (x, s, side) => (side > 0 ? 1 : 0), raise: (dx, s, d) => (dx < 0 ? smooth(6, 60, d) * 16 : smooth(2, 5, d) * 1 + smooth(20, 40, d) * 5),
  leaf: ['#5f6f68', '#6f7a6c', '#56645e'], spruce: '#2c4a4a',
  ground: ['#6f6a66', '#6a6f62', '#747468', '#5f5f60'], grass: ['#7a7f68', '#6a705c', '#858668'],
  water: ['#13232f', '#38525f', '#a9bac2', '#5a625e'], sky: ['#4c5a6e', '#73828f', '#aab4b8'], sun: [-0.2, 0.25, '#c8d0d4'], disc: 0.001,
  cloud: ['#98a4ae', '#5c6874'], cover: 0.36, range: '#4a5a68', shafts: 0, lift: '#3e4c60', light: ['#b9c6d2', 1.15, [-8, 13, 8]], fill: ['#9fb0c0', '#5a5c58', 1.9], fog: '#94a0a6',
  build,
};

function build(p) {
  const { r, scene, rand, B, G, X, Y, folk, smoke, inst, drift } = p, home = { scene, X, Y, smoke }, S0 = 74, S1 = 176, A = -3.4, Z = 16;

  /* the wharf: planks on piles along the shore */
  for (let s = S0; s < S1; s += 2) { const a = X(s, 1e-6) + A, b = X(s + 2, 1e-6) + A, w = Z - A; B.quad([a, Q, -s], [a + w, Q, -s], [b + w, Q, -s - 2], [b, Q, -s - 2], (s / 2) % 2 ? '#7d7468' : '#867c6f'); B.quad([a, Q - 0.5, -s], [a, Q, -s], [b, Q, -s - 2], [b, Q - 0.5, -s - 2], '#5a5048'); }
  { const a = X(S0, 1e-6) + A; B.quad([a, Q - 0.5, -S0], [a + Z - A, Q - 0.5, -S0], [a + Z - A, Q, -S0], [a, Q, -S0], '#5a5048'); }
  const piles = []; for (let s = S0 + 0.4; s < S1; s += 2.6) for (const o of [A + 0.35, A + 2.2]) piles.push([s, o]); for (let o = A + 2; o < 4; o += 2.4) piles.push([S0 + 0.3, o]);
  inst(new THREE.CylinderGeometry(0.22, 0.26, 4.6, 7), MAT.wood, piles, (o, [s, off], k, i) => { o.position.set(X(s, 1e-6) + off, 0.1, -s); o.rotation.y = i; k.set(i % 2 ? '#5f5248' : '#6b5c50'); }, { reach: 130 });
  for (let s = S0 + 1; s < S1; s += 7) { const x = X(s, 1e-6) + A + 0.5; B.rod([x, Q, -s], [x, Q + 0.75, -s], 0.2, '#3c3a40', 0.24, 7); }

  /* the steamship, held to the wharf by its ropes, one gangway down */
  const ship = steamship(LITE ? 46 : 50), sx = X(143, 1e-6) + A - 4.3, sz = -144; scene.add(ship); r.updates.push((t) => { ship.position.set(sx, -0.35 + Math.sin(t * 0.6) * 0.05, sz); ship.rotation.z = Math.sin(t * 0.5) * 0.003; });
  smoke(sx, 16.4, sz + 3, 5, '#8a9096', 1.6);
  for (const s of [121, 124]) { const x = X(s, 1e-6) + A + 0.5; B.rod([sx + 0.6, 6.4, -s - 1.5], [x, Q + 0.5, -s + 4], 0.05, '#b8aa8c', 0.05, 4); }
  const gx0 = sx + 3.3, gx1 = X(128, 1e-6) + 2.6; for (const q of [-0.6, 0.6]) B.rod([gx0, 6.3, -129 + q], [gx1, Q + 1, -127 + q], 0.04, '#d8d4c8', 0.04, 4).rod([gx0, 5.4, -129 + q], [gx1, Q + 0.1, -127 + q], 0.09, '#8a7a62', 0.09, 4); for (let i = 0; i < 14; i++) { const t = (i + 0.5) / 14; B.box(0.5, 0.08, 1.2, '#94846a', gx0 + (gx1 - gx0) * t, 5.4 + (Q + 0.1 - 5.4) * t, -129 + 2 * t); }

  /* sheds: the long one for goods and passengers, a smaller one at its near end */
  const shed = (s, off, len, deep, high, wall, doors, lit) => { const b = new Bag(), g = new Bag(), x = X(s, 1e-6) + off, f = -deep / 2; b.box(deep, high, len, wall, 0, 0, 0); for (let z = -len / 2 + 0.5; z < len / 2; z += 0.6) b.box(deep + 0.06, high, 0.06, dark(wall, 0.82), 0, 0, z); b.at(gable(deep + 1.4, 2.2, len + 0.8), '#4f525a', 0, high, 0).at(gable(deep - 0.2, 1.8, len + 0.86), dark(wall, 0.92), 0, high, 0);
    for (const z of doors) b.box(0.12, 2.8, 2.2, '#3f3a3a', f - 0.05, 0, z); for (let z = -len / 2 + 1.4; z < len / 2 - 1; z += 2.6) if (!doors.some((d) => Math.abs(d - z) < 1.7)) { b.box(0.12, 1.1, 1.2, dark(wall, 0.6), f - 0.03, 1.4, z); (lit ? g : b).at(new THREE.BoxGeometry(0.14, 0.9, 1), lit ? '#ffc070' : '#46525e', f - 0.05, 1.95, z, { boost: lit ? 1.5 : 1 }); b.box(0.16, 0.9, 0.06, dark(wall, 0.6), f - 0.07, 1.5, z); }
    for (const e of [-0.28, 0.28]) b.box(1.1, 1.2, 0.12, '#46525e', deep * e, 1.6, len / 2 + 0.02); const m = b.mesh(MAT.moving); m.position.set(x, Q, -s); if (g.p.length) m.add(g.mesh(MAT.glow)); scene.add(m); };
  shed(150, 12.4, 46, 9, 4.6, '#7d7266', [-18, -9, 0, 9, 18]); shed(108, 9.6, 17, 7.4, 3.5, '#8a7560', [-3.2], true);

  /* freight cars on the wharf track, and the town on the slope behind */
  railway({ X: (s) => X(s, 1e-6) + 17.4, B, inst }, { off: 0, y: Q + 0.1, from: 72, to: 176, gravel: '#6a645e' }); for (const [s, k] of [[88, '#6f3f38'], [97.4, '#5f5a50'], [120.6, '#6f3f38']]) { const m = car('box', k); m.position.set(X(s, 1e-6) + 17.4, Q + 0.2, -s); scene.add(m); }
  const town = [[80, 27, 2, '#8f7f6c'], [90, 30, 3, '#7a4f42'], [101, 27, 2, '#a09684'], [112, 31, 3, '#84766a'], [123, 28, 2, '#7a4f42'], [134, 32, 3, '#8f8474'], [146, 30, 2, '#94836c'], [158, 33, 3, '#7a4f42'], [170, 30, 2, '#8f7f6c'], [96, 42, 3, '#94836c'], [118, 43, 3, '#8a7c70'], [140, 45, 3, '#7a5448']].slice(0, LITE ? 9 : 12);
  town.forEach(([s, off, floors, wall], i) => building(home, s, off, { floors, wall, storey: 2.9, len: 8 + (i % 3), deep: 7, roof: '#4f525a', trim: '#b9b2a4', boards: LITE ? 0 : 0.5, bays: 4, across: i % 2 === 0, lit: i % 2 === 0, door: null, smokes: i % 4 === 0 }));

  /* lamps on the wharf */
  for (let s = 80; s < 176; s += 12) { const x = X(s, 1e-6) + 4.4; B.rod([x, Q, -s], [x, Q + 4.4, -s], 0.09, '#3c3a40', 0.07, 6).box(0.7, 0.1, 0.1, '#3c3a40', x - 0.3, Q + 4.3, -s); G.at(new THREE.SphereGeometry(0.24, 8, 6), '#ffd08a', x - 0.62, Q + 4.12, -s, { boost: 1.8 }); }
  { const l = new THREE.PointLight('#ffb868', 34, 20, 1.7); l.position.set(X(108, 1e-6) + 3.6, Q + 3.6, -110); scene.add(l); }

  /* people coming from the ship to the shed with bags and boxes; a few others on the wharf */
  const onWharf = (s, off, look, size) => { const m = folk(s, 0.5, look, size); m.position.x = X(s, 1e-6) + off; m.position.y = Q + size / 2 - 0.05; m.userData.y = m.position.y; };
  const coat = ['#33405c', '#4a4a52', '#3f4f5c', '#5a4a3c', '#2f3640', '#55606a'];
  [[125.4, 2.6], [123.6, 3], [121.8, 2.6], [120, 3.2], [118.4, 2.8], [116.8, 3.4], [115.2, 3], [113.4, 3.8], [112, 4.6], [126.8, 3.4]].slice(0, LITE ? 9 : 10).forEach(([s, off], i) => { onWharf(s, off, { skin: ['#dcae84', '#e2b890', '#d0a078'][i % 3], hair: '#1a1418', top: coat[i % 6], low: ['#33303a', '#3f3a40'][i % 2], hat: i % 4 === 3 ? undefined : ['#2a2428', '#4a4038', '#3a3a42'][i % 3], trim: coat[i % 6], long: i === 4 }, i === 6 ? 1.35 : 1.8); if (i % 2 === 0) { const x = X(s, 1e-6) + off - 0.75; B.box(0.5, 0.55, 0.75, i % 4 ? '#7a5a3e' : '#94724c', x, Q, -s + 0.3).box(0.54, 0.08, 0.79, '#4a3a30', x, Q + 0.25, -s + 0.3); } });
  onWharf(100.4, 1.6, { skin: '#e0ac84', hair: '#5a3a26', top: '#4a4a52', low: '#33303a', hat: '#2a2428', trim: '#4a4a52' }, 1.85); onWharf(98.6, 2.4, { skin: '#d8a27a', hair: '#3a2620', top: '#6b5a48', low: '#4a4238', hat: '#4a4038', trim: '#6b5a48' }, 1.85);
  for (const [s, off, h] of [[102.6, -1.6, 1], [103.8, -1.2, 1], [103.2, -1.4, 2], [94, 0, 1], [95.2, 0.4, 1], [96.2, -0.4, 1]]) { const x = X(s, 1e-6) + off; B.box(1.1, 1, 1.1, h % 2 ? '#8a7356' : '#7d6750', x, Q + (h - 1), -s).box(1.14, 0.1, 1.14, '#5f4f3e', x, Q + (h - 1) + 0.45, -s); }

  /* a small tug crossing, and rain */
  { const b = new Bag(); b.box(2.4, 1.1, 8, '#3a3a40', 0, -0.1, 0).at(new THREE.CylinderGeometry(1.2, 1.2, 1.1, 3), '#3a3a40', 0, 0.45, -4.4, { s: [1, 1, 1.4] }).box(1.8, 1.7, 3.4, '#c9c2b0', 0, 1, -0.6).box(2.1, 0.14, 3.8, '#6b5a48', 0, 2.7, -0.6).rod([0, 2.6, 0.4], [0, 4.6, 0.4], 0.32, '#2c2d34', 0.3, 9); const m = b.mesh(MAT.moving); scene.add(m); r.updates.push((t) => { const s = 176 - Math.abs(((t * 0.9 + 20) % 80) - 40); m.position.set(r.c(s) - 13, 0.1, -s); m.rotation.y = ((t * 0.9 + 20) % 80) < 40 ? 0 : Math.PI; }); }
  drift(few(520, 0.5), { colours: ['#c9d6de', '#aebcc6'], size: 0.055, vel: [0.8, -15, 0.4], box: [44, 24, 46], sway: 0.05 });
}
