/**
 * July 1962, Saskatoon: the South Saskatchewan River and the hospital on its bank. What the picture rests on:
 * - a hospital on the river bank, opened in 1955, faced with pale limestone, many wings, a notched roofline and an arched entrance: City of Saskatoon heritage register, "Royal University Hospital"; Wikipedia, same title; MemorySask (six storeys, seven wings);
 * - the University Bridge beside it, 1916, a row of arches that step down across the water: Discover Saskatoon, "Why is Saskatoon called the city of bridges?".
 * Simplified: one main block and four of the wings. Nobody is shown on strike and nobody is shown ill: the first card is a guess about what doctors did.
 * No flag: Canada's present flag dates from 1965.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { bend, few, noise, smooth } from '../../journey/kit.js';
import { archBridge, archPane, block, car, clearAir, crowd, lamps, park, spot, streetTrees, strip, traffic } from './parts.js';

const c = bend(5, 2, 1.1), W = 14, near = (s) => smooth(78, 60, Math.abs(s - 130));
export default {
  len: 216, stop: 106, side: 1, view: { from: [-6.5, 6.6, 13], look: [15, 6, -15] }, tall: { from: [-5, 6.6, 13], look: [18, 5.6, -15] }, open: true, hills: 0.14,
  c, w: () => W, hill: 2, rocks: 40, seed: 62, trees: 330, ever: 0.05, lamp: 0,
  clear: (x, s, side) => { const off = Math.abs(x - c(s)) - W, wood = off < 16 && noise(s * 0.06, side * 5 + 3) > 0.36 && !(side > 0 && Math.abs(s - 130) < 62); return wood ? 0 : 1; },
  raise: (dx, s, d) => (dx > 0 ? smooth(3, 15, d) * 2.2 * near(s) : smooth(4, 20, d) * 1.6),
  leaf: ['#5fae3c', '#7cc048', '#469a3c', '#95c850', '#58a344'], spruce: '#2a6a4e',
  ground: ['#cdb98c', '#7fb84a', '#a8c258', '#8a9a48'], grass: ['#86c04a', '#a2cc58', '#6fae40', '#c8cf6a'],
  water: ['#1a5a70', '#4a9aa6', '#e4f4f8', '#a89f78'], sky: ['#0f58c0', '#3f9ae8', '#c8ecfa'], sun: [0.3, 0.62, '#fff8e0'], disc: 0.03,
  cloud: ['#ffffff', '#a4c4e4'], cover: 0.62, range: '#86a878', shafts: 0.05, lift: '#3a5a8a', light: ['#fffaf0', 3.4, [-7, 15, 6]], fill: ['#d4ecfc', '#9aa862', 1.65], fog: '#c4e6f4',
  build,
};

function build(p) {
  clearAir(p);
  const { B, X, Y, inst, rand, drift } = p, at = spot(p), stone = '#dcd3bf', pale = '#efe8d8', win = { deep: 11, wall: stone, trim: pale, gap: 2.4, w: 1.15, h: 1.25, glass: '#4c7694' };
  const ground = Y(X(130, 30), 130) - 0.3, z = (s) => -s;

  /* the hospital: a tall middle, two long wings, two arms that come forward */
  const f = X(130, 31);
  block(B, f, ground, z(131), { ...win, len: 19, floors: 6, castle: true, skip: (r, i, n) => r < 2 && Math.abs(i - (n - 1) / 2) < 1.6 });
  block(B, f + 1.5, ground, z(149), { ...win, len: 17, floors: 5, castle: true }); block(B, f + 1.5, ground, z(113), { ...win, len: 17, floors: 5, castle: true });
  block(B, f - 7.5, ground, z(162), { ...win, deep: 20, len: 9, floors: 4, castle: true }); block(B, f - 7.5, ground, z(100), { ...win, deep: 20, len: 9, floors: 4, castle: true });
  B.box(3.4, 7.4, 8, pale, f - 0.9, ground, z(131)).box(3.9, 0.5, 8.6, stone, f - 0.9, ground + 7.3, z(131)).box(3.6, 0.3, 8.2, '#b8ad96', f - 0.9, ground + 6.5, z(131)); archPane(B, f - 2.65, ground + 0.5, z(131), 4, 2.9, { trim: '#b8ad96', glass: '#2f4a60' }); for (let q = -3.6; q <= 3.6; q += 1.2) B.box(0.5, 0.6, 0.7, pale, f - 2.5, ground + 7.8, z(131) + q);
  for (let i = 0; i < 4; i++) B.box(0.7, 0.18 * (4 - i), 6, '#cfc8b8', f - 3 - i * 0.6, ground, z(131));
  B.box(4, 2.4, 5, stone, f + 5, ground + 14.2, z(131)).box(4.4, 0.3, 5.4, pale, f + 5, ground + 16.5, z(131));

  /* the drive, a path by the water, cars of the time */
  strip(p, 14, 6, '#6a7078', { s0: 60, s1: 196 }); strip(p, 13.4, 0.4, '#d8d8d0', { s0: 60, s1: 196, up: 0.14 }); strip(p, 20.2, 1.2, '#d8d8d0', { s0: 60, s1: 196, up: 0.12 }); strip(p, 5.4, 1.4, '#dccfb0', { s0: 60, s1: 196 });
  for (let q = 0; q < 8; q++) { const a = X(131, 21.2) + q * 1.0; B.box(1.02, 0.08, 4.2, '#dcd8cc', a, Y(a, 131) + 0.02, z(131)); }
  [['fin', '#e4e6e2', 97, '#5fa8b0'], ['fin', '#b8453c', 104, '#f2efe6'], ['pickup', '#4f7f6a', 111], ['fin', '#3f5f8f', 142, '#dfe6ea'], ['bug', '#d9c58a', 149], ['fin', '#e8dcb4', 156]].forEach(([k, a, s, b]) => park(p, car(k, a, b), s, 18.9));
  traffic(p, [[car('fin', '#6fb0a8', '#f4f0e4'), 15.6, 10, 1], [car('fin', '#2f3f52'), 15.6, 74, 1]].slice(0, LITE ? 1 : 2), { from: 64, to: 192, speed: 3.6 });

  /* lawns: young elms, round beds of flowers, benches */
  const greens = ['#5fae3c', '#74bc46', '#4c9c3c'];
  streetTrees(p, [[88, 24, 5.6], [95, 10.6, 4.6], [108, 25, 4.8], [143, 24.6, 4], [142, 10.8, 5], [154, 24, 4.8], [157, 11, 4.8], [168, 12, 5.2], [172, 24, 5.4], [80, 11, 5]].map(([s, o, h], i) => [s, o, h, greens[i % 3]]));
  const beds = []; for (const [s, o] of [[126, 24], [136, 24], [113, 9.6], [148, 9.6]]) for (let i = 0; i < few(60, 0.5); i++) { const a = rand() * 6.28, q = Math.sqrt(rand()) * 1.5; beds.push([s + Math.cos(a) * q, o + Math.sin(a) * q * 0.8, rand()]); }
  inst(new THREE.IcosahedronGeometry(1, 0), MAT.rock, beds, (o, [s, off, q], k, i) => { const [x, y, zz] = at(s, off); o.position.set(x, y + 0.22 + q * 0.18, zz); o.scale.setScalar(0.17); k.set(['#e5402d', '#ffc23d', '#ffffff', '#e88ab0', '#4f9a3c'][i % 5]); }, { shadow: false, reach: 90 });
  for (const s of [101, 124, 135]) { const [x, y, zz] = at(s, 8); B.box(0.5, 0.1, 1.9, '#a4774a', x, y + 0.45, zz).box(0.09, 0.5, 1.9, '#a4774a', x + 0.28, y + 0.55, zz).box(0.45, 0.45, 0.1, '#5a6068', x, y, zz - 0.75).box(0.45, 0.45, 0.1, '#5a6068', x, y, zz + 0.75); }
  lamps(p, [[92, 13], [116, 13], [140, 13], [164, 13]]);
  archBridge(p, 188, { y: 9, x0: p.r.c(188) - 34, x1: X(188, 26), spans: 5, wall: '#c9c4b6' });

  const nurse = { top: '#f8f8f4', low: '#f8f8f4', legs: 'skirt', nurse: true, shoes: '#ffffff' };
  crowd(p, [
    [114.6, 6.2, { ...nurse, skin: '#e6b894', hair: '#7a4a2a', style: 'bun' }], [115.6, 6.6, { ...nurse, top: '#35507a', low: '#f8f8f4', skin: '#c08a60', hair: '#241a1a' }],
    [119.6, 5.9, { skin: '#e0ac84', hair: '#c98a40', top: '#e58a5a', low: '#e58a5a', legs: 'skirt' }], [120.5, 6.3, { skin: '#e0ac84', hair: '#b5703a', top: '#f2e6b0', low: '#35558a', legs: 'shorts' }, 1.2], [121.6, 6, { skin: '#d8a27a', hair: '#4a3426', top: '#e8e4d8', low: '#5a5a62', hat: '#8a7a62' }],
    [127, 6.4, { skin: '#a8704a', hair: '#1f1820', top: '#4f8f8a', low: '#33405c' }], [128, 6.1, { skin: '#a8704a', hair: '#1f1820', top: '#f0c040', low: '#f0c040', legs: 'skirt', style: 'long' }], [129, 6.6, { skin: '#a8704a', hair: '#1f1820', top: '#c0453a', low: '#c0453a', legs: 'skirt', style: 'long' }, 1.25],
    [110, 6.4, { skin: '#e6b894', hair: '#d9d2c8', top: '#7a8a9a', low: '#4a4a52', hat: '#5a5048' }], [109, 6, { skin: '#e6b894', hair: '#d9d2c8', top: '#a98ab8', low: '#a98ab8', legs: 'skirt', style: 'bun' }],
    [131, 23, { skin: '#e0ac84', hair: '#3a2620', top: '#f8f8f4', low: '#5a5a62' }], [132.4, 23.6, { ...nurse, skin: '#e6b894', hair: '#1f1820' }], [136, 6.2, { skin: '#d8a27a', hair: '#8a5a34', top: '#5f8fc0', low: '#c2b08a' }],
  ]);
  drift(few(50), { colours: ['#ffffff', '#f8fae0'], size: 0.1, vel: [0.7, -0.08, 0.15], box: [48, 14, 46], sway: 2 }); // cottonwood fluff
}
