/**
 * Montreal, twice: the landing in July 1701, and further along the same bank on a winter evening in 1709. What the pictures rest on:
 * - about 200 canoes and more than 700 people at the landing, fires, July 1701: Dictionary of Canadian Biography, "Kondiaronk". Twelve canoes stand for them; the question gives the number;
 * - a palisade of cedar stakes from 1687 until stone walls began in 1717: Bibliothèque nationale de France, "Montreal, a town in colonial America";
 * - low houses of squared logs or timber, most with one floor, planked or shingled gable roofs: Virtual Museum of New France, "Vernacular Architecture".
 * No source read says how the landing itself looked, so it is an open bank. No dance, pipe, belt, regalia or portrait of a known person in 1701.
 * 1709: nobody is drawn. Enslaved people lived in houses like these, mostly as household servants (MEM, Montreal). The card says so; the picture does not act it out.
 */
import { THREE, MAT, LITE } from '../view.js';
import { bend, few, makeCanoe, smooth } from '../kit.js';
import { logHouse, shoreCanoe } from '../settle.js';

const WALL = 17; // how far the palisade stands from the water
const c = bend(5, 2, 0.7);
const base = {
  len: 214, side: 1, c, w: () => 14, hill: 9, lamp: 0,
  clear: (x, s, side) => (side > 0 ? smooth(84, 70, Math.abs(s - 128)) : 0),
};

/** The palisade and the houses behind it. The ground inside is higher, so the houses show above the stakes. */
function town({ scene, rand, X, Y, smoke, inst }, { near = WALL, gate, houses, lit, snow }) {
  const stakes = []; for (let s = 62; s < 196; s += 0.34) if (Math.abs(s - gate) > 1.7) stakes.push([s, near + (rand() - 0.5) * 0.12, rand(), rand(), Math.abs(s - gate) < 2.2 ? 1.25 : 1]);
  const browns = snow ? ['#6f5a4c', '#5f4c42', '#7a6656'] : ['#9a7450', '#86633f', '#a98560', '#77583a'];
  inst(new THREE.CylinderGeometry(0.13, 0.17, 3, LITE ? 4 : 6), MAT.wood, stakes, (o, [s, off, a, b, tall], k, i) => { const x = X(s, off); o.position.set(x, Y(x, s) + 1.05 * tall + a * 0.22, -s); o.scale.set(1, tall, 1); o.rotation.set((a - 0.5) * 0.08, i, (b - 0.5) * 0.08); k.set(browns[i % browns.length]); }, { reach: 140 });
  const walls = ['#a08058', '#8f7450', '#b39468', '#857058'], roofs = ['#7d6f60', '#94785a', '#6f6660', '#8a7458'];
  houses.forEach(([s, off, o = {}], i) => logHouse({ scene, X, Y, smoke }, s, off, { wall: walls[i % 4], roof: roofs[(i * 3) % 4], len: 6 + (i % 3) * 0.8, peak: 3.2 + (i % 2) * 0.4, shift: i % 2 ? 1.5 : -1.5, turn: ((i % 3) - 1) * 0.05, lit, snow, smokes: snow || i % 2 === 0, ...o }));
}

