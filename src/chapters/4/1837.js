/**
 * 1837, Saint-Denis on the Richelieu, a still November morning with the first snow. A hard stop. What the picture rests on:
 * - rain turning to snow on 22 and 23 November, ice on the river early in December, stone houses, the church and the houses along the river: "Battle of Saint-Denis (1837)" (Wikipedia, read for weather and buildings only);
 * - the stone church finished in 1796: a cross plan, a dome at the crossing, two rows of windows, towers in front: Conseil du patrimoine religieux du Québec, "L'église de Saint-Denis-sur-Richelieu". Its front was rebuilt in 1922, so the shape of the towers here is a simple one;
 * - stone houses of 1805 and 1828 that still stood later: "Vieux manoirs, vieilles maisons", plate 36 (Wikisource); craft shops, hats and pottery: The Canadian Encyclopedia, "Saint-Denis".
 * Going upstream here is going south, so the village is on the left bank. It is shown before or between the fighting: no soldiers, no damage, no arms. More than 50 buildings were burned in December.
 */
import { MAT, THREE } from '../../journey/view.js';
import { bend, few, smooth } from '../../journey/kit.js';
import { logHouse, railFence, shoreCanoe } from '../../journey/settle.js';
import { bareTrees, daylight, steepHouse, stoneChurch } from './parts.js';

const W = 12, c = bend(-4, 2, 0.4), village = (s) => smooth(74, 62, Math.abs(s - 124));
export default {
  len: 220, stop: 106, side: -1, view: { from: [5.5, 6.6, 12.5], look: [-12.5, 6.9, -14] }, tall: { from: [4.6, 6.8, 12.5], look: [-14.4, 8.4, -12] },
  c, w: () => W, hill: 4, seed: 37, trees: 150, ever: 1, woods: 1.2, lamp: 0, snow: true, rocks: 90,
  clear: (x, s, sd) => (sd < 0 ? village(s) : 0.8),
  raise: (dx, s, d) => smooth(3, 8, d) * 1.7,
  leaf: ['#8a7c74', '#a09088', '#776a66'], spruce: '#3f5f5c',
  ground: ['#a49c94', '#e9edf2', '#c3bba8', '#a8a49c'], grass: ['#a89a78', '#94876c', '#b9ac8c'],
  water: ['#22343f', '#4a606c', '#dcd8d6', '#79807e'], sky: ['#8496b0', '#b4c0ce', '#eee0d2'], sun: [-0.3, 0.13, '#fff0dc'], disc: 0.03,
  cloud: ['#dfe2e8', '#98a4b6'], cover: 0.42, range: '#7d8a9c', shafts: 0.06, lift: '#5a6478', light: ['#ffeedd', 1.7, [9, 11, 8]], fill: ['#d0dae8', '#9a948c', 1.75], fog: '#d3d5da',
  build,
};

