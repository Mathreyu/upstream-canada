/**
 * 1840, the Red River where Winnipeg is today, a summer evening. What the picture rests on:
 * - carts made only of wood, two wheels more than five feet across, spokes angled outward, hides as covers: Minnesota Historical Society, "Red River Carts"; Encyclopedia of the Great Plains, "Metis";
 * - houses of squared logs slid between grooved upright posts, on a stone foundation, often thatched: Manitoba Archaeological Society, "Red River Settlement";
 * - lots that front on the river: Manitoba Historical Society. Open prairie behind a line of trees on the bank.
 * No bison: the hunts were far out on the plains. One settlement does not stand for all Métis; the place and the year are on screen.
 */
import { THREE, MAT, LITE } from '../view.js';
import { bend, few, hash, noise } from '../kit.js';
import { animal, grain, logHouse, railFence, woodCart } from '../settle.js';

const c = bend(8, 3, 0.2), W = 12;
export default {
  len: 214, stop: 108, side: 1, view: { from: [-6, 6.4, 12.5], look: [14.5, 3.3, -13] }, tall: { from: [-5.2, 6.4, 12.5], look: [15.2, 3.2, -10.2] }, open: true, hills: 0.16,
  c, w: () => W, hill: 2, rocks: 26, seed: 40, trees: 330, ever: 0, lamp: 0,
  clear: (x, s, side) => { const off = Math.abs(x - c(s)) - W; const wood = off < 11 && noise(s * 0.055, side * 7 + 2) > 0.42 && !(side > 0 && Math.abs(s - 124) < 44); return wood ? 0 : 1; },
  leaf: ['#5f8f3c', '#86a046', '#4c7d3c', '#a3ac50', '#6f9440'], spruce: '#2a6a4e',
  ground: ['#a89068', '#a5a04c', '#bfa956', '#8a8446'], grass: ['#c4b058', '#a8a84e', '#d6c06a', '#8f9c48'],
  water: ['#3a4a48', '#7a7f66', '#ffc890', '#98805c'], sky: ['#2c5aa8', '#8ab0d0', '#ffbe86'], sun: [-0.28, 0.1, '#ffd48c'], disc: 0.05,
  cloud: ['#ffd8b4', '#9a84b0'], cover: 0.6, range: '#8f8a8c', shafts: 0.22, lift: '#62587a', light: ['#ffc684', 3.1, [-10, 7, 8]], fill: ['#c8cfe0', '#9c7a44', 1.5], fog: '#ffcfa2',
  build,
};

