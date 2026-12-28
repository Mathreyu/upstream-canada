/**
 * 1876, the North Saskatchewan River at Fort Carlton, just after sunrise in August. What the picture rests on:
 * - about 250 lodges of Cree people camped near the fort; horses and many carts; meadows with clumps of trees and hills behind: Alexander Morris, "The Treaties of Canada", chapter 9 (University of Victoria copy), with the secretary's account;
 * - the fort: in the river valley by a natural ford, a stockade with bastions, houses of squared logs set in grooved posts: Canadian Register of Historic Places, "Fort Carlton Provincial Park".
 * The talks were held at another camp, about a mile and a half from the fort. They are not drawn: no tent for the talks, no pipe, no flag, no regalia, no portrait.
 * About twenty lodges stand for many; the number is not on a card. The lodges are plain, because the text read does not say if any were painted.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { bend, few, hash, noise, smooth } from '../../journey/kit.js';
import { animal, grain, logHouse, shoreCanoe, woodCart } from '../../journey/settle.js';
import { lodge, stakes } from './parts.js';

const c = bend(7, 3, 1.4), W = 16;
export default {
  len: 214, stop: 106, side: 1, view: { from: [-6.5, 7, 13], look: [14, 4.4, -14] }, tall: { from: [-5, 7, 13], look: [15.6, 2.4, -6.5] }, open: true, hills: 0.35,
  c, w: () => W, hill: 6, rocks: 60, seed: 76, trees: 420, ever: 0.08, woods: 0.95, lamp: 0,
  clear: (x, s, side) => { const off = Math.abs(x - c(s)) - W; if (side > 0 && off < 47 && Math.abs(s - 126) < 60) return 1; return noise(x * 0.05 + 3, s * 0.05) > 0.5 ? 0 : 1; },
  raise: (dx, s, d) => smooth(44, 76, d) * (11 + noise(s * 0.04, 3) * 7) + (dx < 0 ? smooth(6, 26, d) * 9 : 0),
  leaf: ['#6f8f4a', '#86a050', '#5c7f48', '#a3a858', '#7a9450'], spruce: '#35604e',
  ground: ['#a4906e', '#94934f', '#a99a58', '#7c7a4c'], grass: ['#a8a456', '#94984e', '#bdb064', '#848c4a'],
  water: ['#3a3f5e', '#77708c', '#ffd6c4', '#94826a'], sky: ['#4a5f9e', '#b49ac0', '#ffc9ac'], sun: [0.2, 0.075, '#ffd2a0'], disc: 0.045,
  cloud: ['#ffd9cc', '#8f80a8'], cover: 0.64, range: '#7f7492', shafts: 0.3, lift: '#5c5278', light: ['#ffc9a0', 2.7, [7, 7, -8]], fill: ['#c9bfe0', '#94785a', 1.75], fog: '#f2c4b4',
  build,
};

function build({ r, scene, rand, B, X, Y, folk, smoke, inst, drift }) {
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; }, home = { scene, X, Y, smoke };

  /* lodges on the flat, in loose groups, each door turned its own way */
  const camp = [[92, 13], [97.5, 20], [87, 24], [103, 12], [108.6, 18.6], [101, 29], [114, 12.4], [112.6, 27], [120, 20], [94, 35], [107, 37], [121, 33], [131.6, 22], [125, 25], [134.6, 31], [126.6, 13.4], [64, 14], [116, 42], [129, 41], [88, 43]].slice(0, LITE ? 15 : 20).map(([s, o]) => [s, o, rand(), 0.9 + rand() * 0.25]);
  inst(lodge(), MAT.moving, camp, (o, [s, off, a, q], k) => { const [x, y, z] = at(s, off); o.position.set(x, y - 0.05, z); o.rotation.y = (a - 0.5) * 1.5; o.scale.set(q, q * (0.95 + a * 0.12), q); k.set('#fff').multiplyScalar(0.9 + a * 0.14); }, { reach: 150 });
  camp.forEach(([s, off, , q], i) => { if (i % (LITE ? 4 : 3) === 0) { const [x, y, z] = at(s, off); smoke(x - 0.1, y + 4.6 * q, z, LITE ? 3 : 4, '#e6d8dc', 0.8); } });

  /* the fort upstream: a stockade with square corner towers, log houses inside */
  const F = [[140, 15], [172, 15], [172, 42], [140, 42], [140, 15]]; stakes({ X, Y, inst, rand }, F, { gate: [156, 15] });
  for (const [s, o] of F.slice(0, 4)) { const [x, y, z] = at(s, o); for (let i = 0; i < 9; i++) B.box(3.3 - (i % 2) * 0.1, 0.5, 3.3 - (i % 2) * 0.1, i % 2 ? '#9a7e5c' : '#866c4e', x, y - 0.3 + i * 0.5, z); B.at(new THREE.ConeGeometry(3, 1.7, 4), '#75655a', x, y + 5, z, { ry: Math.PI / 4 }); }
  { const [x, y, z] = at(156, 15); for (const q of [-1.8, 1.8]) B.box(0.4, 4.6, 0.4, '#6f5840', x, y - 0.2, z + q); B.box(0.5, 0.4, 4.4, '#6f5840', x, y + 4.2, z); }
  const look = { posts: true, wall: '#a8906c', roof: '#7f7064', peak: 2.7, high: 3.4, len: 8, deep: 6 }; logHouse(home, 148, 24, look); logHouse(home, 163, 24, { ...look, shift: 2 }); logHouse(home, 156, 36, { ...look, len: 11, high: 4.2 });

  /* carts on their shafts, horses in the meadow, two boats on the shore */
  for (const [s, off, a, o] of [[99.4, 8.6, 0.8, { load: true }], [106.8, 8.2, 2.6, {}], [117.6, 8, -0.6, { cover: true }], [133, 10.6, 1.5, { load: true }], [135.4, 13, 0.3, {}]]) { const m = woodCart(o), [x, y, z] = at(s, off); m.position.set(x, y + 0.02, z); m.rotation.set(-0.2, a, 0, 'YXZ'); scene.add(m); }
  for (const [s, off, a, k] of [[110.4, 7.4, 0.9, '#5a3a28'], [112.8, 6, 2.3, '#8a5a3a'], [123, 7.6, 1.7, '#c9a878'], [125.4, 9.6, -0.6, '#3f2e28'], [96, 6.4, 2.8, '#7a4f34'], [131, 6.6, 0.3, '#a07850'], [104, 23, 1.2, '#4a3428']].slice(0, LITE ? 5 : 7)) animal(r, scene, 'horse', ...at(s, off), a, { colour: k });
  for (const [s, a] of [[119.6, 1.1], [103.4, 1.3]]) { const m = shoreCanoe('#c49a6a'), [x, y, z] = at(s, 0.7); m.position.set(x, y + 0.08, z); m.rotation.set(0, a, 0.05); scene.add(m); }

  const tall = []; for (let i = 0; i < few(2100, 0.4); i++) { const s = 56 + rand() * 134, off = 2.4 + rand() ** 1.2 * 46; if (hash(Math.round(s), Math.round(off)) > 0.35 && !camp.some(([a, o]) => Math.hypot(a - s, o - off) < 2.4) && !(s > 138 && s < 174 && off > 13 && off < 44)) tall.push([s, off, rand()]); }
  inst(grain(), MAT.crop, tall, (o, [s, off, q], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y, z); o.scale.set(1.4, 0.5 + q * 0.4, 1.4); k.set(['#b8ac62', '#a39e58', '#c9b86e', '#8f9452'][i % 4]); }, { shadow: false, reach: 90, small: true });

  /* an ordinary morning in the camp: people walk, carry water and talk; one trader from the fort */
  const tone = ['#a8704a', '#b07a52', '#9a6440'];
  [[105, 9.6, { top: '#a4693a', low: '#6b4630', long: true }], [106, 10.4, { top: '#4f6f8f', low: '#8c5a34' }], [111, 9.4, { top: '#d8b27a', low: '#7a4a29' }], [116, 9.6, { top: '#7a3a34', low: '#7a3a34', long: true }], [117, 10.4, { top: '#c2965c', low: '#6b4630', long: true }], [98, 9.8, { top: '#e4dcc8', low: '#5a4a3c' }], [121.6, 9.6, { top: '#35507a', low: '#5a4a3c', hat: '#3a3034' }], [122.6, 10.4, { top: '#b5814a', low: '#7a4a29' }], [108.4, 3, { top: '#8a5a3a', low: '#8a5a3a', long: true }], [131.6, 9, { top: '#5a4a6a', low: '#4a4238', hat: '#2a2428', skin: '#e0ac84', hair: '#5a3a26' }]]
    .forEach(([s, off, o], i) => folk(s, off, { skin: tone[i % 3], hair: '#1f1820', trim: ['#e8dcc0', '#c9b08a'][i % 2], ...o }, 1.85));
  for (const [s, off, top] of [[107.4, 3.6, '#c98a4a'], [115.2, 8.4, '#7f9a6a'], [104, 8.6, '#4f6f8f']]) folk(s, off, { skin: '#a8704a', hair: '#1f1820', top, low: '#6b4630', trim: '#e8dcc0' }, 1.28);
  drift(few(120), { colours: ['#ffe8e0', '#f6d8e0'], size: 0.1, vel: [0.35, 0.02, 0.1], box: [50, 7, 50], sway: 2.4 });
}
