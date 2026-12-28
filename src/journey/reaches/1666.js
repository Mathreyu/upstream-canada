/**
 * 1666, farms on the St. Lawrence near Quebec City, a summer day. What the picture rests on:
 * - farms along the river bank, newly cleared fields of wheat, oats and buckwheat, some pigs and cattle, thick woods behind: Christopher Moore, "Making it Count", Canada's History;
 * - low houses of stacked squared logs on a stone foundation, gable roofs of planks, shingles or thatch, stone or clay chimneys: Virtual Museum of New France, "Vernacular Architecture".
 * The farms are not a count. Stumps stand for new clearing.
 */
import { THREE, MAT, LITE } from '../view.js';
import { bend, few, floatingTiles, hash, smooth } from '../kit.js';
import { animal, grain, logHouse, railFence, shoreCanoe } from '../settle.js';
import { FARM } from '../../data/stops.js';

const edge = (s) => smooth(78, 66, Math.abs(s - 124)); // the cleared stretch of the bank
export default {
  len: 214, stop: 108, side: 1, view: { from: [-6, 7.4, 12.5], look: [14.5, 3.4, -13] }, tall: { from: [-5.2, 7.4, 12.5], look: [15.2, 3.4, -11] },
  c: bend(6, 3, 2.2), w: () => 14, hill: 11, seed: 66, trees: 700, ever: 0.4, woods: 0.95, lamp: 0,
  clear: (x, s, side) => (side > 0 ? edge(s) * smooth(37, 31, x - bend(6, 3, 2.2)(s) - 14) : 0),
  raise: (dx, s, d) => (dx > 0 ? edge(s) * smooth(7, 34, d) * 3.4 : 0),
  leaf: ['#3f8a3c', '#5fa03f', '#2f7440', '#74ac48', '#4c9244'], spruce: '#1f5e44',
  ground: ['#c9ae7c', '#83ab48', '#9aae50', '#5d6f3c'], grass: ['#86b04a', '#9cbc55', '#6f9a44', '#c2c265'],
  water: ['#0c4468', '#2a86a8', '#d6ecee', '#8a9a74'], sky: ['#1f68c0', '#66b0e4', '#d4e8ea'], sun: [-0.24, 0.32, '#fff0c4'], disc: 0.032,
  cloud: ['#ffffff', '#a9bfd6'], cover: 0.62, range: '#4a7f94', shafts: 0.14, lift: '#41587e', light: ['#fff0cc', 3.1, [-9, 12, 7]], fill: ['#cfe4f4', '#8c9450', 1.55], fog: '#cbe0e2',
  build,
};

