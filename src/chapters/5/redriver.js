/**
 * 1870, the Red River where Winnipeg is today, thirty years after the 1840 reach, a July morning. What the picture rests on:
 * - Upper Fort Garry: stone walls about 12 feet high with four round stone bastions: Manitoba Historical Society, "Upper Fort Garry"; Manitoba Archaeological Society, "Upper Fort Garry";
 * - the village: a hall with shops below and rooms above, stores, a log post office and a log church, about 250 people, hardly any trees, no real sidewalks: Manitoba Historical Society, "Early Days in Winnipeg";
 * - the steamboat International, a sternwheeler of about 137 by 26 feet, photographed at Fort Garry in 1870: MNopedia; Maritime History of the Great Lakes. Its paint is not recorded in what was read, so it is plain white and red.
 * Carts and log houses as in 1840. The fort and the village stood apart; the distance is shortened. No soldiers, no flag, no portrait of Riel: the cards say what happened.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { bend, few, hash, noise, smooth } from '../../journey/kit.js';
import { animal, grain, logHouse, railFence, woodCart } from '../../journey/settle.js';
import { building, steamboat } from './parts.js';

const c = bend(5, 2, 0.4), W = 14;
export default {
  len: 214, stop: 104, side: 1, view: { from: [-7, 7, 13], look: [13.5, 4.6, -15] }, tall: { from: [-5.4, 7, 13], look: [12.4, 3, -14] }, open: true, hills: 0.14,
  c, w: () => W, hill: 2, rocks: 20, seed: 70, trees: 210, ever: 0, lamp: 0,
  clear: (x, s, side) => { const off = Math.abs(x - c(s)) - W; return off < 10 && noise(s * 0.05, side * 5 + 4) > 0.52 && !(side > 0 && Math.abs(s - 128) < 62) ? 0 : 1; },
  raise: (dx, s, d) => (dx > 0 ? smooth(4, 12, d) * 1.5 : 0),
  leaf: ['#4f9440', '#6fae48', '#3f8240', '#86ba52', '#5c9f46'], spruce: '#2a6a4e',
  ground: ['#b39a70', '#86ad4c', '#a3bb55', '#7f8a48'], grass: ['#8fb64e', '#a6c45c', '#76a148', '#c2c866'],
  water: ['#33504e', '#6f8f80', '#d8ecec', '#a08c66'], sky: ['#1c66c8', '#63aee8', '#d2ebf2'], sun: [-0.3, 0.42, '#fff4d2'], disc: 0.03,
  cloud: ['#ffffff', '#9fb8d4'], cover: 0.58, range: '#7fa0a8', shafts: 0.1, lift: '#3c5a86', light: ['#fff3d4', 3.2, [-9, 13, 8]], fill: ['#d2e6f6', '#90985a', 1.6], fog: '#cfe6ec',
  build,
};

function build({ r, scene, rand, B, X, Y, folk, smoke, inst, drift }) {
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; }, home = { scene, X, Y, smoke };

  /* the fort: walls of rough stone, round bastions at the corners, tall buildings inside */
  const F = { s0: 131, s1: 161, o0: 17, o1: 41, h: 4 }, stone = ['#b9b0a0', '#a59c8e', '#cbc2b0', '#988f84'], corner = [[F.s0, F.o0], [F.s1, F.o0], [F.s1, F.o1], [F.s0, F.o1]];
  const base = Y(X(146, 28), 146) - 0.5, fx = X(146, 1e-6), blocks = [];
  const wall = (x0, z0, x1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0), a = Math.abs(x1 - x0) > Math.abs(z1 - z0); B.box(a ? l : 0.9, F.h, a ? 0.9 : l, stone[0], (x0 + x1) / 2, base, (z0 + z1) / 2).box(a ? l : 1.1, 0.22, a ? 1.1 : l, stone[3], (x0 + x1) / 2, base + F.h, (z0 + z1) / 2); const n = Math.round(l * (LITE ? 2 : 4)); for (let i = 0; i < n; i++) { const t = rand(), y = base + 0.3 + Math.floor(rand() * 9) * 0.42; blocks.push([x0 + (x1 - x0) * t - (a ? 0 : 0.46), y, z0 + (z1 - z0) * t + (a ? 0.46 : 0), a, rand()]); } };
  corner.forEach(([s, o], i) => { const [s2, o2] = corner[(i + 1) % 4]; wall(fx + o, -s, fx + o2, -s2); });
  for (const [s, o] of corner) { B.at(new THREE.CylinderGeometry(2.7, 2.9, F.h + 1.5, 16), stone[1], fx + o, base + (F.h + 1.5) / 2, -s).at(new THREE.CylinderGeometry(2.95, 2.95, 0.3, 16), stone[3], fx + o, base + F.h + 1.6, -s); for (let i = 0; i < 7; i++) { const a = i * 0.9 + 1.8; B.box(0.28, 0.75, 0.28, '#3a3438', fx + o + Math.cos(a) * 2.68, base + 3.4, -s + Math.sin(a) * 2.68); } }
  inst(new THREE.BoxGeometry(0.1, 0.36, 0.8), MAT.rock, blocks, (o, [x, y, z, a, q], k, i) => { o.position.set(x, y, z); o.rotation.set(0, a ? Math.PI / 2 : 0, 0); o.scale.set(1, 0.8 + q * 0.3, 0.6 + q); k.set(stone[i % 4]); }, { shadow: false, reach: 130 });
  { const x = fx + F.o0 - 0.5, z = -146; B.box(1.6, F.h + 1.2, 6, stone[2], x + 0.3, base, z).box(1.8, 0.3, 6.4, stone[3], x + 0.3, base + F.h + 1.2, z).box(0.3, 3.5, 3.2, '#5a4030', x - 0.5, base + 0.2, z); for (const q of [-1, 0, 1]) B.box(0.34, 3.4, 0.12, '#443024', x - 0.52, base + 0.2, z + q * 1.05); }
  const inside = { floors: 2, storey: 2.8, peak: 3, roof: '#8a7a68', chimney: '#b0a698', smokes: true };
  building(home, 139, 32, { ...inside, len: 12, deep: 7, wall: '#e6dfcc', bays: 5, chimneys: [0.3, -0.3] }); building(home, 154, 30, { ...inside, len: 9, deep: 7, wall: '#d9cdb0', bays: 4 });

  /* the village: shops and a hall along one wide street, a few log houses, no trees and no sidewalks */
  building(home, 116, 22, { floors: 2, len: 11, deep: 7, wall: '#e2d6b8', roof: '#8a7760', bays: 5, chimneys: [0.32], smokes: true });
  building(home, 104, 23, { floors: 2, len: 6.6, deep: 8, across: true, wall: '#c98f4f', roof: '#6f6258', bays: 3, chimneys: [0.1] });
  building(home, 93.6, 22, { len: 7, deep: 6, wall: '#efe9da', roof: '#93785c', lean: 2.6, smokes: true });
  building(home, 82, 24, { floors: 2, len: 7, deep: 7, wall: '#b86a4e', boards: 0.28, roof: '#5f5a58', bays: 3, chimneys: [0.3, -0.3] });
  logHouse(home, 109, 37, { posts: true, wall: '#a58458', roof: '#a8955e', peak: 2.6 }); logHouse(home, 100, 37, { posts: true, wall: '#b09064', roof: '#8d7a5c', peak: 2.6 }); logHouse(home, 70, 21, { posts: true, wall: '#a58458', roof: '#a8955e' });
  logHouse(home, 176, 22, { posts: true, wall: '#b09064', roof: '#a8955e' }); building(home, 190, 26, { len: 7, wall: '#e2d6b8' });
  for (let s = 66; s < 200; s += 2) { const o = 12.6, a = X(s, o), d = X(s + 2, o), y = Y(a + 1.5, s) + 0.04, w = Y(d + 1.5, s + 2) + 0.04; B.quad([a, y, -s], [a + 3.4, y, -s], [d + 3.4, w, -s - 2], [d, w, -s - 2], '#a58c66'); }
  railFence({ X, Y, B }, [[92, 13], [92, 9.8], [105, 9.8], [105, 13]], '#a08058');

  /* the steamboat at the landing, with goods on the bank */
  const boat = steamboat(); scene.add(boat); const [bx, bz] = [X(147, 1e-6) - 4.2, -147], turn = -Math.atan2(X(157, 1e-6) - X(137, 1e-6), 20);
  r.updates.push((t) => { boat.position.set(bx, 0.08 + Math.sin(t * 0.9) * 0.05, bz); boat.rotation.set(0, turn, Math.sin(t * 0.7) * 0.004); boat.userData.wheel.rotation.x = -t * 0.12; }); smoke(bx - 1.1, 9.9, bz - 4.9, 5, '#8f8a8a', 1.2); smoke(bx + 1.1, 9.9, bz - 4.9, 5, '#8f8a8a', 1.2);
  { const [x, y, z] = at(143, 2.6); B.at(new THREE.BoxGeometry(6, 0.16, 1.5), '#a5845a', x - 3, y * 0.5 + 0.75, z, { rz: 0.06 }); }
  for (const [s, o, q] of [[131.4, 4.6, 0], [132.8, 4, 1], [132.2, 5.6, 0], [130, 5.2, 1], [138.4, 4.8, 0], [139.6, 5.4, 1], [140.4, 4.4, 0]]) { const [x, y, z] = at(s, o); if (q) B.rod([x, y, z], [x, y + 1.05, z], 0.42, '#8a5f3c', 0.42, 9).rod([x, y + 0.3, z], [x, y + 0.38, z], 0.45, '#4a4040', 0.45, 9); else B.box(1, 0.9, 1.1, '#b08a5c', x, y, z).box(1.04, 0.1, 1.14, '#8a6840', x, y + 0.4, z); }

  /* carts on the street and by the landing */
  const team = (LITE ? [0] : [0, 1]).map((i) => { const g = new THREE.Group(), cart = woodCart({ load: true }); g.add(cart); const h = animal(r, g, i ? 'horse' : 'cow', 0, 0, -2.3, 0, { colour: i ? '#5a3a28' : '#7a4c30', still: true }); scene.add(g); return { g, h, cart, i }; });
  r.updates.push((t) => { for (const { g, h, cart, i } of team) { const s = 84 + ((t * 0.9 + 22 + i * 24) % 60), x = X(s, 14.4), x2 = X(s + 1.5, 14.4); g.position.set(x, Y(x, s), -s); g.rotation.y = -Math.atan2(x2 - x, 1.5); for (const w of cart.userData.wheels) w.rotation.x = -t; h.position.y = Math.abs(Math.sin(t * 3 + i)) * 0.04; } });
  for (const [s, off, a, o] of [[117.6, 6.4, 2.5, { load: true }], [113.4, 7.4, 0.7, { cover: true }]]) { const m = woodCart(o), [x, y, z] = at(s, off); m.position.set(x, y + 0.02, z); m.rotation.set(-0.2, a, 0, 'YXZ'); scene.add(m); }
  for (const [s, off, a, k] of [[111, 6, 1.2, '#7a4f34'], [98, 12, 2.4, '#4a3428'], [101.6, 12.2, 0.6, '#8a6a4a']]) animal(r, scene, 'horse', ...at(s, off), a, { colour: k });

  const tall = []; for (let i = 0; i < few(1700, 0.4); i++) { const s = 60 + rand() * 130, off = 3 + rand() ** 1.2 * 52; if (hash(Math.round(s), Math.round(off)) > 0.45 && !(off > 11.5 && off < 17) && !(s > 127 && s < 165 && off > 13 && off < 45)) tall.push([s, off, rand()]); }
  inst(grain(), MAT.crop, tall, (o, [s, off, q], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y, z); o.scale.set(1.4, 0.5 + q * 0.35, 1.4); k.set(['#a9b84e', '#94aa48', '#c2c25e', '#7f9a44'][i % 4]); }, { shadow: false, reach: 90, small: true });

  /* people of the settlement: Métis, First Nations and newcomers in the cloth coats, shirts and dresses of the time */
  const skin = ['#a8704a', '#c08a60', '#d8a27a', '#9a6440', '#e0ac84', '#b57a50'];
  [[128.6, 5, { top: '#35507a', low: '#4a4238', hat: '#2a2428' }], [129.4, 6.4, { top: '#b9a27a', low: '#3f3a40' }], [134.4, 5.2, { top: '#7a3a34', low: '#4a4a5a', hat: '#5a4432' }], [135.4, 3.6, { top: '#d9ccb0', low: '#5a4a3c', hat: '#2a2428' }], [112, 8.8, { top: '#4f6f5a', low: '#4f6f5a', long: true }], [110.6, 8.4, { top: '#8a5a3a', low: '#4a4238', hat: '#3a3034' }], [109.4, 13.8, { top: '#5a4a6a', low: '#5a4a6a', long: true }], [106, 14.6, { top: '#33405c', low: '#33303a', hat: '#2a2428' }], [118.4, 15.8, { top: '#a8553f', low: '#a8553f', long: true }], [117, 15.4, { top: '#3f3a40', low: '#3f3a40', hat: '#1f1c22' }], [143, 13.6, { top: '#35507a', low: '#4a4238', hat: '#2a2428' }], [96, 12, { top: '#6f7f5a', low: '#5a4a3c' }]].slice(0, LITE ? 10 : 12)
    .forEach(([s, off, o], i) => folk(s, off, { skin: skin[i % 6], hair: ['#1f1820', '#3a2620', '#5a3a26'][i % 3], trim: '#e8dcc0', ...o }, 1.85));
  for (const [s, off, top] of [[111.4, 10, '#c98a4a'], [120.6, 16.6, '#7f9a6a']]) folk(s, off, { skin: '#b57a50', hair: '#241a1a', top, low: '#5a4a3c', trim: '#e8dcc0' }, 1.28);
  drift(few(50), { colours: ['#ffffff', '#fff6cf'], size: 0.09, vel: [0.6, 0.03, 0.12], box: [48, 12, 48], sway: 2 });
}