export const r1701 = {
  ...base, stop: 108, seed: 17, trees: 480, ever: 0.24, view: { from: [-6.5, 6.6, 13], look: [13.5, 3.6, -13] }, tall: { from: [-4.5, 6.8, 13], look: [15.5, 3.4, -9] },
  raise: (dx, s, d) => (dx > 0 ? smooth(WALL - 1, WALL + 9, d) * 2.4 * smooth(84, 70, Math.abs(s - 128)) : 0),
  leaf: ['#3f8f3c', '#62a53f', '#2f7a42', '#7fb248', '#4c9a44'], spruce: '#236048',
  ground: ['#d3b67e', '#8fae4c', '#b3a45a', '#66753e'], grass: ['#93b44c', '#a9bd58', '#7a9f46', '#ccc268'],
  water: ['#0d4a6c', '#2c8fae', '#ffe9c0', '#96996c'], sky: ['#2468bc', '#78b6e0', '#f8dfb4'], sun: [-0.27, 0.22, '#ffe6a8'], disc: 0.036,
  cloud: ['#fff4e0', '#a4b0cc'], cover: 0.65, range: '#54809a', shafts: 0.2, lift: '#4d5c7c', light: ['#ffe2ac', 3.1, [-10, 10, 8]], fill: ['#cfdfea', '#94854a', 1.55], fog: '#ecdcb8',
  build(p) {
    const { r, scene, X, Y, folk, fire, drift } = p, at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };
    town(p, { gate: 121, houses: [[78, 25], [89, 27], [99.5, 24.5], [110, 27], [119, 31], [128, 24.5], [138, 27], [148, 24.5], [159, 26], [171, 25]] });

    /* the canoes: some pulled up on the bank, some still coming in */
    const bark = ['#d2ab78', '#bd9260', '#c9a06c', '#d8b688'];
    [[96, 1.3], [99.2, 1.15], [102.6, 1.3], [111.4, 1.2], [114.4, 1.35], [117.6, 1.1], [124.4, 1.25], [129, 1.2]].forEach(([s, a], i) => { const m = shoreCanoe(bark[i % 4], 5 + (i % 2) * 0.8), [x, y, z] = at(s, 0.5 + (i % 3) * 0.25); m.position.set(x, y + 0.08, z); m.rotation.set(0, a, 0.05); scene.add(m); });
    const afloat = [[142, -3, 0], [150, 3.5, 2], [160, -1, 4], [168, 5, 1]].slice(0, LITE ? 3 : 4).map(([s, lat, k], i) => { const m = makeCanoe(bark[i], true, ['#a4693a', '#8a5a44', '#b5814a', '#4f6f8f'][i]); scene.add(m); return { m, s, lat, k }; });
    r.updates.push((t) => { for (const { m, s, lat, k } of afloat) { const q = s - 9 + 7 * Math.cos(t * 0.045 + k); m.position.set(r.c(q) + lat, 0.1 + Math.sin(t * 1.4 + k) * 0.05, -q); m.rotation.y = Math.PI - (r.c(q + 2) - r.c(q - 2)) / 4 + (Math.sin(t * 0.045 + k) < 0 ? Math.PI : 0); m.userData.arms.forEach((a, n) => { a.rotation.x = Math.sin(t * 3 + n * 0.4 + k) * 0.4; }); } });

    /* fires, and people standing and talking around them. Hide and trade cloth, all plain. */
    fire(104.5, 7.4); fire(115.8, 9.2, true); fire(131, 7.8);
    const look = [['#c2965c', '#8c5a34'], ['#a4693a', '#6b4630'], ['#4f6f8f', '#8c5a34'], ['#d8b27a', '#8c5a34'], ['#a8453a', '#6b4630'], ['#b5814a', '#7a4a29'], ['#e4dcc8', '#8c5a34']];
    [[103, 6.6, 0], [103.6, 9, 1], [105.8, 6.4, 0], [106.4, 8.6, 1], [113.6, 8.4, 0], [114, 10.6, 1], [115.4, 11.6, 0], [117.8, 10.8, 1], [118.2, 8.6, 0], [116.8, 7, 0], [129.4, 7, 0], [130.2, 9.6, 1], [132.8, 8.6, 0], [112.6, 3, 0], [113.4, 3.6, 1], [100.8, 2.8, 0], [98, 3, 1], [122.6, 3, 0], [123.4, 3.6, 0], [126.6, 2.8, 1]].slice(0, LITE ? 17 : 20)
      .forEach(([s, off, long], i) => { const [top, low] = look[i % 7]; folk(s, off, { top, low, long: long === 1, skin: ['#a8704a', '#b07a52', '#9a6440'][i % 3], trim: ['#f0d9a8', '#8c3f2a', '#e8d2a0', '#3a4a6a'][i % 4], pose: i === 13 || i === 17 ? 1 : 0 }, 1.85); });
    for (const [s, off] of [[99.4, 3.6], [127.6, 3.4], [107.4, 5.6]]) folk(s, off, { top: '#cfa56a', low: '#8c5a34', trim: '#f0d9a8' }, 1.3);
    [[119.6, 11.4, '#35507a', '#d9c39a'], [120.4, 12.6, '#6b4a3a', '#4a3a30'], [116.8, 12.2, '#7a3a34', '#3a3238']].forEach(([s, off, top, low]) => folk(s, off, { skin: '#e0ac84', hair: '#5a3a26', top, low, hat: '#2a2428', trim: '#e8dcc0' }, 1.85));
    drift(few(60), { colours: ['#fff0b8', '#ffe08a'], size: 0.09, vel: [0.4, 0.04, 0.1], box: [46, 12, 46], sway: 2 });
  },
};

export const r1709 = {
  ...base, stop: 112, seed: 91, trees: 380, ever: 0.62, snow: true, lamp: 20, view: { from: [-7, 6.8, 13.5], look: [13, 4.4, -13] },
  c: bend(4, 2, 2.6), raise: (dx, s, d) => (dx > 0 ? smooth(8, 17, d) * 2.7 * smooth(84, 70, Math.abs(s - 128)) : 0),
  leaf: ['#c9d8ea', '#b0c3dc'], spruce: '#40627a',
  ground: ['#a3b4d0', '#dfe9f6', '#c8d6ea', '#9fb0ce'], grass: ['#8c8a86', '#a89f8c', '#cddbea'],
  water: ['#0a1a34', '#1c3c60', '#9a86a4', '#40567e'], sky: ['#0d1838', '#34406e', '#a07c92'], sun: [0.24, 0.24, '#e8eeff'], disc: 0.03,
  cloud: ['#8a86a8', '#2c325a'], cover: 0.6, range: '#232c50', shafts: 0.06, lift: '#33406a', light: ['#a8b8ec', 1.5, [8, 14, 8]], fill: ['#7c8ac4', '#3a4264', 1.45], fog: '#5c5c84',
  build(p) {
    const { scene, X, Y, drift } = p;
    town(p, { near: 8.5, gate: 126, lit: true, snow: true, houses: [[76, 16], [86, 18], [96, 16.4], [105.5, 18.5], [115, 16.2], [125, 19.5], [134, 16.4], [144, 18.4], [154, 16.4], [165, 18], [121, 29], [109, 29.5], [134, 29.5], [147, 29]].slice(0, LITE ? 11 : 14) });
    for (const [s, a] of [[118.4, 0.1], [122.6, -0.08]]) { const m = shoreCanoe('#8a7560'), x = X(s, 5.4); m.position.set(x, Y(x, s) + 0.55, -s); m.rotation.set(0, a, Math.PI); scene.add(m); }
    drift(few(320, 0.55), { colours: ['#ffffff', '#dfe8fa'], size: 0.12, vel: [0.5, -0.9, 0.2], box: [54, 22, 50], sway: 1 });
  },
};
