/**
 * 1639, a town in Wendat country, a late summer evening. What the picture rests on:
 * - arched houses under sheets of cedar, elm or ash bark, with only a hole in the roof for smoke: Jesuit Relations, volume 8, chapter on the Huron dwellings;
 * - a fence of stakes around the town: volume 10. It is drawn curved, because the same volume has the French advising the Wendat to make their forts square;
 * - larger towns fenced, on a slight rise near water, with corn, beans and squash: The Canadian Encyclopedia, "Huron-Wendat";
 * - corn that ripened well after summer rain, and a village on the shore of a great lake: volume 10;
 * - canoes of birch bark: volume 15. Two priests in black gowns on a summer round of the villages: volume 19.
 * One town stands for all of them. It is not a count, and it is not a portrait of a known site. The sickness is on the card, not in the picture.
 */
import { THREE, MAT, LITE } from '../view.js';
import { bend, cornStalk, few, hash, longhouse, makeCanoe, smooth } from '../kit.js';

/** The town: an oval on the right bank. off is the distance from the water's edge. Below 1 is inside the fence. */
const TOWN = { s: 139, off: 24, rs: 25, ro: 16.5 };
const oval = (s, off) => Math.hypot((s - TOWN.s) / TOWN.rs, (off - TOWN.off) / TOWN.ro);
const w = (s) => 11 + 22 * smooth(168, 240, s);

export default {
  len: 214, stop: 110, side: 1, view: { from: [-5.5, 6.8, 12.5], look: [14, 4.4, -14] },
  c: bend(7, 3, 1.1), w, hill: 10, seed: 21, trees: 470, ever: 0.24, lamp: 0,
  clear: (x, s, side) => (side > 0 ? smooth(54, 44, Math.abs(s - 122)) : 0),
  raise: (dx, s) => (dx > 0 ? 2.4 * smooth(1.32, 0.98, oval(s, dx - w(s))) : 0),
  leaf: ['#4f9440', '#76a83c', '#3b7d42', '#9db548', '#5f9c47', '#c2b04a'], spruce: '#2a6a4e',
  ground: ['#d0ab70', '#86a548', '#a89a4c', '#6a6a3c'], grass: ['#a7b652', '#86a548', '#cdb95c', '#6f9648'],
  water: ['#0f4660', '#2f8a98', '#ffd592', '#a48c5c'], sky: ['#2a62b4', '#86b8dc', '#ffc792'], sun: [-0.3, 0.13, '#ffdf9a'], disc: 0.042,
  cloud: ['#ffe2c4', '#a18fc0'], cover: 0.68, range: '#56709c', shafts: 0.24, lift: '#5a5a7a', light: ['#ffcf8c', 3, [-10, 9, 8]], fill: ['#c4d8de', '#9a7a44', 1.5], fog: '#ffd3a8',
  build,
};

function build(parts) { town(parts); }

