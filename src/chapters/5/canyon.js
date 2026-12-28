/**
 * The Fraser Canyon in British Columbia, November 1885: the railway beside the river, an evening in late autumn. What the picture rests on:
 * - the track on a ledge above the river, tunnels through the cliffs, a wooden trestle over the Scuzzy River where it meets the Fraser, photographed about 1885: McCord Museum, "C.P.R. trestle over the Scuzzy River"; Dictionary of Canadian Biography, "Andrew Onderdonk";
 * - Chinese railway workers living and working along this stretch: Royal BC Museum, photograph of the Chinese community at Keefers, 1885 (log cabins; others lived in tents or boxcars); Library of Trinity College Dublin, photograph of a camp of Chinese railway workers in the canyon, 1891;
 * - engines of the "American" type with four driving wheels on the early Canadian Pacific: Ingenium collection, engine 7.
 * The government built this part and gave it to the company: it is some of the "713 miles of finished track" on the card.
 * The workers wear plain jackets, trousers and felt hats, and do ordinary track work. The last spike was driven far from here and is not drawn.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, few, gable, noise, smooth } from '../../journey/kit.js';
import { building, car, clearAir, railway, runTrain } from './parts.js';

const c = bend(4, 1.5, 0.9), W = 12, OFF = 8, TOP = 5.05, GAP = 131, IN = 164, OUT = 46;
const hump = (s, at, wide) => Math.exp(-(((s - at) / wide) ** 2));
export default {
  len: 214, stop: 104, side: 1, view: { from: [-6.5, 6.2, 13], look: [12, 7.4, -15] }, tall: { from: [-5.4, 6.6, 13], look: [12.6, 5, -13] }, hills: 2.1,
  c, w: () => W, hill: 16, rocks: 170, seed: 58, trees: 300, ever: 0.72, woods: 1.1, lamp: 0,
  clear: (x, s, side) => (side > 0 ? smooth(15, 11, x - c(s) - W) : 0),
  raise: (dx, s, d) => {
    if (dx < 0) return smooth(1, 26, d) * 15 + smooth(20, 50, d) * 14;
    const creek = hump(s, GAP, 8.5), ledge = smooth(0.4, 4.2, d) * 3.9, cliff = smooth(12.5, 34, d) * (19 + noise(s * 0.07, 6) * 9) + smooth(30, 62, d) * 12;
    const spur = (hump(s, IN + 13, 11) + hump(s, OUT - 14, 11)) * smooth(2, 8, d) * 15;
    return ledge * (1 - creek * 0.96) + cliff * (1 - creek * 0.8) + spur;
  },
  leaf: ['#e0a02c', '#c97a24', '#e8bc48', '#b8662a', '#d9912f'], spruce: '#1f4f42',
  ground: ['#8f8574', '#7f7a50', '#8c7f5c', '#746e6c'], grass: ['#a8924e', '#8f8a4a', '#bfa258', '#7a7c46'],
  water: ['#1c4a52', '#4b8a86', '#ffe0a8', '#8a8468'], sky: ['#2a4f94', '#7a9cc4', '#ffd79a'], sun: [-0.34, 0.16, '#ffd488'], disc: 0.04,
  cloud: ['#ffe6c0', '#8c86a4'], cover: 0.62, range: '#5a6a80', shafts: 0.26, lift: '#4a4a70', light: ['#ffcf90', 3, [-10, 9, 6]], fill: ['#bccbe0', '#7a6a50', 1.6], fog: '#dcc4a4',
  build,
};

function build(p) {
  const { r, scene, rand, B, X, Y, folk, smoke, fire, inst, drift } = p, at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; }, home = { scene, X, Y, smoke }; clearAir(scene);
  const bridge = (s) => Math.abs(s - GAP) < 14;
  railway({ X, B, inst }, { off: OFF, y: TOP, from: OUT - 8, to: IN + 6, skip: bridge });

  /* the trestle: tall wooden legs every few metres, cross pieces between them */
  const wood = '#a5835a', old = '#86684a';
  for (let s = GAP - 14; s <= GAP + 14.1; s += 3.5) {
    const x = X(s, OFF), y = Math.min(TOP - 0.9, Y(x, s)) - 0.4; B.box(3.4, 0.34, 0.4, old, x, TOP - 0.62, -s);
    for (const q of [-1, 1]) B.rod([x + q * (1 + (TOP - y) * 0.22), y, -s], [x + q, TOP - 0.5, -s], 0.17, wood, 0.15, 5).rod([x + q * 0.4, y, -s], [x + q * 0.35, TOP - 0.5, -s], 0.15, wood, 0.15, 5);
    if (TOP - y > 2) { const w = 1 + (TOP - y) * 0.2; B.rod([x - w, y + 0.6, -s + 0.15], [x + 1, TOP - 0.8, -s + 0.15], 0.08, old, 0.08, 4).rod([x + w, y + 0.6, -s - 0.15], [x - 1, TOP - 0.8, -s - 0.15], 0.08, old, 0.08, 4); }
    if (s < GAP + 13) { const x2 = X(s + 3.5, OFF); for (const q of [-0.85, 0.85]) B.rod([x + q, TOP - 0.3, -s], [x2 + q, TOP - 0.3, -s - 3.5], 0.17, wood, 0.17, 4); B.rod([x - 1.5, TOP - 1, -s], [x2 - 1.5, TOP - 2.6, -s - 3.5], 0.07, old, 0.07, 4); }
  }

  /* rough rock: on the cliff, and around the mouths of the tunnels */
  const crags = [], crag = (x, y, z, q) => crags.push([x, y, z, q]);
  for (let i = 0; i < few(620, 0.6); i++) { const s = 50 + rand() * 130, o = 12.5 + rand() ** 1.4 * 40, x = X(s, o); if (Math.abs(s - GAP) > 6 || o > 26) crag(x, Y(x, s) - 0.3, -s, 0.7 + rand() ** 2 * 2.4); }

  /* the tunnels: a timber face and a dark opening where the track goes into the rock */
  for (const [s, q] of [[IN, 1], [OUT, -1]]) { const at0 = s - q * 5, x = X(at0, OFF), z = -at0, b = '#6f5a46'; B.box(4, 5.2, 0.6, '#0f0d12', x, TOP - 0.3, z - q * 0.5); for (const e of [-2.3, 2.3]) B.box(0.6, 5.6, 0.9, b, x + e, TOP - 0.5, z); B.box(5.8, 0.8, 1, b, x, TOP + 5, z); for (let i = 0; i < 26; i++) crag(x + (rand() - 0.5) * 12, TOP + 5.8 + rand() * 3, z - q * (1 + rand() * 2), 1 + rand()); for (const e of [-1, 1]) for (let i = 0; i < 12; i++) crag(x + e * (3.9 + rand() * 3), TOP - 0.5 + rand() * 6, z - q * (0.9 + rand() * 1.5), 1 + rand()); }

  inst(new THREE.IcosahedronGeometry(1, 0), MAT.rock, crags, (o, [x, y, z, q], k, i) => { o.position.set(x, y, z); o.scale.set(q * 1.1, q * (0.8 + (i % 4) * 0.25), q); o.rotation.set(i * 1.3, i * 2.1, i * 0.7); k.set(['#857d78', '#746d6b', '#968d84', '#69646a'][i % 4]); }, { reach: 130 });

  /* a train. With reduced motion it stands on the trestle. */
  runTrain(p, { off: OFF, y: TOP, wood: true, speed: 4.2, head: (t) => 62 + ((t * 4.2 + 77) % 150), seen: [OUT + 5, IN - 4.4], cars: [car('box', '#7d3f33'), car('coach', '#6f3a34'), ...(LITE ? [] : [car('coach', '#6f3a34')])] });

  /* the creek comes down to the river under the trestle */
  { const n = 12, pt = (i) => { const o = 1 + i * 2.6, s = GAP + Math.sin(i * 0.9) * 0.9, x = X(s, o); return [x, Y(x, s) + 0.14, -s]; }; for (let i = 0; i < n; i++) { const a = pt(i), b = pt(i + 1), w = 2.4 - i * 0.1; B.quad([a[0], a[1], a[2] + w], [b[0], b[1], b[2] + w], [b[0], b[1], b[2] - w], [a[0], a[1], a[2] - w], i % 2 ? '#8fc2c0' : '#a9d4d0'); } }
  const boulders = []; for (let i = 0; i < few(170, 0.6); i++) { const s = 56 + rand() * 120, o = 0.2 + rand() ** 1.4 * 3; boulders.push([s, o, 0.2 + rand() ** 2 * 0.75]); }
  inst(new THREE.IcosahedronGeometry(1, 1), MAT.rock, boulders, (o, [s, off, q], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y - q * 0.12, z); o.scale.set(q * 1.3, q * 0.85, q); o.rotation.set(i, i * 2, 0); k.set(['#8a827a', '#77706c', '#9c9286'][i % 3]); });

  /* the workers' camp on the ledge: two log cabins and tents */
  building(home, 97, 13.2, { len: 5, deep: 4, storey: 2.1, peak: 1.7, wall: '#8a6a48', roof: '#6b5a48', boards: 0.3, trim: '#a5835a', bays: 2, chimneys: [0.3], chimney: '#4a4448', smokes: true });
  building(home, 88, 13.4, { len: 5.4, deep: 4, storey: 2.1, peak: 1.7, wall: '#947350', roof: '#75624e', boards: 0.3, trim: '#a5835a', bays: 2, chimneys: [-0.3], chimney: '#4a4448' });
  const tent = (s, off, a) => { const [x, y, z] = at(s, off), b = new Bag(); b.at(gable(3, 2.3, 3.6), '#ddd3bd', 0, 0, 0).box(0.8, 1.6, 0.06, '#8f8674', 0, 0, 1.8); for (const e of [-1.8, 1.8]) b.rod([0, 0, e], [0, 2.7, e], 0.05, '#7a5a3e', 0.05, 4); const m = b.mesh(MAT.moving); m.position.set(x, y - 0.1, z); m.rotation.y = a; scene.add(m); };
  tent(104.4, 13.4, 0.2); tent(109.6, 13.6, -0.15); fire(107, 12);

  /* workers by the track with shovels, bars and a hand cart. Kept to the river side, clear of the train. */
  const cloth = [['#33405c', '#3f3a40'], ['#4a5568', '#5a4a3c'], ['#5a4a3c', '#33405c'], ['#6b6458', '#3f3a40'], ['#3f4f5c', '#4a4238']];
  [[110, 4.7], [111.7, 4.4], [113.2, 4.8], [115.2, 4.5], [106, 4.6], [103.2, 4.8], [105.2, 12.2], [108.4, 12.8], [99, 11.2]].slice(0, LITE ? 8 : 9).forEach(([s, off], i) => folk(s, off, { skin: ['#dcae84', '#d0a078', '#e2b890'][i % 3], hair: '#1a1418', top: cloth[i % 5][0], low: cloth[i % 5][1], hat: i % 3 === 2 ? undefined : ['#4a4038', '#5f5244', '#3a3430'][i % 3], trim: cloth[i % 5][0], pose: i === 1 || i === 4 ? 1 : 0 }, 1.8));
  folk(101, 4.9, { skin: '#e0ac84', hair: '#5a3a26', top: '#7a4a34', low: '#3f3a40', hat: '#2a2428', trim: '#c9b48a' }, 1.85);
  for (const [s, off, k] of [[110.7, 4.5, 0.35], [112.5, 4.6, -0.3], [114.3, 4.6, 0.25], [105.5, 4.7, -0.35]]) { const [x, y, z] = at(s, off); B.rod([x, y, z], [x + k, y + 1.7, z + 0.1], 0.035, '#a5835a', 0.03, 4).box(0.26, 0.34, 0.08, '#5a5a62', x, y - 0.02, z); }
  { const [x, y, z] = at(117.6, 4.4); B.box(1.5, 0.12, 2, wood, x, y + 0.55, z); for (const q of [-0.8, 0.8]) for (const e of [-0.6, 0.6]) B.at(new THREE.CylinderGeometry(0.34, 0.34, 0.1, 10), '#4a4448', x + q, y + 0.34, z + e, { rz: Math.PI / 2 }); for (let i = 0; i < 5; i++) B.box(0.24, 0.16, 2.1, i % 2 ? '#6b5240' : '#7d6350', x - 0.5 + i * 0.26, y + 0.68 + (i % 2) * 0.02, z); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const [x, y, z] = at(121.2, 5); if (j % 2) B.box(2.2, 0.16, 0.25, '#6b5240', x, y + j * 0.18, z - 0.9 + i * 0.36); else B.box(0.25, 0.16, 2.2, '#7d6350', x - 0.9 + i * 0.36, y + j * 0.18, z); }

  drift(few(130), { colours: ['#e0a02c', '#c97a24', '#e8bc48'], size: 0.13, vel: [0.7, -0.6, 0.3], box: [50, 20, 48], sway: 2.2 });
}
