/**
 * A city on a river on a rainy autumn evening. It is not a real city and the page says so. What the picture rests on:
 * ordinary things of a Canadian city now: houses, apartment towers, a building under construction with a tower crane, street lamps, people with umbrellas.
 * Nobody is drawn as poor or as rich: the cards give the figures, and the picture does not say who they are about.
 */
import { THREE, MAT } from '../../journey/view.js';
import { Bag, bend, few, smooth } from '../../journey/kit.js';
import { home, people, tower } from './parts.js';

const FLAT = 1.16;
export default {
  len: 208, stop: 108, side: 1, view: { from: [-6.5, 7.4, 13], look: [13.5, 5.4, -14] }, tall: { from: [-4.5, 7.8, 13], look: [14.5, 6.2, -12] },
  c: bend(5, 2, 4.2), w: () => 11, hill: 8, hills: 0.7, seed: 57, trees: 260, ever: 0.14, lamp: 10,
  clear: (x, s, side) => (side > 0 ? smooth(72, 60, Math.abs(s - 128)) : 0),
  raise: (dx, s, d) => (dx > 0 ? smooth(12, 30, d) * 2 * smooth(72, 60, Math.abs(s - 128)) : 0),
  leaf: ['#c4462e', '#d9702c', '#e0a032', '#8c3a30', '#b8862c'], spruce: '#294a44',
  ground: ['#8a7a68', '#66704a', '#8a7440', '#4f5238'], grass: ['#8a8a4a', '#a0783c', '#6f7a44'],
  water: ['#10223a', '#2c4664', '#9aa8c0', '#5f5a50'], sky: ['#232c4a', '#4a5578', '#9a8c98'], sun: [-0.3, 0.3, '#8f93b0'], disc: 0.0,
  cloud: ['#8a8aa0', '#3a4058'], cover: 0.38, range: '#3a4260', shafts: 0, lift: '#33406a', light: ['#c0c4e8', 1.35, [-8, 12, 8]], fill: ['#a0aad0', '#6a5a4c', 1.7], fog: '#6a6c88',
  build,
};