function build({ r, scene, rand, B, X, Y, folk, smoke, inst, drift }) {
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };
  const home = { scene, X, Y, smoke };
  logHouse(home, 82, 11, { wall: '#9a7348', roof: '#b39a5e', shift: 1.2 });
  logHouse(home, 107, 13, { wall: '#ab8456', roof: '#8d7a62', turn: 0.06 });
  logHouse(home, 127, 11.5, { wall: '#94704a', roof: '#b8a062', chimney: '#b08f6c', turn: -0.05, len: 6 });
  logHouse(home, 150, 12, { wall: '#a57e50', roof: '#857460', shift: 1.4 });
  logHouse(home, 173, 11, { wall: '#9a7348', roof: '#b39a5e' });

  /* long narrow fields that run back from the river, one crop each */
  const wheat = [], oats = [], green = [], bloom = [], gap = LITE ? 1.05 : 0.72;
  const strip = (list, s0, s1, o0, o1, w = 1) => { for (let s = s0; s < s1; s += gap * w) for (let o = o0; o < o1; o += gap * w) if (hash(s * 3, o * 3) > 0.05) list.push([s + (rand() - 0.5) * 0.3, o + (rand() - 0.5) * 0.3, rand()]); };
  strip(oats, 87.5, 99, 6, 30); strip(wheat, 112.5, 121, 8, 30); strip(green, 132.5, 142, 7, 30); strip(oats, 156, 167, 8, 30, 1.25); strip(wheat, 66, 77, 8, 28, 1.25);
  const G = grain(), put = (hues, tall, wide = 1) => (o, [s, off, q], c, i) => { const [x, y, z] = at(s, off); o.position.set(x, y, z); o.scale.set(wide * 1.25, tall * (0.86 + q * 0.28), wide * 1.25); c.set(hues[i % hues.length]); };
  inst(G, MAT.crop, wheat, put(['#e2b341', '#d8a636', '#ecc65a', '#cf9b30'], 1), { shadow: false, reach: 96 });
  inst(G, MAT.crop, oats, put(['#d9c98a', '#c6c27c', '#e3d59c', '#b9bb74'], 0.86), { shadow: false, reach: 96 });
  inst(G, MAT.crop, green, put(['#5f9a42', '#4f8a3e', '#8a6a44', '#6fa648'], 0.62, 1.15), { shadow: false, reach: 96 });
  for (const e of green) if (e[2] > 0.25) bloom.push(e);
  inst(new THREE.IcosahedronGeometry(1, 0), MAT.rock, bloom, (o, [s, off, q], c, i) => { const [x, y, z] = at(s, off); o.position.set(x + (q - 0.6) * 0.3, y + 0.62 + q * 0.16, z); o.scale.set(0.15, 0.1, 0.15); c.set(i % 5 ? '#fbf7f0' : '#f3c4cc'); }, { shadow: false, reach: 80, small: true });

  /* stumps where the woods stood a few years ago */
  const stumps = []; for (let i = 0; i < 60; i++) stumps.push([62 + rand() * 124, 27 + rand() * 8, rand()]); for (const e of [[103, 22, 0.6], [101.5, 18, 0.3], [123, 24, 0.7], [125.5, 21, 0.4], [148, 5.4, 0.5], [104.5, 27, 0.9]]) stumps.push(e);
  inst(new THREE.CylinderGeometry(0.3, 0.4, 0.62, 7), MAT.wood, stumps, (o, [s, off, q], c) => { const [x, y, z] = at(s, off); o.position.set(x, y + 0.2, z); o.scale.setScalar(0.8 + q * 0.6); c.set('#8a6848'); }, { reach: 110 });

  /* the pen by the water, with a few animals */
  railFence({ X, Y, B }, [[113, 2.4], [122.5, 2.4], [122.5, 7.4], [113, 7.4], [113, 2.4]]); railFence({ X, Y, B }, [[87, 5.4], [99.5, 5.4], [99.5, 30]]); railFence({ X, Y, B }, [[132, 6.4], [142.5, 6.4]]);
  const beast = (kind, s, off, a, o) => animal(r, scene, kind, ...at(s, off), a, o);
  beast('cow', 114.8, 4.2, 1.9, { patch: '#e8d9c0' }); beast('cow', 118.4, 5.4, -1.1, { colour: '#8a5530' }); beast('pig', 120.4, 3.6, 0.6); beast('pig', 121.3, 4.9, 2.4, { colour: '#b98676' }); beast('pig', 104.6, 6.6, -0.8);

  /* firewood, a boat and two bark canoes on the shore */
  for (const [s, off] of [[103.4, 11], [130.6, 10], [147, 9.6]]) { const [x, y, z] = at(s, off); for (let j = 0; j < 4; j++) for (let i = 0; i < 6 - j; i++) B.at(new THREE.CylinderGeometry(0.13, 0.13, 1.3, 6), (i + j) % 2 ? '#9a7450' : '#7d5a3c', x, y + 0.14 + j * 0.23, z + (i + j / 2) * 0.27 - 0.7, { rz: Math.PI / 2 }); }
  [[109.4, 0.7, 1.25, '#cda472'], [127, 0.6, 1.1, '#bd9260']].forEach(([s, off, a, c]) => { const m = shoreCanoe(c), [x, y, z] = at(s, off); m.position.set(x, y + 0.08, z); m.rotation.set(0, a, 0.05); scene.add(m); });

  /* people at work: plain linen and wool */
  const cloth = (top, low, more) => ({ skin: '#e0ac84', hair: '#5a3a26', top, low, trim: '#f0e4c8', ...more });
  [[109.8, 5.4, cloth('#8a5a44', '#5a4a3c', { hat: '#c9a45c' })], [111.2, 6.2, cloth('#4f6f8f', '#4f6f8f', { long: true, hair: '#efe6d4' })], [100.6, 8, cloth('#d9ccb0', '#6b5844', { hat: '#c9a45c' })], [86.6, 9, cloth('#a8553f', '#a8553f', { long: true, hair: '#efe6d4' })], [124.4, 6.4, cloth('#c9bb98', '#5f5240', { hair: '#3a2a20' })], [131.4, 13, cloth('#6f7f5a', '#5a4a3c', { hat: '#8a7350' })], [106, 5.2, cloth('#7a5a6c', '#7a5a6c', { long: true, hair: '#efe6d4' })], [154.4, 9, cloth('#d9ccb0', '#5a4a3c', { hat: '#c9a45c' })]].forEach(([s, off, look]) => folk(s, off, look, 1.85));
  for (const [s, off, top] of [[110.6, 4.4, '#c98a4a'], [105, 4.6, '#7f9a6a']]) folk(s, off, cloth(top, '#5a4a3c', { hair: '#8a5a34' }), 1.25);

  r.tiles = floatingTiles(r, FARM);
  drift(few(60), { colours: ['#fff6cf', '#ffffff'], size: 0.09, vel: [0.5, 0.02, 0.15], box: [46, 12, 46], sway: 2 });
}
