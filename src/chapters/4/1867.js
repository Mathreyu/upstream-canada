/**
 * 1867, the Ottawa River below the new parliament buildings, a warm afternoon at the start of July. What the picture rests on:
 * - three buildings of cream Nepean sandstone with red arches, on rock that drops almost straight to the river: Abbott's Guide to Ottawa (Wikisource); grey and green slate roofs, work not finished until 1876-77: House of Commons, "Original Parliament Building";
 * - the middle tower was still short in 1867: caption of an 1867 photograph, "Uppertown / Parliament Hill" (National Capital FreeNet). The round library was finished only in 1876: Library of Parliament. How high its walls stood in 1867 is not in any source read, so it is drawn half built, with scaffolding;
 * - eight locks of the Rideau Canal in the gully beside the hill, two stone buildings of 1827: Parks Canada lock history;
 * - rafts made of cribs of 20 to 40 squared timbers, with bunkhouses and a cook's crib: Ontario Heritage Trust, "Timber rafting on the Ottawa"; lumber piles on the shore flats: a stereo view described by Maritime History of the Great Lakes and pages on the Ottawa timber trade.
 * Going upstream here is going west, so the hill is on the left bank. No flags, crowd or fireworks: this is a working day on the river. The river is in Algonquin country; no source read shows Algonquin people at this landing in 1867, so the picture does not claim it, and the card says who the law left out.
 */
import { MAT, THREE, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, gable, smooth } from '../../journey/kit.js';
import { cone, crib, front, lumber, side, stand, taper } from './parts.js';

const W = 15, c = bend(-5, 2, 1.8), TOP = 11.5, CANAL = 84;
const hillAt = (s) => smooth(90, 98, s) * smooth(196, 180, s) + smooth(79, 70, s) * smooth(40, 56, s) * 0.8;
export default {
  len: 226, stop: 106, side: -1, view: { from: [6.5, 7.4, 13], look: [-14.6, 9.6, -12.5] }, tall: { from: [5, 7.6, 13], look: [-15.4, 10, -11.5] },
  c, w: () => W, hill: 10, seed: 67, trees: 330, ever: 0.36, woods: 1.1, lamp: 0, rocks: 260,
  clear: (x, s, sd) => { const off = Math.abs(x - c(s)) - W; return sd < 0 ? smooth(80, 66, Math.abs(s - 126)) * 1 : 0; },
  raise: (dx, s, d) => (dx < 0 ? hillAt(s) * (smooth(5.6, 9.4, d) * 0.92 + smooth(9.4, 14, d) * 0.08) * TOP : 0),
  leaf: ['#4a9440', '#6fae46', '#35803f', '#87b84e', '#5aa248'], spruce: '#2a6a4a',
  ground: ['#cbb084', '#8fb24e', '#a8b456', '#a89f90'], grass: ['#96ba50', '#b0c45c', '#78a248', '#cfca70'],
  water: ['#14485c', '#3a8a96', '#ffe6b0', '#a08a5c'], sky: ['#2f78c8', '#8cc6e0', '#ffe8b4'], sun: [0.3, 0.24, '#ffe9a6'], disc: 0.04,
  cloud: ['#fff6e2', '#b4c0d4'], cover: 0.62, range: '#5f8f9a', shafts: 0.2, lift: '#5a5c74', light: ['#ffe8b8', 3.1, [10, 11, 6]], fill: ['#d4e4ec', '#a08c50', 1.5], fog: '#f0e4c0',
  build,
};
const STONE = '#dcc9a0', PALE = '#efe3c6', RED = '#b8664a', SLATE = '#5c6a70', GREEN = '#62786c';
/** A pointed window under a small red arch. */
const lancet = (b, f, x, y, z, w = 0.8, h = 1.7) => { if (f === 'x') { b.box(0.12, h + 0.1, w + 0.26, PALE, x, y - 0.05, z).box(0.16, h, w, '#43525e', x - 0.02, y, z).at(gable(w + 0.26, 0.62, 0.14), RED, x - 0.02, y + h, z, { ry: Math.PI / 2 }); } else b.box(w + 0.26, h + 0.1, 0.12, PALE, x, y - 0.05, z).box(w, h, 0.16, '#43525e', x, y, z + f * 0.02).at(gable(w + 0.26, 0.62, 0.14), RED, x, y + h, z + f * 0.02); };
/** A tower: square stone shaft, pointed windows, and a steep slate cap with a flat top. */
function tower(b, x, z, w, h, cap, colour = SLATE) { b.box(w, h, w, STONE, x, 0, z).box(w + 0.3, 0.3, w + 0.3, PALE, x, h, z).box(w + 0.16, 0.22, w + 0.16, PALE, x, h * 0.55, z).at(taper(w + 0.2, cap, w + 0.2, 0.42), colour, x, h + 0.3 + cap / 2, z).box(w * 0.46, 0.14, w * 0.46, '#4a4e52', x, h + 0.3 + cap, z); for (const e of [-1, 1]) b.rod([x, h + cap + 0.3, z + e * w * 0.16], [x, h + cap + 1.4, z + e * w * 0.16], 0.05, '#3c4046', 0.03, 4); for (const y of [h * 0.18, h * 0.66]) { lancet(b, 'x', x - w / 2, y, z, w * 0.3, h * 0.2); for (const q of [-1, 1]) lancet(b, q, x, y, z + q * w / 2, w * 0.3, h * 0.2); } }
/** A long wing: two floors, a steep slate roof with little windows and chimneys. The ridge follows the river. */
function wing(b, z, L, D, H, { x = 0, roof = SLATE, peak = 3 } = {}) { b.box(D, H, L, STONE, x, 0, z).box(D + 0.24, 0.26, L + 0.1, PALE, x, H, z).box(D + 0.12, 0.2, L + 0.1, PALE, x, H * 0.5, z).at(taper(D + 0.3, peak, L + 0.1, 0.42, 0.97), roof, x, H + 0.26 + peak / 2, z).box(D * 0.4, 0.16, L * 0.96, '#4a4e52', x, H + 0.26 + peak, z); const n = Math.floor(L / 2.1), f = x - D / 2; for (let i = 0; i < n; i++) { const q = z + (i - (n - 1) / 2) * 2.1; for (const y of [0.7, H * 0.58]) lancet(b, 'x', f, y, q, 0.75, H * 0.24); if (i % 2 === 0) b.box(1.2, 1, 0.8, PALE, f + 0.75, H + 0.5, q).at(gable(1.1, 0.8, 1.4), dark(roof, 0.9), f + 0.75, H + 1.5, q, { ry: Math.PI / 2 }).box(0.1, 0.6, 0.45, '#43525e', f + 0.13, H + 0.7, q); } for (const k of [-0.34, 0.34]) b.box(0.7, 2.2, 0.9, STONE, x + 0.6, H + peak - 0.5, z + k * L).box(0.84, 0.18, 1.04, PALE, x + 0.6, H + peak + 1.7, z + k * L); }