function build(p) {
  const { scene, B, X, Y, inst, rand, smoke, folk, drift } = p, at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; }; daylight(scene);
  stoneChurch(p, 137, -24.5, { snow: true });
  const home = (s, off, o) => steepHouse(p, s, -off, { snow: true, ...o });
  home(88, 14, { wall: '#abaeb0', door: '#4a5a4e' }); home(100.5, 15, { boards: true, wall: '#cfc6b4', door: '#6b3a30', len: 7.4, dormers: 0, chimneys: 1 }); home(113, 14.5, { floors: 2, high: 2.7, len: 9.4, wall: '#9ea3a8', door: '#3f4f5e' });
  home(156, 14, { boards: true, wall: '#b9a98e', len: 7.6, chimneys: 1 }); home(168, 15); home(181, 14, { boards: true, wall: '#cfc6b4', len: 7, dormers: 0 });
  for (const [s, off, wall] of [[95, 29, '#7f7264'], [108, 31, '#8a7a68'], [160, 30, '#7f7264'], [174, 30, '#8a7a68']]) logHouse({ scene, X, Y, smoke }, s, -off, { wall, snow: true, len: 6.4, deep: 5, turn: Math.PI, smokes: s < 120 });

  /* the road along the bank, a low wall by the church, fences between the lots */
  for (let s = 68; s < 186; s += 2) { const a = X(s, -7.4), b = X(s + 2, -7.4), y = Y(a, s) + 0.06, y2 = Y(b, s + 2) + 0.06; for (const q of [0.5, 2.1]) B.quad([a - q, y, -s], [a - q + 0.5, y, -s], [b - q + 0.5, y2, -s - 2], [b - q, y2, -s - 2], '#a39a8e'); }
  for (let s = 121; s < 152; s += 1.6) if (Math.abs(s - 137) > 2.4) { const [x, y, z] = at(s, -11); B.box(0.6, 0.9, 1.7, '#989389', x, y - 0.1, z).box(0.7, 0.14, 1.7, '#f3f6fa', x, y + 0.8, z); }
  railFence(p, [[82, -10], [82, -30]], '#7d7064'); railFence(p, [[94.4, -10.5], [94.4, -26]], '#7d7064'); railFence(p, [[106.6, -10.5], [106.6, -26]], '#7d7064'); railFence(p, [[162, -10.5], [162, -26]], '#7d7064');

  /* thin ice along the bank, two canoes turned over, firewood under snow */
  const ice = []; for (let s = -10; s < 230; s += 1.5) for (const q of [-1, 1]) if (rand() < 0.85) ice.push([s + rand(), q, rand(), rand()]);
  inst(new THREE.CylinderGeometry(1, 1.05, 0.08, 7), MAT.rock, ice, (o, [s, q, a, k], col, i) => { o.position.set(c(s) + q * (W - 0.1 - a * 1.3), 0.05, -s); o.scale.set(0.8 + k, 1, 0.9 + a); o.rotation.set(0, i, 0); col.set(i % 3 ? '#dfe8ee' : '#c4d2da'); }, { shadow: false, reach: 90 });
  for (const [s, a] of [[108.6, 0.1], [118.4, -0.12]]) { const m = shoreCanoe('#8f7a62'), [x, y, z] = at(s, -4.2); m.position.set(x, y + 0.55, z); m.rotation.set(0, a, Math.PI); scene.add(m); }
  for (const [s, off] of [[105, 12], [150.4, 12], [94, 13]]) { const [x, y, z] = at(s, -off); for (let j = 0; j < 4; j++) for (let i = 0; i < 6 - j; i++) B.at(new THREE.CylinderGeometry(0.13, 0.13, 1.3, 6), (i + j) % 2 ? '#8f7058' : '#76594a', x, y + 0.14 + j * 0.23, z + (i + j / 2) * 0.27 - 0.7, { rz: Math.PI / 2 }); B.box(1.3, 0.12, 0.9, '#f3f6fa', x, y + 0.95, z); }

  /* three neighbours in grey wool and shawls by the church wall */
  const wool = (top, low, more) => ({ skin: '#e0ac84', hair: '#4a3428', top, low, trim: '#cfc6b8', ...more });
  [[129.4, 9.2, wool('#3f5273', '#3a3640', { hat: '#8f3a30' })], [130.6, 9.7, wool('#6a4a5c', '#6a4a5c', { long: true, hair: '#e6dcc8' })], [133.4, 9.6, wool('#8a6a48', '#4a4038', { hat: '#35507a' })]].forEach(([s, off, o]) => folk(s, -off, o, 1.85));
  bareTrees(p, 260, (s, off) => (off > 0 ? rand() < 0.8 : village(s) < 0.3 || off < -36 || (off < -12.5 && off > -22 && rand() < 0.05 && Math.abs(s - 137) > 14)), { o0: 3, o1: 58, hues: ['#6d625e', '#7f736e', '#5c5250', '#8a7e78'] });
  drift(few(240, 0.5), { colours: ['#ffffff', '#eef3fa'], size: 0.1, vel: [0.3, -0.7, 0.15], box: [54, 22, 50], sway: 1.1 });
}