/** late: the same town at the end of autumn, for the 1640 reach. The corn is cut to dry stalks and fewer people are outside. */
export function town({ r, scene, rand, B, X, Y, folk, smoke, inst, drift }, late) {
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };

  /* the houses, side by side inside the fence */
  const house = (s, off, len, ry) => longhouse({ X, Y, rand, scene, smoke }, s, off, len, ry, { W: 2.8, H: 5.2, every: 5, puffs: LITE ? 4 : 6 });
  house(125, 25, 15, -1.12); house(134.5, 27, 17, -1.2); house(144, 25, 18, -1.3); house(153.5, 25, 14, -1.42);

  /* the fence: two uneven rows of stakes with a gap for the gate towards the water */
  const stakes = [], gate = Math.PI * 1.27;
  for (const [ring, step] of [[1, 0.56], [0.965, 0.9]]) for (let a = 0; a < Math.PI * 2; a += step / 20) {
    const near = Math.abs(a - gate); if (near < 0.085) continue;
    const s = TOWN.s + Math.cos(a) * TOWN.rs * ring, off = TOWN.off + Math.sin(a) * TOWN.ro * ring; stakes.push([s, off, rand(), rand(), near < 0.13 ? 1.2 : 1]);
  }
  const stake = new THREE.CylinderGeometry(0.1, 0.15, 3.1, LITE ? 4 : 6), browns = ['#8c5f3a', '#75502f', '#9b7046', '#684527', '#a27c52'];
  inst(stake, MAT.wood, stakes, (o, [s, off, a, b, tall], c, i) => { const [x, y, z] = at(s, off); o.position.set(x, y + 1.15 * tall + a * 0.35, z); o.scale.set(0.85 + b * 0.5, tall, 0.85 + a * 0.5); o.rotation.set((a - 0.5) * 0.16, i, (b - 0.5) * 0.16); c.set(browns[i % 5]); });

  /* corn in small hills, with squash between them */
  const corn = [], squash = [], gap = LITE ? 1.9 : 1.5;
  const plant = (s0, s1, o0, o1) => { for (let s = s0; s < s1; s += gap) for (let o = o0 + (Math.round(s / gap) % 2) * 0.7; o < o1; o += gap) {
    if (oval(s, o) < 1.2 || hash(s, o) < 0.06) continue; for (let k = 0; k < 3; k++) corn.push([s + (rand() - 0.5) * 0.6, o + (rand() - 0.5) * 0.6, rand()]); if (rand() < 0.35) squash.push([s + 0.7, o + 0.5, rand()]); } };
  plant(74, 108, 3.4, LITE ? 13 : 19); plant(108, 116.5, 5.5, 14);
  inst(cornStalk(), MAT.grass, corn, (o, [s, off, q], c, i) => { const [x, y, z] = at(s, off); o.position.set(x, y, z); const k = 0.95 + q * 0.32; if (late) o.scale.set(k * 0.7, i % 3 ? 0.22 : 0.75, k * 0.7); else o.scale.setScalar(k); c.set((late ? ['#b89a62', '#a3854f', '#c4a874', '#94784a'] : ['#7fa63e', '#94b04a', '#b8b653', '#6f9a3c'])[i % 4]); }, { reach: 110 });
  inst(new THREE.IcosahedronGeometry(1, 1), MAT.rock, corn.filter((_, i) => i % 2 === 0 && !late), (o, [s, off, q], c, i) => { const [x, y, z] = at(s, off); o.position.set(x + 0.1, y + 1.05 + q * 0.3, z); o.scale.set(0.07, 0.19, 0.07); o.rotation.set(0.3, i, 0); c.set(i % 4 ? '#e9c04a' : '#c9553a'); }, { reach: 60, small: true, shadow: false });
  if (!late) inst(new THREE.IcosahedronGeometry(1, 1), MAT.rock, squash, (o, [s, off, q], c, i) => { const [x, y, z] = at(s, off); o.position.set(x, y + 0.14, z); o.scale.set(0.24 + q * 0.12, 0.18, 0.24 + q * 0.1); c.set(['#e39a35', '#c8b04a', '#8ea04a'][i % 3]); }, { reach: 70, small: true, shadow: false });

  /* baskets by the gate and in the field */
  for (const [s, off, q] of [[118.6, 6.2, 0.36], [119.3, 6.7, 0.28], [104.5, 2.6, 0.36], [105.2, 2.4, 0.26]]) { const [x, y, z] = at(s, off); B.at(new THREE.CylinderGeometry(q, q * 0.75, q * 1.4, 9), '#c2965c', x, y + q * 0.7, z).at(new THREE.TorusGeometry(q, 0.04, 5, 10), '#7a4a29', x, y + q * 1.4, z, { rx: Math.PI / 2 }); for (let i = 0; i < 5; i++) B.ball(0.08, i % 3 ? '#e9c04a' : '#c9553a', x + Math.cos(i * 1.3) * q * 0.5, y + q * 1.45, z + Math.sin(i * 1.3) * q * 0.5, [1, 0.9, 2]); }

  /* bark canoes on the shore, one on the water */
  [[116.5, 0.5, 1.15], [119.4, 0.7, 1.0], [124.5, 0.5, 1.3], [127.6, 0.7, 1.1], [131, 0.6, 1.25]].slice(0, LITE ? 3 : 5).forEach(([s, off, a], i) => { const c = makeCanoe(['#d2ab78', '#bd9260', '#c9a06c'][i % 3], false); const [x, y, z] = at(s, off); c.position.set(x, y + 0.1, z); c.rotation.set(0, a, 0.05); scene.add(c); });
  const boat = makeCanoe('#cda472', true, '#a4693a'); scene.add(boat);
  r.updates.push((t) => { const s = 128 + 14 * Math.sin(t * 0.05); boat.position.set(r.c(s) - 6.2, 0.1 + Math.sin(t * 1.4) * 0.05, -s); boat.rotation.y = -(r.c(s + 2) - r.c(s - 2)) / 4 + (Math.cos(t * 0.05) < 0 ? Math.PI : 0); boat.userData.arms.forEach((a, n) => { a.rotation.x = Math.sin(t * 3 + n * 0.4) * 0.4; }); });

  if (late) {
    const robe = ['#8c6a48', '#a4693a', '#7a5a42', '#9a6b44'];
    [[118.4, 2.8, 1], [120, 3.2, 0], [121.8, 6.2, 1], [126.2, 2.4, 0], [111, 3.2, 1], [109.4, 3.6, 0]].forEach(([s, off, long], i) => folk(s, off, { top: robe[i % 4], low: '#6b4630', long: long === 1, trim: '#d8c29a' }, 1.85));
    folk(119.2, 4.3, { top: '#a07a52', low: '#6b4630', long: true, trim: '#d8c29a' }, 1.3);
    drift(few(70), { colours: ['#a8733a', '#c08a48', '#8a5a34'], size: 0.17, vel: [1.1, -0.8, 0.3], box: [50, 18, 48] });
    return;
  }

  /* people: a few at the shore, the gate and the field. Everyone wears the same plain hide clothing. */
  const hide = ['#c2965c', '#a4693a', '#d8b27a', '#b5814a', '#9a6b44'];
  [[117.4, 2.6, 0], [119.8, 3.2, 1], [121.6, 5.4, 0], [120.6, 6.1, 1], [125.4, 2.3, 0], [128.4, 2.5, 1], [106.4, 3, 0], [103.6, 2.4, 1], [98, 2.7, 0], [90, 2.6, 1], [122.4, 8.6, 0]].forEach(([s, off, long], i) => folk(s, off, { top: hide[i % 5], low: '#8c5a34', long: long === 1, pose: i === 4 || i === 8 ? 1 : 0, trim: ['#f0d9a8', '#8c3f2a', '#e8d2a0'][i % 3] }, 1.85));
  for (const [s, off] of [[118.4, 3.9], [126.6, 3.1], [101.4, 2.5]]) folk(s, off, { top: '#cfa56a', low: '#8c5a34', trim: '#f0d9a8' }, 1.3);
  for (const [s, off] of [[114.2, 3.1], [115, 3.7]]) folk(s, off, { skin: '#dcae88', hair: '#4a3324', top: '#26242c', low: '#26242c', long: true, hat: '#1b1a20', trim: '#34313c' }, 1.85);

  drift(few(60), { colours: ['#fff0b8', '#ffe08a'], size: 0.1, vel: [0.35, 0.03, 0.1], box: [46, 12, 46], sway: 2 });
}