function build(p) {
  const { r, scene, B, X, Y, folk, drift, rand, inst } = p, at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };

  /* the middle building, seen from behind as it is from the river, with the short tower beyond it and the half-built library in front */
  { const b = new Bag(), D = 8.5; wing(b, 0, 30, D, 6.4); for (const q of [-1, 1]) { tower(b, -0.4, q * 15.6, 5, 9, 3.8, GREEN); tower(b, -0.8, q * 6.8, 3.4, 8.4, 3, GREEN); } b.box(4.6, 13, 4.6, STONE, 6.4, 0, 0).box(5, 0.35, 5, PALE, 6.4, 13, 0).box(5, 0.35, 5, PALE, 6.4, 9.4, 0); for (const y of [10]) for (const k of [-1, 1]) lancet(b, 'x', 4.1, y, k * 1.1, 0.9, 1.9); lancet(b, 1, 6.4, 10, 2.3, 1.2, 1.9); lancet(b, -1, 6.4, 10, -2.3, 1.2, 1.9); for (const e of [-2, 2]) for (const k of [-2, 2]) b.box(0.6, 1.5, 0.6, PALE, 6.4 + e, 13.2, k);
    const lx = -8.4, R = 4.4, n = 16; b.at(new THREE.CylinderGeometry(R, R, 5, n), STONE, lx, 2.5, 0).at(new THREE.CylinderGeometry(R + 0.12, R + 0.12, 0.3, n), PALE, lx, 5, 0).at(new THREE.CylinderGeometry(R - 0.6, R - 0.6, 0.2, n), '#6a5a48', lx, 5.1, 0).box(2.6, 3.6, 3, STONE, -4.6, 0, 0); for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * Math.PI * 2, u = Math.cos(a), v = Math.sin(a); b.box(0.9, i % 3 ? 4.6 : 6, 0.5, PALE, lx + u * (R + 0.4), 0, v * (R + 0.4), { ry: -a }); if (i % 2) b.box(0.12, 2.2, 0.8, '#43525e', lx + u * (R + 0.02), 1.6, v * (R + 0.02), { ry: -a }); }
    const wood = '#b98f58'; for (let i = 0; i < (LITE ? 8 : 12); i++) { const N = LITE ? 8 : 12, a = i / N * Math.PI * 2, a2 = (i + 1) / N * Math.PI * 2, q = R + 1.5, P = (t, y) => [lx + Math.cos(t) * q, y, Math.sin(t) * q]; b.rod(P(a, -0.4), P(a, 8.2), 0.08, wood, 0.07, 4); for (const y of [2.6, 5.2, 7.4]) b.rod(P(a, y), P(a2, y), 0.06, wood, 0.06, 4); if (i % 3 === 0) b.rod(P(a, 0), P(a2, 5.2), 0.05, wood, 0.05, 4); } b.rod([lx, 5, 0], [lx, 11, 0], 0.13, wood, 0.1, 5).rod([lx - 2.6, 9.6, 1.4], [lx + 1.2, 10.9, -0.6], 0.09, wood, 0.08, 5).rod([lx - 2.6, 9.6, 1.4], [lx - 2.6, 6.6, 1.4], 0.03, '#4a3c34', 0.03, 3).box(0.9, 0.6, 0.9, PALE, lx - 2.6, 6, 1.4);
    stand(p, b, 144, -26, { sink: 0.3 }); }
  /* the two office buildings, one on each side */
  { const b = new Bag(); wing(b, 0, 17, 7.6, 5.4, { roof: GREEN, peak: 2.8 }); tower(b, -0.8, 9, 4.2, 9.4, 4.2); tower(b, -0.4, -9.4, 3.6, 7, 3); stand(p, b, 108, -28, { sink: 0.2, turn: -0.12 }); }
  { const b = new Bag(); wing(b, 0, 17, 7.6, 5.4, { roof: GREEN, peak: 2.8 }); tower(b, -0.8, -8.6, 4.4, 10, 4.6); tower(b, -0.4, 9, 3.6, 7, 3); stand(p, b, 177, -26, { sink: 0.2, turn: 0.1 }); }

  /* the cliff: broken ledges of grey limestone with small trees holding on */
  const ledges = [], green = []; for (let i = 0; i < few(520, 0.55); i++) { const s = 92 + rand() * 100, d = 5.8 + rand() * 4.2; ledges.push([s, d, rand()]); } for (let i = 0; i < few(95, 0.6); i++) { const s = 92 + rand() * 100, d = 5.6 + rand() * 6; for (let j = 0; j < 4; j++) green.push([s + rand() * 1.5, d + rand() * 0.7, rand()]); }
  inst(new THREE.BoxGeometry(1, 1, 1), MAT.rock, ledges, (o, [s, d, q], k, i) => { const [x, y, z] = at(s, -d); o.position.set(x - 0.1, y, z); o.scale.set(1.5 + q, 0.35 + (i % 5) * 0.13, 1.8 + q * 3.4); o.rotation.set(0, (q - 0.5) * 0.3, (q - 0.5) * 0.08); k.set(['#a59d8e', '#b5ad9c', '#928c82', '#9d9890'][i % 4]); }, { reach: 130 });
  inst(new THREE.IcosahedronGeometry(1, 1), MAT.leaf, green, (o, [s, d, q], k, i) => { const [x, y, z] = at(s, -d); o.position.set(x + 0.2, y + 0.4, z); o.scale.set(0.32 + q * 0.42, 0.3 + q * 0.45, 0.36 + q * 0.42); k.set(['#4d8a3e', '#659a44', '#3d773c', '#7a9f4a'][(i >> 2) % 4]).offsetHSL(0, 0, (q - 0.5) * 0.06); }, { reach: 120 });

  /* the canal locks in the gully, two old stone buildings beside them */
  for (let i = 0; i < 6; i++) { const [x, , z] = at(CANAL, -(2 + i * 5)), y = 0.1 + i * 1.5; for (const q of [-1, 1]) B.box(5, y + 1.6, 1.3, i % 2 ? '#a5a198' : '#b1ada3', x, -0.6, z + q * 2.9); B.box(5, 0.1, 4.6, '#5f8f92', x, y + 0.2, z).box(0.35, 1.9, 4.6, '#6a5040', x + 2.4, y - 0.7, z).box(0.3, 0.2, 5.4, '#4a3a32', x + 2.4, y + 1.2, z); }
  for (const [s, off] of [[74.6, 13], [93.6, 12.4]]) { const b = new Bag(); b.box(5.6, 5.4, 7.6, '#a7a296', 0, 0, 0).at(gable(6.4, 2.4, 8.2), '#6f6a66', 0, 5.4, 0).at(gable(5.4, 2.1, 8.26), '#a7a296', 0, 5.4, 0); for (const z of [-2.5, 0, 2.5]) for (const y of [0.9, 3.3]) front(b, -2.8, y, z, 0.9, 1.3); for (const q of [-1, 1]) side(b, 0, 3.3, q * 3.8, q, 0.9, 1.3); stand(p, b, s, -off, { sink: 0.9 }); }

  /* sawn boards piled on the flat shore below the cliff */
  const piles = [[98, 3.4, 2.4], [101.4, 5.4, 1.6], [104, 3.2, 2.8], [116, 3.4, 2.6], [119.6, 5, 2], [122.4, 3.2, 3], [126, 4.6, 1.8], [129.4, 3.2, 2.6], [133.4, 4.8, 2.2], [146, 3.4, 2.8], [149.6, 5, 1.8], [152.6, 3.4, 2.4], [157, 4.2, 2.8], [161, 3.2, 2]]; piles.forEach(([s, off, h], i) => { const [x, y, z] = at(s, -off); lumber(B, x, y - 0.05, z, { h, l: 2.7, w: 3.4, turn: (i % 3 - 1) * 0.12 }); });

  /* timber rafts: cribs tied side by side, coming down the river. One moves, the others wait by the shore. */
  const raftMen = [], men = [['#e0ac84', '#5a3a26', '#a8342c', '#3f4a5c', '#4a3a30'], ['#a8704a', '#1f1820', '#d9ccb0', '#54483f', '#2a2428'], ['#e6b894', '#7a4a30', '#35607a', '#4a4238', '#c9a45c'], ['#c08a60', '#241a1a', '#6f7f5a', '#3f3a44', '#3a3440'], ['#6b4430', '#1a1418', '#c98a4a', '#3f4a5c', '#8a7350'], ['#e0ac84', '#c98a40', '#f0e6d0', '#5a4a3c', '#4a3a30']];
  const raft = (s, lat, cols, rows, cabins, crew, turn = 0) => { const g = new THREE.Group(); for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const m = crib({ cabin: cabins.includes(i + j * cols) }); m.position.set((i - (cols - 1) / 2) * 5.15, 0, (j - (rows - 1) / 2) * 8.2); g.add(m); } const oars = new Bag(); for (const q of [-1, 1]) for (const e of [-1, 1]) { const z = q * rows * 4.1, x = e * cols * 1.6; oars.rod([x, 1, z - q * 1.8], [x + e * 0.3, 0.15, z + q * 3.2], 0.07, '#8a6440', 0.06, 5).box(0.3, 1, 0.3, '#94693c', x, 0.4, z - q * 0.3); } g.add(oars.mesh(MAT.moving)); g.position.set(c(s) + lat, -0.12, -s); g.rotation.y = turn; scene.add(g);
    for (const [x, z, k, pose] of crew) { const [skin, hair, top, low, hat] = men[k % 6], m = folk(s, -1, { skin, hair, top, low, hat, trim: '#e4d8c0', pose }, 1.85); raftMen.push({ m, g, x, z }); } return g; };
  raft(126, -6.8, 1, 2, [1], [[-1.4, 5.6, 0], [1.2, 3.4, 1, 1], [1.6, -5.8, 2]], 0.04); const moving = raft(150, 6.6, 2, LITE ? 2 : 3, LITE ? [1] : [2, 5], [[-3, 9, 3, 1], [3.4, 8, 4], [-1, 0.6, 5], [3, -4.4, 0]]);
  r.updates.push((t) => { const s = 162 - ((t * 0.35) % 26) * 1; moving.position.set(c(s) + 8.4, -0.12 + Math.sin(t * 0.8) * 0.03, -s); moving.rotation.y = -(c(s + 3) - c(s - 3)) / 6; for (const { m, g, x, z } of raftMen) { const q = g.rotation.y; m.position.x = g.position.x + x * Math.cos(q) + z * Math.sin(q); m.position.z = g.position.z - x * Math.sin(q) + z * Math.cos(q); m.userData.y = g.position.y + 0.42 + 0.88; } });
  [[113, 4, 0], [113.8, 4.6, 3], [125.4, 2, 4], [143, 3, 2], [143.8, 3.6, 1], [108.6, 3, 5]].forEach(([s, off, k]) => { const [skin, hair, top, low, hat] = men[k]; folk(s, -off, { skin, hair, top, low, hat, trim: '#e4d8c0' }, 1.85); });
  drift(few(60), { colours: ['#fff4c0', '#ffe49a'], size: 0.09, vel: [-0.5, 0.03, 0.12], box: [48, 13, 46], sway: 2 });
}
