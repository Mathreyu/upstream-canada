/**
 * 1774, Quebec from the river, a bright June morning (the Act passed in June 1774). What the picture rests on:
 * - the Lower Town along the water, packed houses, narrow streets; the Upper Town above on the cliff with the main buildings: "Quebec, the largest town in Canada", societies.learnquebec.ca, from Pehr Kalm (1749);
 * - after the siege of 1759 owners had to rebuild in stone, with shared walls rising above the roofs against fire: Québec Cité, "Place Royale" (read only as a search excerpt);
 * - the cathedral, rebuilt 1766 to 1771, much as before but with a smaller steeple by Jean Baillairgé: The Canadian Encyclopedia, "Cathedral-Basilica of Notre-Dame de Québec"; the small church in the Lower Town, rebuilt in the 1760s: a search excerpt only;
 * - the Récollet church (it burned in 1796) and the Jesuits' church in the Upper Town: "Old Quebec" histories and McCord Museum views of 1761, seen only as catalogue entries. The shape of their steeples is a guess, so they are kept plain;
 * - the first merchants' wharf came at the end of the century: The Canadian Encyclopedia, "Port de Québec" (a search excerpt). So boats lie on an open shore and ships at anchor.
 * No walls, guns or flags are drawn: no source read says how the defences looked from the water that year.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { bend, few, smooth } from '../../journey/kit.js';
import { church, clear, goods, house, rowboat, ship } from './parts.js';

const c = bend(5, 2, 1.6), w = (s) => 14 + 6 * smooth(140, 190, s), CLIFF = 20;
const town = (s) => smooth(96, 78, Math.abs(s - 134));
export default {
  len: 214, stop: 108, side: 1, view: { from: [-10.5, 6, 17], look: [10, 8.4, -15] }, tall: { from: [-8, 5.4, 17], look: [14.5, 9.6, -13] },
  c, w, hill: 14, rocks: 90, seed: 74, trees: 300, ever: 0.3, lamp: 0, hills: 0.85,
  clear: (x, s, side) => (side > 0 ? town(s) * smooth(66, 58, Math.abs(x - c(s)) - w(s)) : 0),
  raise: (dx, s, d) => (dx > 0 ? town(s) * (10 * smooth(CLIFF, CLIFF + 5, d) + 2.5 * smooth(CLIFF + 5, 60, d)) : 0),
  leaf: ['#3f9440', '#62ad42', '#2f7f44', '#7fbc4c', '#4ca048'], spruce: '#1f6348',
  ground: ['#b3a68e', '#8fb256', '#a0a868', '#7b746c'], grass: ['#8cba50', '#a4c45c', '#74a848', '#bcc468'],
  water: ['#0a3f74', '#1f84b8', '#ffffff', '#7f9486'], sky: ['#1a62c8', '#5cb0ec', '#cfeaf4'], sun: [-0.2, 0.36, '#fff8dc'], disc: 0.03,
  cloud: ['#ffffff', '#9fbcd8'], cover: 0.58, range: '#4f86a8', shafts: 0.1, lift: '#3f6088', light: ['#fff4d6', 3.3, [-9, 13, 8]], fill: ['#d4e8fa', '#8c9468', 1.6], fog: '#cfe6ee',
  build,
};

function build({ r, scene, rand, B, X, Y, folk, smoke, inst, drift }) {
  clear(scene, 84, 88);
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; }, kit = { scene, X, Y, smoke };
  const walls = ['#d8cfbc', '#c4baa6', '#e2dac8', '#cbbfa8'], roofs = ['#6f6a68', '#8a5a48', '#7c7268', '#64686f'];

  /* the Lower Town: a front row by the shore and a second row under the cliff */
  [[81, 9.4, 2, 9], [91, 9, 3, 9.4], [101, 9.4, 2, 9], [111.4, 9, 3, 10], [122.4, 9.4, 2, 10], [133, 9, 3, 9.6], [143.6, 9.4, 2, 10], [154, 9, 3, 9], [164, 9.4, 2, 9.6]].forEach(([s, off, floors, len], i) => house(kit, s, off, { len, deep: 7, high: floors * 2.35, floors, cols: 4, peak: 4, skin: 'stone', wall: walls[i % 4], roof: roofs[(i * 3) % 4], fire: true, dormers: i % 2 ? 2 : 3, door: ['#7a3f30', '#3f5a6b', '#5a6b48'][i % 3], smokes: i % 3 === 0, dig: 0.6 }));
  if (!LITE) [[96, 16.4], [106.6, 16.6], [128, 16.4], [138.6, 16.6], [149, 16.4]].forEach(([s, off], i) => house(kit, s, off, { len: 9, deep: 5.6, high: 6.4, floors: 3, cols: 3, peak: 3.6, skin: 'plain', wall: walls[(i + 1) % 4], roof: roofs[(i + 1) % 4], fire: true, smokes: false, dig: 0.8 }));
  church(kit, 117, 17, { len: 10, deep: 6, high: 5, peak: 3.6, tower: 1.2, wide: 1.8, spire: 2.6, wall: '#ddd4c2', roof: '#7c7268', bays: 3, cross: true });

  /* the Upper Town: the cathedral, two plain churches with steeples, big roofs around them */
  church(kit, 154, 32, { len: 21, deep: 11, high: 6.8, peak: 5.2, tower: 5.6, wide: 4.2, spire: 5.6, wall: '#d9d0be', cross: true, bays: 5 });
  church(kit, 126, 34, { len: 15, deep: 8, high: 5.8, peak: 5, tower: 3.6, wide: 2.6, spire: 9.5, wall: '#cbc1ae', roof: '#7f8a94', cross: true });
  church(kit, 184, 34, { len: 14, deep: 8, high: 5.8, peak: 4.6, tower: 4, wide: 2.8, spire: 6.4, wall: '#d2c8b4', roof: '#8a929a', cross: true });
  [[88, 29, 13], [106, 29.5, 13], [139.5, 29, 9.5], [173, 30, 9], [108, 42, 12], [140, 41, 11]].slice(0, LITE ? 4 : 6).forEach(([s, off, len], i) => house(kit, s, off, { len, deep: 7.4, high: 5, floors: 2, cols: 5, peak: 4.2, skin: 'plain', wall: walls[i % 4], roof: roofs[(i + 2) % 4], fire: true, dormers: 3, smokes: i === 1, dig: 1.4 }));

  /* bushes and ledges on the face of the cliff */
  const shrubs = [], ledge = []; for (let i = 0; i < few(210, 0.55); i++) shrubs.push([64 + rand() * 140, CLIFF + 0.4 + rand() * 4.4, rand()]); for (let i = 0; i < few(150, 0.55); i++) ledge.push([64 + rand() * 140, CLIFF + 0.8 + rand() * 3.6, rand()]);
  inst(new THREE.IcosahedronGeometry(1, 1), MAT.leaf, shrubs, (o, [s, off, q], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y + 0.1, z); o.scale.setScalar(0.4 + q * 0.6); k.set(['#4f8f44', '#3f7f40', '#6fa04a'][i % 3]); }, { reach: 120 });
  inst(new THREE.IcosahedronGeometry(1, 0), MAT.rock, ledge, (o, [s, off, q], k, i) => { const [x, y, z] = at(s, off); o.position.set(x + 0.2, y, z); o.scale.set(0.7, 0.4 + q * 0.7, 1 + q * 1.4); k.set(['#857d74', '#746e68', '#958c80'][i % 3]); }, { reach: 120 });

  /* the shore at work: boats, barrels, boxes, sawn wood */
  [[96, 0.9, 1.2], [104.5, 0.7, 1.05], [113, 0.8, 1.35], [120.6, 0.7, 1.1], [130, 0.9, 1.25], [141, 0.8, 1.1]].forEach(([s, off, a], i) => { const m = rowboat(['#4f6f7f', '#8a6a48', '#a8553f'][i % 3]), [x, y, z] = at(s, off); m.position.set(x, y + 0.05, z); m.rotation.set(0, a, 0.08); scene.add(m); });
  [[107, 3.4], [107.9, 3.1], [107.5, 4.2], [117.6, 3.2], [118.5, 3.6], [117.9, 4.2], [126, 3.3], [126.9, 3.6], [98.6, 3.4], [135, 3.3]].forEach(([s, off], i) => goods(B, i % 4 === 3 ? 'box' : 'cask', ...at(s, off), i));
  for (const [s, off] of [[122.6, 3.8], [101.6, 3.8]]) { const [x, y, z] = at(s, off); for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) B.box(0.34, 0.16, 3, (i + j) % 2 ? '#c9a672' : '#b08f5e', x - 0.8 + i * 0.38, y + j * 0.18, z); }

  /* ships at anchor, and one coming in with its sails open */
  [[150, -3, 0.35, {}], [172, 7, 0.9, { len: 19, wide: 2.6, colour: '#3f4a48', masts: [[-0.2, 14], [0.18, 15]] }], [186, -5, 2.8, { set: true, len: 21 }]].slice(0, LITE ? 2 : 3).forEach(([s, dx, a, o], i) => { const m = ship(o); m.position.set(r.c(s) + dx, 0, -s); m.rotation.y = a; scene.add(m); r.updates.push((t) => { m.position.y = Math.sin(t * 0.7 + i) * 0.05; m.rotation.z = Math.sin(t * 0.5 + i * 2) * 0.012; }); });
  const ferry = rowboat('#4f6f7f'); scene.add(ferry); r.updates.push((t) => { const s = 128 + Math.sin(t * 0.07) * 9; ferry.position.set(r.c(s) + 7, 0.06 + Math.sin(t * 1.5) * 0.04, -s); ferry.rotation.y = 0.2 + (Math.cos(t * 0.07) < 0 ? Math.PI : 0); });

  /* people of the town: dock workers, women with baskets, children */
  const cloth = (top, low, more) => ({ skin: '#e0ac84', hair: '#5a3a26', top, low, trim: '#f0e4c8', ...more }), cap = '#f2ead8';
  [[106, 3.6, cloth('#d9ccb0', '#5a4a3c', { hat: '#8a3a30' })], [109, 3.4, cloth('#4f6f8f', '#6b5844', { hat: '#8a3a30' })], [111, 4.2, cloth('#a8553f', '#a8553f', { long: true, hair: cap })], [112, 4.4, cloth('#5f7f6a', '#5f7f6a', { long: true, hair: cap })], [116.2, 3, cloth('#c9bb98', '#5f5240')], [119.6, 4.6, cloth('#35507a', '#d9c39a', { hat: '#2a2428' })], [120.6, 4.4, cloth('#6b4a3a', '#4a3a30', { hat: '#2a2428' })], [124.6, 3, cloth('#d9ccb0', '#6b5844', { hat: '#8a3a30' })], [128.4, 4.4, cloth('#7a5a7c', '#7a5a7c', { long: true, hair: cap })], [132, 3.4, cloth('#8a6a4a', '#5a4a3c')], [100, 3.2, cloth('#c98a4a', '#5a4a3c', { hat: '#c9a45c' })], [97.4, 4.2, cloth('#4f6f8f', '#4f6f8f', { long: true, hair: cap })], [137, 4, cloth('#5f5a6a', '#4a4238', { hat: '#2a2428' })]].forEach(([s, off, look]) => folk(s, off, look, 1.85));
  for (const [s, off, top] of [[113.2, 3.6, '#c98a4a'], [127.4, 3.8, '#7f9a6a'], [103.2, 4.4, '#a8553f']]) folk(s, off, cloth(top, '#5a4a3c', { hair: '#8a5a34' }), 1.25);

  /* gulls over the water */
  const wing = new THREE.BufferGeometry(); wing.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.2, 0, 0, 0.2, 1, 0.12, 0.05], 3)); const white = new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide });
  for (let i = 0; i < (LITE ? 5 : 9); i++) { const g = new THREE.Group(), a = new THREE.Mesh(wing, white), b = new THREE.Mesh(wing, white); b.scale.x = -1; g.add(a, b); scene.add(g); r.updates.push((t) => { const q = t * (0.22 + (i % 3) * 0.05) + i * 1.9, s = 130 + (i % 4) * 9; g.position.set(r.c(s) + 7 + Math.cos(q) * (7 + i), 8 + (i % 4) * 2 + Math.sin(t * 0.6 + i), -s + Math.sin(q) * 9); g.rotation.y = -q; a.rotation.z = Math.sin(t * 6 + i) * 0.45; b.rotation.z = -a.rotation.z; }); }
  drift(few(30), { colours: ['#ffffff'], size: 0.07, vel: [0.6, 0.02, 0.15], box: [46, 14, 46], sway: 2 });
}
