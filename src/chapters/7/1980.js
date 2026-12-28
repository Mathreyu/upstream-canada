/**
 * The end of October 1980, oil country in the west of Alberta. What the picture rests on:
 * - the Pembina oil field around Drayton Valley, with thousands of wells drilled from 1953 on: Wikipedia, "Pembina oil field"; Heritage Community Foundation, "Pembina" (search text);
 * - oil wells and cattle on the same land there: The Western Producer, "Where cattle and oil come together" (search text).
 * The river and the farm are not a real spot. The pumps are drawn working: the province cut production in the spring of 1981, and the picture does not show how much.
 * Nobody is shown as angry or as poor. No signs, names or flags.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, smooth } from '../../journey/kit.js';
import { animal, railFence } from '../../journey/settle.js';
import { car, clearAir, crowd, park, spot, strip } from './parts.js';

const c = bend(5, 2, 2.9), W = 14, near = (s) => smooth(86, 70, Math.abs(s - 138));
export default {
  len: 220, stop: 104, side: 1, view: { from: [-6.5, 6.2, 13], look: [14, 5.6, -16] }, tall: { from: [-4.6, 6.4, 13], look: [15, 3, -15] }, open: true, hills: 0.35,
  c, w: () => W, hill: 4, rocks: 150, seed: 80, trees: 300, ever: 0.4, lamp: 0,
  clear: (x, s, side) => (side > 0 ? near(s) * smooth(66, 52, x - c(s) - W) : 0), raise: (dx, s, d) => (dx > 0 ? smooth(4, 18, d) * 1.7 * near(s) : 0),
  leaf: ['#c99a3a', '#a87f3c', '#b88f48', '#8f7444', '#d4a848'], spruce: '#24443e',
  ground: ['#9a8464', '#b09a54', '#c4a45c', '#84744a'], grass: ['#c8a858', '#b49850', '#d8bc6c', '#9c8448'],
  water: ['#182c50', '#5a6890', '#ffc490', '#8a745c'], sky: ['#2a3f80', '#c07890', '#ffb060'], sun: [0.2, 0.09, '#ffb45c'], disc: 0.055,
  cloud: ['#ffc088', '#6a5484'], cover: 0.58, range: '#4a4a74', shafts: 0.2, lift: '#54467a', light: ['#ffb878', 3, [8, 6, 6]], fill: ['#b8b4dc', '#8a6c58', 1.6], fog: '#e0a088',
  build,
};

/** A pump over an oil well: the beam rocks, the weights turn. It points along -x. */
function pump({ r, scene }, [x, y, z], turn, size, colour, i) {
  const g = new THREE.Group(), b = new Bag(), k = dark(colour, 0.7), steel = '#4a4e58'; b.box(8.4, 0.35, 2, '#a89c8c', 0.4, 0, 0);
  for (const q of [-0.85, 0.85]) b.rod([-1.3, 0.3, q], [-0.1, 4.4, q * 0.25], 0.15, colour, 0.12, 5).rod([1.1, 0.3, q], [-0.1, 4.4, q * 0.25], 0.15, colour, 0.12, 5); b.box(1.6, 0.12, 1.3, k, -0.1, 2.1, 0).rod([-0.7, 2.1, 0.65], [0.5, 2.1, -0.65], 0.06, k, 0.06, 4);
  b.box(1.2, 1.5, 1, k, 3, 0.35, 0).box(1.1, 0.9, 1, '#5a6470', 4.4, 0.35, 0).rod([-3.95, 0, 0], [-3.95, 1.1, 0], 0.17, steel, 0.17, 6).box(0.7, 0.3, 0.3, '#c0453a', -3.95, 0.7, 0); g.add(b.mesh(MAT.moving));
  const beam = new Bag(); beam.box(6.8, 0.44, 0.36, colour, -0.1, -0.2, 0).box(0.85, 1.9, 0.42, k, -3.65, -1.1, 0).box(0.35, 1.3, 0.46, k, -4.05, -0.8, 0); const a = beam.mesh(MAT.moving); a.position.set(-0.1, 4.55, 0); g.add(a);
  const w = new Bag(); for (const q of [-0.72, 0.72]) w.box(0.34, 2.1, 0.16, steel, 0, -1.5, q).box(1.2, 0.8, 0.2, k, 0, -2, q); const crank = w.mesh(MAT.moving); crank.position.set(3, 2, 0); g.add(crank);
  const line = (n) => { const m = new Bag().rod([0, 0, 0], [0, 1, 0], n ? 0.1 : 0.045, steel, n ? 0.1 : 0.045, 4).mesh(MAT.moving); g.add(m); return m; }, rod = line(0), arm = line(1);
  const A = new THREE.Vector3(), C = new THREE.Vector3(), D = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), join = (m) => { D.subVectors(C, A); const l = D.length(); m.position.copy(A); m.scale.set(1, l, 1); m.quaternion.setFromUnitVectors(up, D.divideScalar(l)); };
  r.updates.push((t) => { const q = t * 0.9 + i * 1.7, n = Math.sin(q) * 0.2; a.rotation.z = n; crank.rotation.z = q + Math.PI / 2; A.set(-3.95, 1, 0); C.set(-3.95, 4.5 - Math.sin(n) * 4 - 0.6, 0); join(rod); A.set(3 + Math.cos(q) * 1.1, 2 + Math.sin(q) * 1.1, 0); C.set(3.1, 4.5 + Math.sin(n) * 3.2, 0); join(arm); });
  g.position.set(x, y, z); g.rotation.y = turn; g.scale.setScalar(size); scene.add(g);
}