function build(p) {
  const { r, scene, rand, B, G, X, Y, folk, inst, drift } = p;
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };
  const strip = (off, wide, y, colour, s0, s1, step = 2) => { for (let s = s0; s < s1; s += step) { const a = X(s, off), b = X(s + step, off); B.quad([a, y, -s], [a + wide, y, -s], [b + wide, y, -s - step], [b, y, -s - step], colour); } };
  strip(4.6, 2, FLAT + 0.05, '#8f8a90', 68, 192); strip(7.6, 4.4, FLAT + 0.06, '#3f4452', 68, 192);
  for (let s = 70; s < 190; s += 4) strip(9.7, 0.16, FLAT + 0.09, '#d9b45a', s, s + 2);

  /* houses near the water, their windows lit */
  const walls = ['#c9896a', '#e2d2ae', '#8fa6b4', '#d8c4b4', '#a8b490', '#b8705c'], roofs = ['#4a4652', '#6b4440', '#3f4a5c'];
  [[77, 16.4], [85, 17], [93, 16], [101, 17.2], [109.5, 16.2], [145, 16.4], [153.5, 17.2], [162, 16], [171, 17]].forEach(([s, off], i) => { const [x, y, z] = at(s, off); home(p, x, y - 0.15, z, { wall: walls[i % 6], roof: roofs[i % 3], lit: i % 4 !== 2, turn: ((i % 3) - 1) * 0.06 }); });

  /* apartment towers behind them */
  const skin = ['#b7a49c', '#8f8f9e', '#c2aa90', '#9a8288', '#a8a6ac'];
  [[84, 27, 6, 13], [97, 31, 6.5, 17], [153, 28, 6, 15], [166, 34, 7, 19], [180, 27, 6, 12], [112, 40, 6, 14], [78, 40, 6, 16], [186, 40, 7, 16]].forEach(([s, off, w, h], i) => { const [x, y] = at(s, off); tower(p, x, y - 0.3, -s, w, h, 5.4, { glass: skin[i % 5], band: '#d8d0c8', share: 0.36, floor: 1.35 }); });

  /* a building going up: bare floors on posts, and the crane beside it */
  { const s = 128, [x, y] = at(s, 25), z = -s, concrete = '#b4aea6', floors = 7;
    for (let i = 0; i <= floors; i++) B.box(6.4, 0.3, 8.6, concrete, x, y + i * 1.6, z);
    for (let i = 0; i < floors; i++) for (const a of [-3, 0, 3]) for (const q of [-4, -1.4, 1.4, 4]) B.box(0.28, 1.35, 0.28, '#8f8a86', x + a, y + i * 1.6 + 0.28, z + q);
    for (let i = 0; i < 3; i++) B.box(6.5, 1.3, 8.7, '#c98a5c', x, y + i * 1.6 + 0.3, z);
    for (let i = 0; i < 3; i++) for (let q = -3.2; q <= 3.2; q += 1.6) G.box(0.1, 0.8, 0.8, '#ffd58a', x - 3.28, y + i * 1.6 + 0.55, z + q, { boost: rand() < 0.5 ? 1.5 : 0.35 });
    for (let q = -4; q <= 4; q += 1) B.box(0.07, 0.9, 0.07, '#e0772f', x - 3.2, y + floors * 1.6 + 0.3, z + q); B.box(0.07, 0.07, 8.4, '#e0772f', x - 3.2, y + floors * 1.6 + 1.2, z);
    /* the crane: a yellow lattice mast, a long arm and a load that swings a little */
    const cx = x - 2.5, cz = z - 6.4, top = y + 15, c = '#f5b51e';
    for (const [a, q] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) B.rod([cx + a, y - 0.3, cz + q], [cx + a, top, cz + q], 0.1, c, 0.1, 4);
    for (let h = y; h < top - 1; h += 1.3) B.rod([cx - 0.5, h, cz + 0.5], [cx + 0.5, h + 1.3, cz + 0.5], 0.06, c, 0.06, 4).rod([cx - 0.5, h + 1.3, cz - 0.5], [cx - 0.5, h, cz + 0.5], 0.06, c, 0.06, 4).box(1.1, 0.08, 1.1, c, cx, h, cz);
    B.box(1.5, 1.1, 1.5, '#e8e2d4', cx, top, cz); G.box(0.1, 0.6, 1, '#ffd58a', cx - 0.8, top + 0.3, cz, { boost: 1.6 });
    for (const q of [-0.45, 0.45]) B.rod([cx - 9, top + 1.2, cz + q], [cx + 4.5, top + 1.2, cz + q], 0.1, c, 0.1, 4); B.rod([cx - 9, top + 2.3, cz], [cx + 4.5, top + 2.3, cz], 0.09, c, 0.09, 4);
    for (let a = -9; a < 4.5; a += 1.1) B.rod([cx + a, top + 1.2, cz + 0.45], [cx + a + 0.55, top + 2.3, cz], 0.05, c, 0.05, 4).rod([cx + a + 0.55, top + 2.3, cz], [cx + a + 1.1, top + 1.2, cz + 0.45], 0.05, c, 0.05, 4);
    B.box(2, 1.3, 1.1, '#8f8a86', cx + 3.8, top + 0.2, cz); G.ball(0.18, '#ff5540', cx, top + 3, cz);
    const load = new Bag().rod([0, 0, 0], [0, -6, 0], 0.09, '#d9d4c8', 0.09, 4).rod([0, -5.2, 0], [-1.2, -6.1, 0], 0.07, '#d9d4c8', 0.07, 4).rod([0, -5.2, 0], [1.2, -6.1, 0], 0.07, '#d9d4c8', 0.07, 4).box(2.6, 0.5, 0.9, '#9a5a3a', 0, -6.5, 0).mesh(MAT.moving); load.position.set(cx - 7, top + 1.2, cz); scene.add(load); r.updates.push((t) => { load.rotation.z = Math.sin(t * 0.7) * 0.04; load.rotation.x = Math.sin(t * 0.53) * 0.03; }); }

  /* lamps along the street, with their light on the wet ground */
  for (let s = 74; s < 190; s += 10) { const [x, , z] = at(s, 7); B.rod([x, FLAT, z], [x, FLAT + 4, z], 0.07, '#22242c', 0.05).box(0.5, 0.08, 0.5, '#22242c', x, FLAT + 4.3, z); G.box(0.36, 0.34, 0.36, '#ffd38a', x, FLAT + 3.96, z, { boost: 2.4 }); G.at(new THREE.CircleGeometry(0.8, 10), '#8a6a4a', x, FLAT + 0.1, z, { rx: -Math.PI / 2 }); }

  /* people under umbrellas, going home */
  const spots = [[94, 4.4], [99, 5.6], [103.5, 3.8], [108, 5], [109, 5.5, {}, 1.3], [115, 4.2], [121, 5.4], [125.5, 3.6], [133, 5.2], [139, 4], [147, 5.6], [89, 4]];
  people(p, spots);
  spots.forEach(([s, off, , size], i) => { if (i % 4 === 2) return; const [x, y, z] = at(s, off), h = (size ?? 1.85) + 0.15; B.rod([x + 0.3, y + 0.9, z], [x + 0.05, y + h + 0.25, z], 0.03, '#22242c', 0.03, 4).at(new THREE.ConeGeometry(0.95, 0.42, 8), ['#c92a24', '#2f6fa8', '#ffc23d', '#3a3a48', '#2f7f5f'][i % 5], x, y + h + 0.38, z); });

  drift(few(900, 0.4), { colours: ['#b8c4e0', '#8fa0c8'], size: 0.07, vel: [1.2, -11, 0.2], box: [44, 22, 40], sway: 0.1 });
  drift(few(60), { colours: ['#d9702c', '#c4462e', '#e0a032'], size: 0.17, vel: [1, -1.1, 0.4], box: [40, 14, 40], sway: 2 });
}
