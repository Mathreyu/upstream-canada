/**
 * 1793, Queenston on the Niagara River, a grey March evening. A hard stop. What the picture rests on:
 * - Adam Vrooman lived at Queenston; Chloe Cooley was taken across the river on 14 March 1793: Dictionary of Canadian Biography, "Chloe Cooley";
 * - a two-storey greystone house with side wings and covered galleries above the river, begun in 1791, among "modest wooden neighbours" and clearings: Dictionary of Canadian Biography, "Robert Hamilton";
 * - a wharf and storehouses on the west bank from 1789 and 1791: Niagara Falls Heritage Foundation, "Hamilton Wharf, Queenston"; Ontario Heritage Trust, "Founding of Queenston";
 * - the steep ridge the river cuts through just above the village: Heritage Trust and encyclopedia pages on Queenston Heights.
 * Going upstream here is going south, so the right bank is Upper Canada and the left bank the United States. The real river is much wider.
 * Nobody is drawn, no boat is on the water and nothing is acted out. No source read shows the far bank in 1793, so it is only woods.
 */
import { MAT, THREE } from '../../journey/view.js';
import { Bag, bend, dark, few, gable, smooth } from '../../journey/kit.js';
import { logHouse, railFence } from '../../journey/settle.js';
import { bareTrees, front, side, stand } from '../4/parts.js';

const W = 13, c = bend(4, 2, 1.1), town = (s) => smooth(62, 50, Math.abs(s - 122));
export default {
  len: 220, stop: 104, side: 1, view: { from: [-4, 7, 12.5], look: [6, 4.4, -16] }, tall: { from: [-5.6, 7.2, 12.5], look: [9.5, 4.6, -15] },
  c, w: () => W, hill: 7, seed: 93, trees: 230, ever: 1, woods: 1.1, lamp: 6, rocks: 210,
  clear: (x, s, sd) => (sd > 0 ? town(s) * smooth(44, 38, x - c(s) - W) : 0),
  raise: (dx, s, d) => (dx > 0 ? smooth(6.5, 13, d) * 3.6 * town(s) : 0) + smooth(178, 200, s) * smooth(1, 13, d) * 21,
  leaf: ['#8a8262', '#7f7a5e', '#948a68'], spruce: '#2c4c44',
  ground: ['#8f8574', '#8a8560', '#7f7350', '#6a6058'], grass: ['#9a9168', '#857e5a', '#aaa078', '#787052'],
  water: ['#0c3c3e', '#2c6a66', '#c9c4bc', '#6f7a66'], sky: ['#4a5a78', '#8f97ac', '#e6d3bc'], sun: [-0.12, 0.12, '#f4dcb4'], disc: 0.03,
  cloud: ['#c4bcc4', '#69708a'], cover: 0.5, range: '#56607a', shafts: 0.08, lift: '#4a5068', light: ['#f0d8bc', 1.9, [-9, 10, 8]], fill: ['#a9b4cc', '#6a6050', 1.5], fog: '#b9b0b0',
  build,
};