function build({ r, scene, rand, B, X, Y, folk, smoke, fire, inst, drift }) {
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };
  const home = { scene, X, Y, smoke }, look = { posts: true, wall: '#b09064', roof: '#b9a468', peak: 2.8, len: 7.2, chimney: '#c8b79a' };
  logHouse(home, 82, 14, { ...look, shift: 2 }); logHouse(home, 108, 17, { ...look, wall: '#a58458', turn: 0.05 }); logHouse(home, 130, 15.5, { ...look, wall: '#ba9a6c', roof: '#a8955e', shift: 2 }); logHouse(home, 153, 16, { ...look, wall: '#a58458' }); logHouse(home, 177, 15, look);
  logHouse(home, 119, 27, { ...look, len: 5.4, deep: 4.6, high: 2.2, smokes: false, wall: '#8f744e' });

  /* prairie grass, taller than on the other rivers, and one field of grain */
  const tall = [], field = [], gap = LITE ? 1.15 : 0.8;
  for (let i = 0; i < few(2600, 0.42); i++) { const s = 56 + rand() * 130, off = 20 + rand() ** 1.4 * 40; if (hash(Math.round(s), Math.round(off)) > 0.2) tall.push([s, off, rand()]); }
  for (let s = 92; s < 101; s += gap) for (let o = 13; o < 30; o += gap) field.push([s + rand() * 0.3, o + rand() * 0.3, rand()]);
  const put = (hues, h) => (o, [s, off, q], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y, z); o.scale.set(1.5, h * (0.7 + q * 0.5), 1.5); k.set(hues[i % hues.length]); };
  inst(grain(), MAT.crop, tall, put(['#cdb45a', '#b7a850', '#dcc46e', '#a39a48'], 0.8), { shadow: false, reach: 100, small: true });
  inst(grain(), MAT.crop, field, put(['#e2b341', '#d8a636', '#ecc65a'], 1), { shadow: false, reach: 100 });
  railFence({ X, Y, B }, [[90.6, 30], [90.6, 11.6], [102.2, 11.6], [102.2, 30]], '#94795a'); railFence({ X, Y, B }, [[138, 8.6], [147, 8.6], [147, 20], [138, 20], [138, 8.6]], '#94795a');

  /* carts: three on the move along the bank, others resting on their shafts */
  const train = (LITE ? [0, 1] : [0, 1, 2]).map((i) => { const g = new THREE.Group(), cart = woodCart({ cover: i === 1, load: i !== 1 }); g.add(cart); const h = animal(r, g, 'horse', 0, 0, -2.3, 0, { colour: ['#5a3a28', '#8a5a3a', '#3f2e28'][i], still: true }); scene.add(g); return { g, h, cart, i }; });
  const road = (s) => { const x = X(s, 7.6); return [x, Y(x, s), -s]; };
  r.updates.push((t) => { for (const { g, h, cart, i } of train) { const s = 92 + ((t * 1.05 + 27 - i * 7.5) % 76 + 76) % 76, [x, y, z] = road(s), [x2] = road(s + 1.5); g.position.set(x, y, z); g.rotation.y = -Math.atan2(x2 - x, 1.5); g.visible = s > 93 && s < 167; for (const w of cart.userData.wheels) w.rotation.x = -t * 1.05 / 0.86; cart.position.y = Math.sin(t * 5 + i) * 0.02; h.position.y = Math.abs(Math.sin(t * 3.2 + i)) * 0.05; } });
  for (const [s, off, a, o] of [[113.4, 11, 0.9, { cover: true }], [116.6, 12.6, 2.3, { load: true }], [125, 10.8, -0.7, {}]]) { const m = woodCart(o), [x, y, z] = at(s, off); m.position.set(x, y, z); m.rotation.set(-0.2, a, 0, 'YXZ'); m.position.y += 0.02; scene.add(m); }
  for (const [s, off, a, k] of [[140.6, 11, 0.6, '#7a4f34'], [143.6, 14, 2.2, '#4a3428'], [122.4, 13.4, 1.4, '#8a6a4a']]) animal(r, scene, 'horse', ...at(s, off), a, { colour: k });

  /* a cooking fire by the carts, and people in coats, shirts and long dresses of the time */
  fire(119.6, 9.8, true);
  [[117.8, 9, { top: '#35507a', low: '#5a4a3c', hat: '#2a2428' }], [118.6, 11, { top: '#7a3a34', low: '#7a3a34', long: true }], [121.2, 10.8, { top: '#e4dcc8', low: '#4a4a5a', hat: '#5a4432' }], [121, 8.8, { top: '#4f6f5a', low: '#4f6f5a', long: true }], [112, 8.8, { top: '#b9a27a', low: '#4a4238', hat: '#2a2428' }], [111, 9.8, { top: '#5a4a6a', low: '#5a4a6a', long: true }], [106.6, 11.6, { top: '#8a5a3a', low: '#8a5a3a', long: true }], [128, 9.4, { top: '#35507a', low: '#6b5844' }], [127, 8.6, { top: '#a8553f', low: '#4a4238', hat: '#5a4432' }], [100, 9, { top: '#d9ccb0', low: '#4a4a5a' }]]
    .forEach(([s, off, o], i) => folk(s, off, { skin: ['#a8704a', '#c08a60', '#d8a27a', '#9a6440', '#b57a50'][i % 5], hair: ['#1f1820', '#3a2620', '#241a1a'][i % 3], trim: '#e8dcc0', ...o }, 1.85));
  for (const [s, off, top] of [[118.2, 7.6, '#c98a4a'], [105.4, 10.6, '#7f9a6a'], [113, 8, '#4f6f8f']]) folk(s, off, { skin: '#b57a50', hair: '#241a1a', top, low: '#5a4a3c', trim: '#e8dcc0' }, 1.28);
  drift(few(70), { colours: ['#fff0b8', '#ffd88a'], size: 0.09, vel: [0.6, 0.04, 0.12], box: [48, 12, 48], sway: 2 });
}
