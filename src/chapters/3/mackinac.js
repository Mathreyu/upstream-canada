/**
 * 1815, Mackinac Island in Lake Huron, a July evening after the war. What the picture rests on:
 * - a small crescent harbour under a cliff, the fort above the village "its white walls gleaming in the sun", about 150 houses of an old French settlement, and in the trading season a beach "constantly lined with Indian wigwams and bark canoes": Henry Schoolcraft, "Summary Narrative" of 1820, Project Gutenberg;
 * - homes along the shore, canoes, a two-masted ship and the fort on its hill: catalogue text for Richard Dillon's print "Michilimackinac on Lake Huron" (Montreal, 1813), Clements Library. The print itself was not seen;
 * - stone walls (1780 to 1812) and stone corner towers with a wider upper floor of squared timber (1798): SAH Archipedia, "Fort Mackinac"; The Canadian Encyclopedia, "Fort Mackinac" (both read only as search excerpts);
 * - Britain gave the island back on 18 July 1815 and moved to Drummond Island: Dictionary of Canadian Biography, "Robert McDouall".
 * No soldiers, flags or guns, and no battle. The people on the beach did not sign the treaty; the card says so, and the picture does not show them being told.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, makeCanoe, smooth } from '../../journey/kit.js';
import { logHouse, shoreCanoe } from '../../journey/settle.js';
import { clear, lodge, ship } from './parts.js';

const c = bend(5, 2, 0.2), w = (s) => 14 + 16 * Math.exp(-(((s - 146) / 26) ** 2)), CLIFF = 24, TOP = 10;
const bluff = (s) => smooth(96, 72, Math.abs(s - 136));
export default {
  len: 214, stop: 108, side: 1, view: { from: [-9.5, 7, 16], look: [11, 5.6, -15] }, tall: { from: [-7, 5.8, 16], look: [11.5, 6.4, -13] },
  c, w, hill: 12, rocks: 120, seed: 15, trees: 245, ever: 0.55, lamp: 16, hills: 0.5,
  clear: (x, s, side) => { const d = Math.abs(x - c(s)) - w(s); return side > 0 ? bluff(s) * (d < CLIFF - 1 ? 1 : smooth(38, 30, Math.abs(s - 149)) * smooth(48, 42, d)) : 0; },
  raise: (dx, s, d) => (dx > 0 ? bluff(s) * TOP * smooth(CLIFF, CLIFF + 6, d) : 0),
  leaf: ['#3f7a52', '#5a8f54', '#2f6a50', '#6f9a58', '#4a8456'], spruce: '#1c4a4a',
  ground: ['#d8c8b4', '#7f9a5c', '#94986a', '#a89a8c'], grass: ['#7f9f5c', '#94a864', '#6b8f58', '#a8a870'],
  water: ['#0f3a5a', '#2f8f9f', '#ffb4a0', '#a49488'], sky: ['#2c3f8f', '#8f84c0', '#ff9f8c'], sun: [-0.34, 0.045, '#ffc890'], disc: 0.05,
  cloud: ['#ffb8a4', '#6b5f9f'], cover: 0.58, range: '#5a5a94', shafts: 0.16, lift: '#4a4a80', light: ['#ffb088', 2.7, [-11, 6, 8]], fill: ['#a8a8dc', '#7a6470', 1.55], fog: '#e8a8a4',
  build,
};

function build({ r, scene, rand, B, G, X, Y, folk, smoke, fire, inst, drift }) {
  clear(scene, 84, 84);
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; }, kit = { scene, X, Y, smoke };

  /* the fort: white stone walls along the edge of the cliff, wooden corner towers, long roofs behind */
  const stone = '#fffaf0', cap = '#cfc4b4', b = new Bag(), edge = [[126, 33], [133, 31.4], [142, 30.6], [152, 30.6], [162, 31.2], [170, 33]];
  edge.slice(1).forEach(([s1, o1], i) => { const [s0, o0] = edge[i], n = 5; for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, s = s0 + (s1 - s0) * t, [x, y, z] = at(s, o0 + (o1 - o0) * t), [xa] = at(s0, o0), [xb] = at(s1, o1), ry = Math.atan2(xb - xa, -(s1 - s0)), l = Math.hypot(xb - xa, s1 - s0) / n + 0.25; b.box(0.9, 6.4, l, k % 2 ? stone : dark(stone, 0.95), x, y - 3, z, { ry }).box(1.15, 0.28, l, cap, x, y + 3.4, z, { ry }); for (let q = 0; q < 3; q++) b.box(0.08, 0.4, 0.8, dark(stone, 0.86), x - 0.47, y - 1.4 + q * 1.5, z + ((q * 7 + k * 3) % 5 - 2) * 0.3, { ry }); } });
  const block = (s, off) => { const [x, y, z] = at(s, off); b.box(4.4, 5.4, 4.4, stone, x, y - 1.5, z).box(5.4, 2.5, 5.4, '#c9b89c', x, y + 3.9, z).at(new THREE.ConeGeometry(4.3, 2.6, 4), '#6b5a54', x, y + 7.7, z, { ry: Math.PI / 4 }).box(0.7, 0.9, 0.7, '#a39a90', x, y + 8.4, z); for (const q of [-1.3, 1.3]) { b.box(0.1, 0.5, 0.7, '#2f2a30', x - 2.72, y + 4.9, z + q); b.box(0.7, 0.5, 0.1, '#2f2a30', x + q, y + 4.9, z + 2.72); } };
  block(127, 34.6); block(169, 34.6);
  for (const [s, off, l, lit] of [[141, 37, 15, 1], [157, 38, 11, 0]]) { const [x, y, z] = at(s, off); b.box(6, 4.6, l, '#e6dccc', x, y, z).at(new THREE.CylinderGeometry(0.4, 4.6, 2.7, 4), '#74645e', x, y + 5.9, z, { ry: Math.PI / 4, s: [0.98, 1, l / 6.2] }); for (const q of [-0.3, 0.3]) b.box(0.8, 1.6, 0.8, '#a39a90', x, y + 6.4, z + q * l); for (let i = 0; i < 5; i++) (lit ? G : b).box(0.1, 1.1, 0.8, lit ? '#ffc06a' : '#3a4460', x - 3.02, y + 2.6, z + (i - 2) * l / 5.6, lit ? { boost: 1.5 } : {}); }
  scene.add(b.mesh(MAT.moving));

  /* pale rock showing through the trees of the cliff */
  const face = []; for (let i = 0; i < few(150, 0.6); i++) face.push([70 + rand() * 130, CLIFF + 0.6 + rand() * 5, rand()]);
  inst(new THREE.IcosahedronGeometry(1, 0), MAT.rock, face, (o, [s, off, q], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y, z); o.scale.set(0.8, 0.6 + q, 1.2 + q * 1.4); k.set(['#e0d4c4', '#cfc0b0', '#bfae9f'][i % 3]); }, { reach: 130 });
  const shrubs = []; for (let i = 0; i < few(200, 0.6); i++) shrubs.push([70 + rand() * 130, CLIFF + rand() * 6, rand()]);
  inst(new THREE.IcosahedronGeometry(1, 1), MAT.leaf, shrubs, (o, [s, off, q], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y + 0.3, z); o.scale.setScalar(0.5 + q * 0.8); k.set(['#3f7a52', '#2f6a50', '#5a8f54'][i % 3]); }, { reach: 120 });

  /* the village under the cliff */
  [[84, 17], [94.5, 18.5], [105, 17], [115, 18.6], [125.5, 17.4], [136, 18.6], [146.5, 17.2], [157, 18.4], [168, 17]].forEach(([s, off], i) => logHouse(kit, s, off, { wall: ['#c9b89c', '#a08a70', '#b8a488', '#8f7a64'][i % 4], roof: ['#7f6a60', '#94806c', '#6f6460'][i % 3], len: 6.6 + (i % 3) * 0.7, posts: i % 2 === 0, lit: i % 3 !== 1, shift: i % 2 ? 1.5 : -1.5, smokes: i % 3 === 0, turn: ((i % 3) - 1) * 0.05 }));

  /* bark lodges along the beach, with fires between them */
  [[90, 7.4], [97.5, 8.6], [103.5, 7], [110.5, 9], [117, 7.4], [124, 9], [131, 7.2], [138, 8.8], [145, 7.4], [152, 8.6]].slice(0, LITE ? 8 : 10).forEach(([s, off], i) => lodge(kit, s, off, { seed: i + 3, turn: ((i % 3) - 1) * 0.2, W: 1.9 + (i % 3) * 0.2, L: 2.5 + (i % 2) * 0.4, H: 2.3 + (i % 2) * 0.3 }));
  fire(107, 5, true); fire(121, 5.2); fire(134.6, 5);
  const bark = ['#d8bc8c', '#c9a874', '#e0c898', '#bd9a68'];
  [[93, 1.2], [100, 1.1], [105.4, 1.3], [112, 1.15], [115, 1.3], [119, 1.1], [126.4, 1.25], [129.4, 1.1], [137, 1.2], [141, 1.3]].slice(0, LITE ? 7 : 10).forEach(([s, a], i) => { const m = shoreCanoe(bark[i % 4], 5.2 + (i % 3) * 0.7), [x, y, z] = at(s, 0.5 + (i % 3) * 0.3); m.position.set(x, y + 0.08, z); m.rotation.set(0, a, 0.05); scene.add(m); });
  const boat = makeCanoe('#cda472', true, '#4f6f8f'); scene.add(boat); r.updates.push((t) => { const s = 132 + 10 * Math.sin(t * 0.05); boat.position.set(r.c(s) + 3, 0.1 + Math.sin(t * 1.4) * 0.05, -s); boat.rotation.y = Math.cos(t * 0.05) < 0 ? Math.PI : 0; boat.userData.arms.forEach((a, n) => { a.rotation.x = Math.sin(t * 3 + n * 0.4) * 0.4; }); });
  const m = ship({ len: 20, wide: 2.7, high: 2.5, masts: [[-0.2, 14.5], [0.17, 15.5]], colour: '#3f3438' }); m.position.set(r.c(168) + 3, 0, -168); m.rotation.y = 0.8; scene.add(m); r.updates.push((t) => { m.position.y = Math.sin(t * 0.7) * 0.05; m.rotation.z = Math.sin(t * 0.5) * 0.012; });

  /* people of the beach and the village, in cloth shirts, blankets and hide */
  const wear = (top, more) => ({ skin: '#a8704a', hair: '#1f1820', top, low: '#6b4630', trim: '#e8d2a0', ...more }), tops = ['#4f6f8f', '#a8453a', '#e4dcc8', '#6b7f5a', '#c2965c', '#7a4a63', '#3f4f7a'];
  [[105.6, 4.4, 0], [108.4, 4.2, 1], [106.2, 6.4, 1], [108.4, 6.2, 0], [112.6, 3.4, 1], [113.6, 4, 0], [119.6, 4.4, 1], [122.4, 4.6, 0], [121.2, 6.6, 1], [116.4, 2.6, 0], [101.6, 3.6, 1], [133.4, 4.2, 0], [136, 4.6, 1], [128, 3.2, 0], [98.6, 4, 0]].slice(0, LITE ? 13 : 15).forEach(([s, off, long], i) => folk(s, off, wear(tops[i % 7], { long: long === 1, wrapUp: i % 5 === 2, skin: ['#a8704a', '#b07a52', '#9a6440', '#c08a60'][i % 4], trim: ['#e8d2a0', '#8c3f2a', '#3a4a6a'][i % 3] }), 1.85));
  for (const [s, off] of [[107.2, 3.4], [114.4, 5.4], [123.4, 3.6]]) folk(s, off, wear('#cfa56a', { trim: '#f0d9a8' }), 1.25);
  [[110.4, 13, '#35507a', '#d9c39a', '#2a2428'], [120.6, 13, '#6b4a3a', '#4a3a30', '#5a4432'], [130, 12.6, '#8a5a44', '#4a4238', null]].forEach(([s, off, top, low, hat]) => folk(s, off, { skin: '#d8a27a', hair: '#5a3a26', top, low, hat: hat ?? undefined, trim: '#e8dcc0' }, 1.85));
  drift(few(90), { colours: ['#ffe08a', '#c8f07a'], size: 0.07, vel: [0.2, 0.05, 0.1], box: [46, 9, 46], sway: 1.6, glow: 1.3, blink: true });
}