function build(p) {
  clearAir(p, [56, 150], [60, 180]);
  const { r, scene, B, G, X, Y, drift, smoke } = p, at = spot(p);
  strip(p, 9, 3.4, '#9c8a70', { s0: 62, s1: 206 });
  [[126, 17, 0.5, 1.12, '#c8553a'], [147, 15.5, 0.62, 1.12, '#3f7f8f'], [108, 25, 0.4, 1, '#d8a83a'], [167, 24, 0.7, 1.1, '#c8553a'], [187, 15, 0.7, 1.1, '#d8a83a'], [140, 38, 0.5, 1.05, '#3f7f8f']].forEach(([s, o, a, k, q], i) => { const [x, y, z] = at(s, o); pump(p, [x, y - 0.1, z], a, k, q, i); });

  /* storage tanks with a stair, inside a low bank of earth */
  for (const [s, o, h] of [[156, 32, 5], [161.5, 33, 5], [167, 34.5, 5]]) { const [x, y, z] = at(s, o); B.at(new THREE.CylinderGeometry(2.3, 2.3, h, LITE ? 14 : 20), '#d8d0c0', x, y + h / 2 - 0.2, z).at(new THREE.ConeGeometry(2.45, 0.7, LITE ? 14 : 20), '#b8b0a4', x, y + h + 0.1, z); for (const q of [0.33, 0.66]) B.at(new THREE.CylinderGeometry(2.34, 2.34, 0.1, LITE ? 14 : 20), '#b8b0a4', x, y + h * q, z); } { const [x, y, z] = at(155, 29.6); for (let i = 0; i < 10; i++) B.box(0.9, 0.1, 0.4, '#5a5f68', x + 0.2, y + i * 0.48, z - i * 0.34); }
  /* a drilling rig far up the river, lights on its mast, and a thin stack that burns off gas */
  { const [x, y, z] = at(208, 22), T = 21, c1 = '#e4ddd0'; for (const q of [-1, 1]) for (const e of [-1, 1]) B.rod([x + q * 1.8, y + 3, z + e * 1.8], [x + q * 0.5, y + T, z + e * 0.5], 0.13, c1, 0.1, 4); for (let i = 0; i < 9; i++) { const h = (k) => y + 3 + (k * (T - 3)) / 9, w = (k) => 1.8 - (1.3 * k) / 9; for (const e of [-1, 1]) B.rod([x - w(i), h(i), z + e * w(i)], [x + w(i + 1), h(i + 1), z + e * w(i + 1)], 0.07, c1, 0.07, 3); B.box(w(i) * 2, 0.09, w(i) * 2, c1, x, h(i), z); G.ball(0.13, '#ffe0a0', x - w(i), h(i), z + w(i)); } B.box(7, 3, 6, '#6a5a50', x, y, z).box(4, 2.4, 3, '#3f7f8f', x + 6, y, z); }
  { const [x, y, z] = at(184, 34); B.rod([x, y, z], [x, y + 11, z], 0.16, '#5a5f68', 0.12, 6); const f = new THREE.Mesh(new THREE.ConeGeometry(0.5, 2, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff9a3c').multiplyScalar(2.2) })); f.position.set(x, y + 12, z); scene.add(f); r.updates.push((t) => { f.scale.set(1, 1 + Math.sin(t * 9) * 0.18, 1); f.rotation.z = Math.sin(t * 3) * 0.12 - 0.2; }); smoke(x, y + 13, z, 5, '#c8a8a0', 1); }

  /* cattle behind a fence, round bales */
  railFence(p, [[88, 14], [102, 14], [102, 7], [88, 7], [88, 14]], '#8a745a'); for (const [s, o, a, q] of [[91, 11, 1.8, { patch: '#e8d9c0' }], [95.4, 9, -0.7, { colour: '#3a2a26', patch: '#f0e6d4' }], [98.6, 11.6, 2.4, { colour: '#6b3a28' }]]) animal(r, scene, 'cow', ...at(s, o), a, q);
  for (const [s, o] of [[114, 33], [118, 35], [121.6, 32], [132, 30], [176, 13], [179.4, 14.6]]) { const [x, y, z] = at(s, o); B.at(new THREE.CylinderGeometry(0.95, 0.95, 1.6, 12), '#c8a048', x, y + 0.9, z, { rz: Math.PI / 2, ry: s }); }

  /* a pickup and a tank lorry on the track, people at the end of their shift */
  park(p, car('pickup', '#3f6fa0', '#e8e4da'), 113.5, 10.6); park(p, car('pickup', '#a8453a'), 137, 10.6);
  { const b = new Bag(); b.at(new THREE.CylinderGeometry(1, 1, 5.4, LITE ? 10 : 14), '#dfe0dc', 0, 1.95, 1.2, { rx: Math.PI / 2 }).box(1.9, 0.3, 7.6, '#3a3f48', 0, 0.55, 0.3).box(1.9, 1.7, 1.6, '#d8a83a', 0, 0.7, -2.7).box(1.7, 0.65, 0.1, '#35506a', 0, 1.6, -3.5); for (const z of [-2.7, 1.8, 3]) for (const q of [-0.9, 0.9]) b.at(new THREE.CylinderGeometry(0.46, 0.46, 0.3, 10), '#22242c', q, 0.46, z, { rz: Math.PI / 2 }); park(p, b.mesh(MAT.moving), 158, 10.7, 1); }
  crowd(p, [[117.6, 9.6, { skin: '#e0ac84', hair: '#4a3426', top: '#3f5f86', low: '#33405c', helmet: '#ffc23d' }], [118.7, 10.2, { skin: '#a8704a', hair: '#1f1820', top: '#c8693a', low: '#3a3f4a', helmet: '#f2efe6' }], [110, 8.6, { skin: '#e6b894', hair: '#8a5a34', top: '#8a3f3a', low: '#35558a', coat: true, style: 'long' }], [120.4, 9.4, { skin: '#c08a60', hair: '#1f1820', top: '#5a6a4a', low: '#33384a', cap: '#c0453a', box: '#6a7a8a' }], [104.6, 9, { skin: '#d8a27a', hair: '#d9d2c8', top: '#7a6248', low: '#4a5a7a', coat: true, hat: '#d8c49a' }], [140.6, 11.4, { skin: '#8a5a3c', hair: '#1a1418', top: '#c8693a', low: '#33405c', helmet: '#ffc23d' }]]);
  drift(few(60), { colours: ['#d4a848', '#c99a3a', '#ffd08a'], size: 0.12, vel: [1.1, -0.5, 0.2], box: [46, 14, 46], sway: 1.8 });
}
