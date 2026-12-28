/**
 * 1763, Bawating, the rapids where Lake Superior runs out (today Sault Ste. Marie), a clear October morning. What the picture rests on:
 * - the rapids, a grassy shore, a Chipewa (Ojibwe) village of about fifty warriors that moved west to hunt in winter; whitefish of 6 to 15 pounds taken by two people in a canoe, one steering and one in the bow with a scoop-net on a ten-foot pole, best in autumn; the fish smoked for winter: Alexander Henry, "Travels and Adventures", part 1, chapter 6 (he was there in 1762 and 1763);
 * - lodges of bent poles under overlapping sheets of birch, ash or elm bark: Carrie Lyford's account, University of Minnesota, "The Ojibwe People's Dictionary" collection. It is from 1942; no source of 1763 on the shape of the lodges here was found;
 * - the gathering place of Anishinaabe people in summer and autumn: Sault Tribe, "The story of our people" (read only as a search excerpt).
 * In 1762 Henry also saw a small stockade with four houses here. It is left out: no source read says what stood of it in October 1763.
 * The village is not a count. The order was written in London on 7 October 1763. The picture shows people at their own work, not hearing it or agreeing to it.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { bend, few, makeCanoe, smooth } from '../../journey/kit.js';
import { shoreCanoe } from '../../journey/settle.js';
import { aboard, lodge } from './parts.js';

const c = bend(5, 2, 2.4), w = (s) => 15 + 9 * smooth(130, 170, s);
export default {
  len: 214, stop: 108, side: 1, view: { from: [-7.5, 6.2, 13], look: [12, 4, -14] }, tall: { from: [-5.5, 6.4, 13], look: [8.5, 3, -12] },
  c, w, hill: 9, rocks: 150, seed: 63, trees: 205, ever: 0.46, woods: 1.1, lamp: 0, hills: 0.7,
  clear: (x, s, side) => (side > 0 ? smooth(50, 40, Math.abs(s - 122)) * smooth(31, 25, x - c(s) - w(s)) : 0),
  leaf: ['#d9622e', '#e8a02e', '#c4422c', '#efc142', '#b8702e', '#d9882e'], spruce: '#1f4f44',
  ground: ['#b8a684', '#8f9a48', '#b08a3e', '#6b5a3a'], grass: ['#b8a84e', '#a3943f', '#d0b45a', '#8f9444'],
  water: ['#0a3f5c', '#1f7f9c', '#f4ead0', '#7f8a74'], sky: ['#2a6fc0', '#7fbce4', '#f6e2bc'], sun: [-0.3, 0.17, '#fff0c0'], disc: 0.036,
  cloud: ['#fff8ea', '#b0bcd4'], cover: 0.72, range: '#6a6f8c', shafts: 0.3, lift: '#4a587c', light: ['#ffe4b0', 3.2, [-10, 8, 7]], fill: ['#c8dcf0', '#94703c', 1.5], fog: '#ecdcc4',
  build,
};

function build({ r, scene, rand, B, X, Y, folk, smoke, fire, inst, drift }) {
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; }, kit = { scene, X, Y, smoke };

  /* the rapids: rocks across the river and white water around them, always moving */
  const stones = [], foam = [[], [], []];
  for (let i = 0; i < few(80, 0.8); i++) { const s = 142 + rand() * 52, lat = (rand() * 2 - 1) * (w(s) - 1); stones.push([r.c(s) + lat, s, 0.45 + rand() ** 2 * 1.3]); }
  inst(new THREE.IcosahedronGeometry(1, 1), MAT.rock, stones, (o, [x, s, q], k, i) => { o.position.set(x, 0.05, -s); o.scale.set(q * 1.3, q * 0.8, q); k.set(['#6f7480', '#857f7a', '#5f6876'][i % 3]); });
  for (const [x, s, q] of stones) for (let j = 0; j < 3; j++) foam[j].push([x + (rand() - 0.5) * q * 3, s - q * 0.5 - rand() * 2, q * (0.4 + rand() * 0.4)]);
  for (let i = 0; i < few(120, 0.8); i++) { const s = 138 + rand() * 58; foam[i % 3].push([r.c(s) + (rand() * 2 - 1) * (w(s) - 0.6), s, 0.5 + rand() * 0.9]); }
  const crest = new THREE.IcosahedronGeometry(1, 0), o = new THREE.Object3D(), white = new THREE.MeshLambertMaterial({ color: '#f4fbff', emissive: '#5f7f90', emissiveIntensity: 0.55 });
  foam.forEach((list, j) => { const m = new THREE.InstancedMesh(crest, white, list.length); list.forEach(([x, s, q], i) => { o.position.set(x, 0, -s); o.rotation.set(0, (i % 7) * 0.12 - 0.36, 0); o.scale.set(q * 1.7, 0.24 + q * 0.2, q * 0.34); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.computeBoundingSphere(); scene.add(m); r.updates.push((t) => { m.position.set(Math.sin(t * 1.3 + j * 2) * 0.12, Math.sin(t * 2.4 + j * 2.1) * 0.16 - 0.02, ((t * 1.7 + j * 0.6) % 1.8) - 0.9); }); });

  /* the village on the grass */
  [[92, 9, 0.2], [98, 14, -0.2], [108, 11, 0.1], [115.5, 15, -0.25], [122, 9.6, 0.2], [129, 14.6, 0], [136, 9.4, -0.1], [143, 14, 0.2], [104, 20, 0.1], [121, 21, -0.1], [134, 21, 0.2], [151, 9.6, 0]].slice(0, 10).forEach(([s, off, turn], i) => lodge(kit, s, off, { turn, seed: i, W: 2 + (i % 3) * 0.25, L: 2.6 + (i % 2) * 0.5, H: 2.5 + (i % 3) * 0.2, smokes: i % 2 === 0 }));

  /* racks where split fish hang over slow smoke */
  for (const [s, off] of [[113.4, 5], [126.4, 4.8], [101.4, 5.6]]) {
    const [x, y, z] = at(s, off); for (const q of [-1.7, 1.7]) for (const u of [-0.7, 0.7]) B.rod([x + u, y - 0.1, z + q], [x + u * 0.86, y + 1.95, z + q], 0.055, '#6b4a30', 0.05, 4); for (const q of [-1.7, 1.7]) B.rod([x - 0.8, y + 1.7, z + q], [x + 0.8, y + 1.7, z + q], 0.05, '#7a5636', 0.05, 4);
    for (const u of [-0.5, 0, 0.5]) { B.rod([x + u, y + 1.76, z - 2], [x + u, y + 1.76, z + 2], 0.045, '#7a5636', 0.045, 4); for (let i = 0; i < (LITE ? 5 : 6); i++) B.ball(0.12, i % 3 ? '#e2d6be' : '#c9b594', x + u, y + 1.42, z - 1.65 + i * 0.62, [0.45, 2.3, 0.95]); }
    fire(s, off, false);
  }

  /* canoes on the shore */
  const bark = ['#d8bc8c', '#c9a874', '#e0c898'];
  [[104.6, 1.2], [107.6, 1.05], [118, 1.25], [121, 1.1], [131.5, 1.2], [97, 1.15]].slice(0, LITE ? 4 : 5).forEach(([s, a], i) => { const m = shoreCanoe(bark[i % 3], 5.2), [x, y, z] = at(s, 0.6 + (i % 2) * 0.3); m.position.set(x, y + 0.08, z); m.rotation.set(0, a, 0.05); scene.add(m); });

  /* fishing at the foot of the rapids: one steers, one stands in the bow with a net on a long pole */
  const wear = (top, more) => ({ skin: '#a8704a', hair: '#1f1820', top, low: '#7a4a29', trim: '#e8d2a0', ...more });
  [[129, 3, 0.2, 0], [138.5, -4, -0.3, 2.2], [139, 10, 0.4, 4], [91, 7.6, 2.7, 1]].forEach(([s, lat, turn, k], i) => {
    const g = new THREE.Group(), boat = makeCanoe(bark[i % 3], false); g.add(boat); aboard(r, g, wear(['#4f6f8f', '#b5814a', '#a8453a', '#c2965c'][i]), 0, 0.12, -1.35, 1.85); aboard(r, g, wear(['#c2965c', '#6b7f5a', '#d8b27a', '#4f6f8f'][i]), 0, -0.45, 1.5, 1.85);
    const net = new THREE.Group(), n = [[0, 0, 0], [-2.1, -1.5, -1.5]], hoop = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.045, 5, 12), new THREE.MeshLambertMaterial({ color: '#5f4028' })), bag = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.9, 8, 1, true), new THREE.MeshLambertMaterial({ color: '#cbbd98', wireframe: true }));
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 3.4, 5), hoop.material); pole.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...n[1]).normalize()); pole.position.set(-1.05, -0.75, -0.75); hoop.position.set(-2.35, -1.7, -1.7); hoop.rotation.x = Math.PI / 2; bag.position.set(-2.35, -2.12, -1.7); bag.rotation.x = Math.PI;
    net.add(pole, hoop, bag); net.position.set(0, 1.35, -1.35); g.add(net); scene.add(g); const near = { net, up: 0, on: 0, turn }; if (i === 3) r.near = near; // the last one is close to the visitor: see moments.js
    r.updates.push((t) => { g.position.set(r.c(s) + lat + Math.sin(t * 0.5 + k) * 0.5, 0.1 + Math.sin(t * 2.1 + k) * 0.07, -s - near.on + Math.sin(t * 0.37 + k) * 0.8); g.rotation.set(Math.sin(t * 1.7 + k) * 0.03, near.turn + Math.sin(t * 0.4 + k) * 0.12, 0); net.rotation.z = i === 3 ? -0.12 - near.up * 0.8 : -0.12 - Math.max(0, Math.sin(t * 0.7 + k)) * 0.42; });
  });

  /* people at ordinary work, in hide and in trade cloth */
  const looks = ['#c2965c', '#4f6f8f', '#a4693a', '#a8453a', '#d8b27a', '#6b7f5a', '#e4dcc8'];
  [[112, 3.6, 1], [115.2, 4, 0], [114.8, 6.6, 1], [124.6, 3.8, 1], [128, 3.6, 0], [126.8, 6.6, 1], [106, 5, 0], [104.8, 6, 1], [119.4, 6.6, 0], [110.8, 7.6, 1], [132.6, 5.4, 0], [100, 4, 1], [118.6, 2.6, 0], [138, 5, 1]].forEach(([s, off, long], i) => folk(s, off, wear(looks[i % 7], { long: long === 1, skin: ['#a8704a', '#b07a52', '#9a6440'][i % 3], trim: ['#e8d2a0', '#8c3f2a', '#3a4a6a'][i % 3] }), 1.85));
  for (const [s, off] of [[111, 4.4], [120.2, 5.6], [105.4, 4.2], [129, 5]]) folk(s, off, wear('#cfa56a', { trim: '#f0d9a8' }), 1.25);
  drift(few(80), { colours: ['#e8a02e', '#d9622e', '#efc142'], size: 0.16, vel: [0.8, -0.6, 0.3], box: [50, 18, 48] });
}