function build(p) {
  const { scene, B, X, Y, inst, rand, smoke } = p, at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };

  /* the grey stone house with its wings and galleries, on the higher ground */
  { const b = new Bag(), D = 7.4, L = 9.6, f = -D / 2, wall = '#a3a39c', trim = '#ece6d8', roof = '#5f5a5a'; b.box(D, 6.4, L, wall, 0, 0, 0).box(D + 0.2, 0.25, L + 0.2, trim, 0, 6.35, 0).at(gable(D + 0.8, 2.5, L + 0.6), roof, 0, 6.6, 0).at(gable(D - 0.2, 2.2, L + 0.66), wall, 0, 6.6, 0);
    for (const q of [-1, 1]) { b.box(1.1, 2, 0.9, dark(wall, 0.9), 0, 7.9, q * (L / 2 - 0.6)).box(5.4, 3.4, 5, wall, 0.7, 0, q * (L / 2 + 2.5)).at(gable(6.2, 1.7, 5.3), roof, 0.7, 3.4, q * (L / 2 + 2.6)).at(gable(5.2, 1.45, 5.36), wall, 0.7, 3.4, q * (L / 2 + 2.6)); for (const z of [1.5, 3.5]) front(b, -2, 1, q * (L / 2 + z), 0.9, 1.6, trim); for (const y of [1, 4]) side(b, 1.6, y, q * L / 2, q, 0.9, 1.6, trim); side(b, 0.7, 1, q * (L / 2 + 5), q, 0.9, 1.6, trim); }
    for (let i = 0; i < 5; i++) { const z = (i - 2) * 1.8; front(b, f, 3.95, z, 0.95, 1.7, trim); if (i !== 2) front(b, f, 0.85, z, 0.95, 1.7, trim); } b.box(0.14, 2.4, 1.2, '#4a3a38', f - 0.04, 0.3, 0);
    b.box(2.2, 0.25, L + 0.4, '#b5ab98', f - 1.1, 0.05, 0).box(2.2, 0.2, L + 0.4, trim, f - 1.1, 3.25, 0).box(2.5, 0.16, L + 0.7, roof, f - 1.15, 6.25, 0); for (let i = 0; i < 6; i++) b.box(0.17, 6.2, 0.17, trim, f - 2, 0.1, (i - 2.5) * 1.9); for (const y of [0.95, 4.2]) b.box(0.08, 0.1, L, trim, f - 2, y, 0); for (let i = 0; i < 24; i++) b.box(0.05, 0.8, 0.07, trim, f - 2, 3.4, (i - 11.5) * 0.4);
    const m = stand(p, b, 142, 16); smoke(m.position.x, m.position.y + 10.4, m.position.z - 4.2, 5, '#cfc8c4'); }

  /* small wooden houses, some on the landing and some above it */
  const home = { scene, X, Y, smoke }, h = (s, off, o) => logHouse(home, s, off, { wall: '#83705c', roof: '#6f665c', chimney: '#8d8880', len: 6, deep: 4.8, high: 2.2, peak: 2.6, ...o });
  h(88, 14); h(102, 17, { wall: '#76675a', smokes: false, shift: 1.2 }); h(121, 18.5, { wall: '#8b7862', turn: 0.08 }); h(163, 15, { wall: '#76675a' }); h(126, 30, { smokes: false }); h(158, 29, { wall: '#7d6c58' });

  /* the wharf and two storehouses of upright boards */
  const store = (s, off, len, floors, wall) => { const b = new Bag(), D = 5.4, H = 2.5 * floors, f = -D / 2; b.box(D + 0.1, 0.4, len + 0.1, '#7d7a74', 0, 0, 0).box(D, H, len, wall, 0, 0.4, 0).at(gable(D + 0.8, 2.6, len + 0.6), '#5f5852', 0, H + 0.35, 0).at(gable(D - 0.1, 2.3, len + 0.66), dark(wall, 0.94), 0, H + 0.35, 0); for (let i = 0; i <= len / 0.55; i++) b.box(D + 0.05, H, 0.05, dark(wall, 0.78), 0, 0.4, -len / 2 + i * 0.55); b.box(0.14, 2.1, 1.7, '#54463c', f - 0.03, 0.4, 0); for (let k = 1; k < floors; k++) b.box(0.14, 1.5, 1.3, '#54463c', f - 0.03, 0.8 + k * 2.5, 0); for (const z of [-len * 0.32, len * 0.32]) front(b, f - 0.02, 1.4, z, 0.7, 0.8, '#a89a84', '#39404a'); for (const q of [-1, 1]) side(b, 0, H - 1, q * len / 2, q, 0.8, 0.9, '#a89a84', '#39404a'); stand(p, b, s, off); };
  store(117, 5.4, 9, 2, '#8d7c68'); store(130, 5.2, 7, 1, '#7c6d5e');
  { const x0 = X(124, 0.01); for (let i = 0; i < 26; i++) B.box(5.6, 0.14, 0.62, i % 2 ? '#8f7a62' : '#7d6a56', x0 - 0.9, 0.72, -112.5 - i * 0.68); for (let i = 0; i < 6; i++) for (const q of [-3.4, -0.9, 1.4]) B.rod([x0 + q, -1.6, -113 - i * 3.3], [x0 + q, q < -3 ? 1.35 : 0.8, -113 - i * 3.3], 0.16, '#5a4a3e', 0.15, 6); }
  for (const [s, off, k] of [[111.4, 3.4, 0], [111.9, 4.3, 1], [110.8, 4.4, 0], [124.6, 3, 1], [125.4, 3.6, 0], [124.9, 4.4, 1]]) { const [x, y, z] = at(s, off); if (k) B.box(0.9, 0.8, 0.9, '#96805f', x, y, z, { ry: s }); else B.at(new THREE.CylinderGeometry(0.36, 0.36, 0.95, 9), '#7f684e', x, y + 0.48, z).at(new THREE.CylinderGeometry(0.4, 0.4, 0.12, 9), '#5b4c40', x, y + 0.5, z); }

  /* clearings: rail fences and stumps */
  railFence(p, [[92, 10.5], [98, 10.5], [98, 24], [108, 24]], '#7d6d5c'); railFence(p, [[150, 12.5], [172, 12.5]], '#7d6d5c');
  const stumps = []; for (let i = 0; i < 70; i++) stumps.push([70 + rand() * 106, 22 + rand() * 18, rand()]); for (const e of [[95, 15, 0.5], [109, 12, 0.7], [113, 15, 0.3], [131, 13, 0.6], [153, 17, 0.4]]) stumps.push(e);
  inst(new THREE.CylinderGeometry(0.28, 0.38, 0.6, 7), MAT.wood, stumps, (o, [s, off, q], k) => { const [x, y, z] = at(s, off); o.position.set(x, y + 0.2, z); o.scale.setScalar(0.8 + q * 0.6); k.set('#7c6a58'); }, { reach: 110 });
  bareTrees(p, 330, (s, off) => off < 0 || town(s) < 0.3 || off > 36 || (off > 23 && rand() < 0.18), { o0: 2, o1: 56 });
  p.drift(few(40), { colours: ['#d8d0c8', '#b8b0b0'], size: 0.07, vel: [0.7, -0.05, 0.2], box: [46, 14, 46], sway: 1 });
}
