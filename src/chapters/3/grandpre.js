/**
 * 1755, Grand-Pré on the Minas Basin (Nova Scotia), an overcast September morning at low tide. A hard stop. What the picture rests on:
 * - salt marsh turned into fields behind dykes of marsh earth, drained by wooden sluices with a flap (aboiteaux), in long strips: UNESCO, "Landscape of Grand Pré" (as quoted in search; the page itself refused to open);
 * - the village on the upland above the marsh, about 2.5 km long, with houses, farm buildings and windmills; grain and cattle: Parks Canada, "History of Grand-Pré"; orchards beside the houses: Parks Canada, "Melanson Settlement". Used for what stood where, not for what it meant;
 * - houses with wooden outside walls on a stone footing (11.5 by 7.5 m), marsh hay for thatch, a round stone oven: Nova Scotia Museum, "The Acadians 3: The Home" (the dig at Belleisle, a farm left about 1755);
 * - men and boys held in the church from 5 September: Landscape of Grand Pré, "Archaeology"; Dictionary of Canadian Biography, "John Winslow". So only women and children are outside;
 * - ships waiting at the mouth of the Gaspereau, five of them by October: Wikipedia, "Bay of Fundy campaign", citing Faragher (2005). Most hired ships of 1755 in Winslow's journal are sloops, with one mast.
 * The church is not drawn: nobody knows how it looked or exactly where it stood. No source says how the windmills looked; one plain wooden one stands for them.
 * No soldiers, no loading and no fire. The card says what happened.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, few, hash, smooth } from '../../journey/kit.js';
import { animal, grain, railFence } from '../../journey/settle.js';
import { haystack, house, ship } from './parts.js';

const c = bend(4, 2, 0.6), w = (s) => 12 + 40 * smooth(136, 205, s);
const DYKE = 5.2, UP = 21; // where the ridge of the dyke and the foot of the upland are, from the water
export default {
  len: 214, stop: 108, side: 1, view: { from: [-7, 7.6, 13], look: [12, 3.6, -14] }, tall: { from: [-5, 7.8, 13], look: [8.4, 3, -12] }, open: true, hills: 0.5,
  c, w, hill: 3, rocks: 14, seed: 55, trees: 300, ever: 0.45, lamp: 0,
  clear: (x, s, side) => { const d = Math.abs(x - c(s)) - w(s); return side < 0 ? smooth(44, 30, d) : smooth(52, 44, d); },
  raise: (dx, s, d) => (dx > 0 ? 1.5 * smooth(DYKE - 2.6, DYKE - 0.5, d) * smooth(DYKE + 2.4, DYKE + 0.5, d) - 0.45 * smooth(DYKE, DYKE + 3, d) + 4 * smooth(UP - 2, UP + 14, d) : -0.75 * smooth(1, 4, d) * smooth(34, 20, d)),
  leaf: ['#5f8a4a', '#7a9648', '#4c7a44', '#93a04c', '#6a8f4a'], spruce: '#2f5a4a',
  ground: ['#9a5f48', '#94a054', '#a89f58', '#7a6a48'], grass: ['#a3a656', '#8f9a4e', '#b8b066', '#7d8c4a'],
  water: ['#4a4a48', '#8a7f74', '#e8e2d8', '#9a6a54'], sky: ['#7f93a6', '#a9b8c2', '#e4e0d6'], sun: [0.2, 0.3, '#fff6e0'], disc: 0.001,
  cloud: ['#e6e8ea', '#8f9ca8'], cover: 0.4, range: '#7d8f96', shafts: 0.05, lift: '#5c6670', light: ['#f2ecdc', 2.1, [-7, 13, 7]], fill: ['#d3dde4', '#8f8468', 1.75], fog: '#d3d6d2',
  build,
};

function build({ r, scene, rand, B, X, Y, folk, smoke, inst, drift }) {
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; }, kit = { scene, X, Y, smoke };

  /* the village, in a line along the upland */
  const home = { len: 9.4, deep: 6.6, high: 2.3, peak: 4, skin: 'boards', thatch: true, oven: true, chimneys: [], trim: '#8f7d64', door: '#6b4c38', cols: 3 };
  [[78, 30, '#a08c70', '#b8a474'], [93, 27, '#8f7f6a', '#a89668'], [109, 30, '#a69274', '#c0ac7a'], [125, 26, '#94826a', '#b09c6a'], [141, 29, '#a08c70', '#b8a474'], [158, 27, '#8f7f6a', '#a89668'], [174, 30, '#a69274', '#c0ac7a']].forEach(([s, off, wall, roof], i) => house(kit, s, off, { ...home, wall, roof, turn: ((i * 5) % 3 - 1) * 0.07, dig: 0.9 }));
  for (const [s, off] of [[101, 38], [122, 39], [164, 38]]) house(kit, s, off, { len: 11, deep: 7, high: 3, peak: 4.2, skin: 'boards', thatch: true, wall: '#877864', roof: '#a08e60', trim: '#6b5d4c', door: '#5a4636', cols: 1, chimneys: [], smokes: false, dig: 1 });

  /* a small wooden windmill. Its sails stand still. */
  { const [x, y, z] = at(146, 42), b = new Bag(); b.at(new THREE.CylinderGeometry(1.7, 2.7, 7.4, 8), '#8f8068', x, y + 3.5, z).at(new THREE.CylinderGeometry(1.74, 1.9, 0.25, 8), '#6b5d4a', x, y + 7.1, z).at(new THREE.ConeGeometry(2.05, 2, 8), '#a08e60', x, y + 8.2, z).box(0.2, 1.9, 1, '#5a4636', x - 2.4, y + 0.1, z);
    b.rod([x - 1.2, y + 7.3, z], [x - 2.7, y + 7.4, z], 0.16, '#5a4636'); for (let i = 0; i < 4; i++) { const a = 0.6 + i * Math.PI / 2, u = Math.cos(a), v = Math.sin(a), X0 = x - 2.6, C = [X0, y + 7.4, z], p = (k, o) => [X0, C[1] + u * k - v * o, C[2] + v * k + u * o]; b.rod(C, p(5.2, 0), 0.09, '#5a4636', 0.06, 4); b.rod(p(1.2, 1), p(5.1, 1), 0.04, '#6b5d4a', 0.04, 3); for (let k = 1.2; k <= 5.2; k += 0.8) b.rod(p(k, 0), p(k, 1), 0.035, '#6b5d4a', 0.035, 3); b.quad(p(1.3, 0.05), p(3, 0.05), p(3, 0.95), p(1.3, 0.95), '#d9d0ba'); }
    scene.add(b.mesh(MAT.moving)); }

  /* the marsh behind the dyke: long strips of grain and cut hay */
  const wheat = [], stubble = [], gap = LITE ? 1.1 : 0.78;
  const strip = (list, s0, s1, o0, o1, k = 1) => { for (let s = s0; s < s1; s += gap * k) for (let o = o0; o < o1; o += gap * k) if (hash(s * 3, o * 3) > 0.06) list.push([s + (rand() - 0.5) * 0.3 + (o - 8) * 0.35, o + (rand() - 0.5) * 0.3, rand()]); };
  strip(wheat, 101, 109, 8.4, 19.5); strip(stubble, 111, 121, 8.4, 19.5, 1.25); strip(wheat, 123, 131, 8.4, 19.5); strip(wheat, 84, 91, 8.4, 19.5, 1.2); strip(stubble, 133, 143, 8.4, 19.5, 1.3); strip(wheat, 146, 155, 8.4, 19.5, 1.25);
  const put = (hues, h) => (o, [s, off, q], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y, z); o.scale.set(1.25, h * (0.85 + q * 0.3), 1.25); k.set(hues[i % hues.length]); };
  inst(grain(), MAT.crop, wheat, put(['#d3b35a', '#c4a24c', '#dcc070', '#b8963f'], 0.95), { shadow: false, reach: 100 }); inst(grain(), MAT.crop, stubble, put(['#c9b87a', '#b8a868', '#bfae70'], 0.24), { shadow: false, reach: 90, small: true });
  for (const [s, off, k] of [[118, 10.5, 1], [121.6, 14.5, 1.1], [116.6, 16.6, 0.95], [138, 11, 1], [142.5, 15, 1.1], [97, 11, 1], [96, 16.4, 1.05]]) { const [x, y, z] = at(s, off); haystack(B, x, y, z, k); }
  for (const [s, off, a, o] of [[132.6, 9.6, 1.9, { patch: '#e8d9c0' }], [134.8, 12, -0.8, { colour: '#8a5a38' }], [94, 9.6, 1.2, { colour: '#6b4630' }]]) animal(r, scene, 'cow', ...at(s, off), a, o);

  /* grass on the ridge of the dyke, and a sluice under it that lets fresh water out and shuts against the tide */
  const turf = []; for (let i = 0; i < few(900, 0.45); i++) turf.push([60 + rand() * 130, DYKE + 0.9 + rand() * 1.6, rand()]);
  inst(grain(), MAT.crop, turf, put(['#8f9a4e', '#a3a656', '#7d8c4a'], 0.42), { shadow: false, reach: 80, small: true });
  for (const s of [114, 150]) { const [x, , z] = at(s, 0.8), b = new Bag(), y = 0.12; b.box(3.6, 0.14, 1.5, '#6b5440', 0, 0, 0).box(3.6, 0.14, 1.5, '#7a624a', 0, 0.95, 0); for (const q of [-0.7, 0.7]) b.box(3.6, 0.9, 0.14, '#5f4a38', 0, 0.1, q); b.box(0.12, 1.05, 1.3, '#8a7054', -1.9, 0.02, 0, { rz: -0.28 }).box(0.5, 0.45, 1.1, '#241c18', -1.55, 0.2, 0); for (const q of [-0.85, 0.85]) for (const u of [-1.7, 0.2]) b.rod([u, -0.8, q], [u, 1.7, q], 0.1, '#5a4636', 0.09, 5); const m = b.mesh(MAT.moving); m.position.set(x + 1.2, y, z); scene.add(m); }

  /* apple trees by the houses, and fences */
  const apples = []; for (const [s0, o0] of [[84, 33], [116, 33.5], [132, 32], [148, 32]]) for (let i = 0; i < 6; i++) apples.push([s0 + (i % 3) * 2.6 - 2, o0 + Math.floor(i / 3) * 3, i]);
  inst(new THREE.CylinderGeometry(0.1, 0.16, 1.5, 5), MAT.wood, apples, (o, [s, off], k) => { const [x, y, z] = at(s, off); o.position.set(x, y + 0.7, z); k.set('#5f4a38'); }, { reach: 120 });
  const crown = apples.flatMap(([s, off, i]) => [0, 1, 2].map((j) => [s + Math.cos(j * 2.1 + i) * 0.5, off + Math.sin(j * 2.1 + i) * 0.5, j])); inst(new THREE.IcosahedronGeometry(1, 1), MAT.leaf, crown, (o, [s, off, j], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y + 1.9 + j * 0.25, z); o.scale.setScalar(0.95); k.set(['#6f944a', '#5f8a4a', '#7f9e50'][i % 3]); }, { reach: 120 });
  if (!LITE) inst(new THREE.IcosahedronGeometry(1, 0), MAT.rock, crown.flatMap((e, i) => [[...e, i], [...e, i + 40]]), (o, [s, off, j, q], k) => { const [x, y, z] = at(s, off); o.position.set(x - 0.5 + Math.sin(q) * 0.5, y + 1.6 + j * 0.3 + Math.cos(q * 2) * 0.4, z + Math.cos(q) * 0.8); o.scale.setScalar(0.1); k.set('#b8473a'); }, { shadow: false, reach: 60, small: true });
  railFence({ X, Y, B }, [[82, 21.4], [112, 21.4]], '#8f7f6a'); railFence({ X, Y, B }, [[118, 21.4], [160, 21.4]], '#8f7f6a');

  /* women and children of the village. The men and boys were being held in the church. */
  const cloth = (top, more) => ({ skin: '#e0b08c', hair: '#efe6d4', top, low: top, long: true, trim: '#e8dcc4', ...more }), child = (top, more) => ({ skin: '#e0b08c', hair: '#6b4a30', top, low: '#6b5844', trim: '#d9ccb0', ...more });
  [[113, 5.2, '#5f6f86'], [114.1, 5.3, '#7a5248'], [122.6, 5.2, '#6b6250'], [128, 22.8, '#7a5248'], [126.8, 23, '#5f6f86'], [110, 23.6, '#6f6a80'], [97, 22.8, '#6b6250'], [117, 7.6, '#8a7a5c']].forEach(([s, off, top], i) => folk(s, off, cloth(top, { skin: i % 3 ? '#e0b08c' : '#d2a07c' }), 1.8));
  [[113.6, 5.1, '#a08a68', 1.15], [123.5, 5.2, '#7f8a7a', 1.25], [122, 5.2, '#94786a', 0.95], [127.4, 22.6, '#a08a68', 1.2], [109.2, 23.4, '#7f8a7a', 1.05]].forEach(([s, off, top, k], i) => folk(s, off, child(top, { long: i % 2 === 0 }), k));

  /* the ships, waiting at anchor a long way out */
  [[166, 7, 0.5, 15], [184, 19, 0.9, 16], [190, -3, 0.3, 14], [198, 30, 1.2, 15], [206, 11, 0.6, 16]].forEach(([s, dx, a, len], i) => { const m = ship({ len, wide: 2.3, high: 2.1, masts: i === 3 ? [[-0.2, 12], [0.18, 12.6]] : [[-0.12, 15]], rig: 'fore', colour: ['#4f3d30', '#3f342c', '#5a4636'][i % 3], band: '#8f7a58' }); m.position.set(c(s) + dx, 0, -s); m.rotation.y = a; scene.add(m); r.updates.push((t) => { m.position.y = Math.sin(t * 0.8 + i * 2) * 0.06; m.rotation.z = Math.sin(t * 0.6 + i) * 0.012; }); });
  drift(few(26), { colours: ['#e8e4d4'], size: 0.07, vel: [0.5, 0.02, 0.1], box: [50, 14, 48], sway: 1.5 });
}
