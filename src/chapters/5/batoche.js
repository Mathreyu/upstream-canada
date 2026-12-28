/**
 * Batoche on the South Saskatchewan River, a grey day in May 1885. A hard stop. What the picture rests on:
 * - a Métis village on the east bank where the Carlton Trail met Xavier Letendre's ferry, with several stores and river lots: Parks Canada, "East Village"; The Canadian Encyclopedia, "Batoche". The ferry had a cable;
 * - ridges, ravines, clumps of poplar and open fields; the church and the priests' house of squared logs in posts: Canadian Register of Historic Places, "Batoche National Historic Site";
 * - houses of squared logs, one and a half or two floors, shingled gable roofs, a door in the middle: Canada's History, "The Language of Métis Folk Houses".
 * The church is known in its form of 1896. It is drawn plainer than that, small and white with a low open bell frame.
 * No battle, no soldiers, no rifle pits, no graves, no fire, and nobody is drawn. The village is whole; the cards say what happened.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, gable, hash, noise, smooth } from '../../journey/kit.js';
import { grain, logHouse, railFence, woodCart } from '../../journey/settle.js';
import { building, clearAir } from './parts.js';

const c = bend(6, 2, 2.4), W = 17, FERRY = 157;
export default {
  len: 214, stop: 106, side: 1, view: { from: [-7, 6.6, 13], look: [13.5, 5.4, -15] }, tall: { from: [-5.4, 6.6, 13], look: [14.6, 3.4, -6] }, open: true, hills: 0.3,
  c, w: () => W, hill: 3, rocks: 60, seed: 85, trees: 200, ever: 0, woods: 0.95, lamp: 0,
  clear: (x, s, side) => { const off = Math.abs(x - c(s)) - W; if (side > 0 && Math.abs(s - 128) < 58 && off < 46) return off > 8 && off < 14 && noise(s * 0.16, 2) > 0.72 ? 0 : 1; return noise(x * 0.06, s * 0.06 + 8) > 0.45 ? 0 : 1; },
  raise: (dx, s, d) => (dx > 0 ? smooth(3, 12, d) * 2.2 + smooth(24, 38, d) * 3 : smooth(3, 22, d) * 5),
  leaf: ['#93a45c', '#a7b06a', '#7f9256', '#8a8f62', '#9aa866'], spruce: '#3c5a4c',
  ground: ['#97876c', '#8d8a5a', '#9a9064', '#767050'], grass: ['#a39a68', '#8f9258', '#b0a676', '#7f8652'],
  water: ['#34424c', '#66757c', '#d3d8d8', '#8a7f68'], sky: ['#7d8ea2', '#aab6c0', '#d6d9d4'], sun: [-0.2, 0.3, '#e9e6dc'], disc: 0.001,
  cloud: ['#d5dade', '#8b97a4'], cover: 0.44, range: '#7e8a8e', shafts: 0, lift: '#525e6c', light: ['#e6e6e0', 1.5, [-8, 13, 7]], fill: ['#c9d2da', '#837a5e', 2.1], fog: '#cbd0ce',
  build,
};

function build({ r, scene, rand, B, X, Y, smoke, inst }) {
  clearAir(scene); const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; }, home = { scene, X, Y, smoke };

  /* stores and houses along the trail above the landing */
  const log = { wall: '#a08a68', roof: '#75685a', base: '#8d8880', boards: 0.34, trim: '#b8a684', chimney: '#8d8076', peak: 2.6 };
  building(home, 122, 17, { ...log, floors: 2, len: 10, deep: 7, wall: '#d9d2c0', trim: '#8f7a5c', bays: 5, chimneys: [0.3, -0.3] }); building(home, 109, 18, { ...log, floors: 2, storey: 2.3, len: 8, lean: 2.8, bays: 4 });
  building(home, 135.4, 18.5, { ...log, len: 8, deep: 6.4, wall: '#94805f', bays: 4 }); building(home, 170, 17, { ...log, floors: 2, storey: 2.3, len: 7.6, wall: '#a89271', lean: 2.6 });
  logHouse(home, 95, 19, { wall: '#9a8462', roof: '#7a6d5e', smokes: false }); logHouse(home, 80, 17, { wall: '#a08a68', roof: '#75685a', smokes: false, shift: 1.6 }); logHouse(home, 184, 19, { wall: '#9a8462', roof: '#7a6d5e', smokes: false }); logHouse(home, 116.6, 27, { wall: '#8d7a5c', roof: '#6f6458', len: 5, deep: 4.4, high: 2.1, smokes: false });

  /* the church and the priests' house on the higher ground */
  { const [x, y, z] = at(159, 31), b = new Bag(), white = '#e6e4da', H = 4.6, w = 7, L = 13; b.box(L, H, w, white, 0, 0, 0); for (let h = 0.4; h < H; h += 0.4) b.box(L + 0.05, 0.05, w + 0.05, dark(white, 0.86), 0, h, 0);
    b.at(gable(w + 0.8, 3.9, L + 0.7), '#6f665c', 0, H, 0, { ry: Math.PI / 2 }).at(gable(w - 0.3, 3.5, L + 0.76), white, 0, H, 0, { ry: Math.PI / 2 }); b.box(0.12, 2.7, 1.7, '#7a6a54', -L / 2 - 0.05, 0.1, 0).at(new THREE.CylinderGeometry(0.85, 0.85, 0.12, 12), '#7a6a54', -L / 2 - 0.05, 2.8, 0, { rz: Math.PI / 2 }).at(new THREE.CylinderGeometry(0.5, 0.5, 0.12, 12), '#46525e', -L / 2 - 0.38, 5.4, 0, { rz: Math.PI / 2 });
    for (let i = 0; i < 6; i++) b.box(0.75, 1.9, 0.12, '#46525e', -4.9 + i * 1.95, 1.4, w / 2 + 0.03).at(new THREE.ConeGeometry(0.5, 0.75, 4), '#46525e', -4.9 + i * 1.95, 3.65, w / 2 + 0.03, { s: [1.05, 1, 0.12] });
    const tx = -L / 2 + 1.1, ty = H + 3.5; for (const q of [-0.7, 0.7]) for (const e of [-0.7, 0.7]) b.box(0.18, 2, 0.18, white, tx + q, ty, e); b.box(1.8, 0.16, 1.8, white, tx, ty + 0.1, 0).ball(0.42, '#7d6f4c', tx, ty + 1.2, 0, [1, 1.1, 1]).at(new THREE.ConeGeometry(1.5, 1.7, 4), '#6f665c', tx, ty + 2.85, 0, { ry: Math.PI / 4 }).box(0.1, 1.1, 0.1, '#5a5048', tx, ty + 3.6, 0).box(0.1, 0.1, 0.62, '#5a5048', tx, ty + 4.25, 0);
    const m = b.mesh(MAT.moving); m.position.set(x, y - 0.1, z); scene.add(m); }
  building(home, 177, 32, { ...log, floors: 2, storey: 2.6, len: 9, deep: 7, wall: '#dcd8cc', trim: '#a89a80', bays: 4, chimneys: [0.3] });

  /* the ferry: a flat boat on a cable across the river, tied up at the landing, and the trail that comes down to it */
  { const s = FERRY, z = -s, x0 = r.c(s) - W, x1 = X(s, 1e-6); for (const [x, y] of [[x0 - 2, Y(x0 - 2, s)], [x1 + 2.2, Y(x1 + 2.2, s)]]) B.rod([x, y - 0.3, z], [x, y + 4.4, z], 0.2, '#6f5a44', 0.17, 7).rod([x, y + 3.9, z], [x + (x < r.c(s) ? -3 : 3), y, z], 0.08, '#6f5a44', 0.08, 4);
    const n = 14, a = [x0 - 2, Y(x0 - 2, s) + 4.1], b = [x1 + 2.2, Y(x1 + 2.2, s) + 4.1], pt = (i) => { const t = i / n; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * 1.1, z]; }; for (let i = 0; i < n; i++) B.rod(pt(i), pt(i + 1), 0.05, '#3f3a38', 0.05, 3);
    const f = new Bag(); f.box(8, 0.5, 4, '#8f7654', 0, -0.05, 0); for (let i = 0; i < 13; i++) f.box(0.56, 0.08, 3.9, i % 2 ? '#a88c64' : '#987e5a', -3.7 + i * 0.62, 0.45, 0); for (const q of [-1.95, 1.95]) { f.rod([-3.8, 1.35, q], [3.8, 1.35, q], 0.06, '#7a6248', 0.06, 4); for (let i = 0; i < 5; i++) f.rod([-3.8 + i * 1.9, 0.5, q], [-3.8 + i * 1.9, 1.35, q], 0.06, '#7a6248', 0.06, 4); } f.at(new THREE.BoxGeometry(2.2, 0.1, 3.6), '#8f7654', 4.8, 0.7, 0, { rz: 0.22 });
    const m = f.mesh(MAT.moving); scene.add(m); r.updates.push((t) => m.position.set(x1 - 5, 0.05 + Math.sin(t * 0.8) * 0.04, z + 0.6)); for (const q of [-2.6, 2]) { const k = (x1 - 5 + q - a[0]) / (b[0] - a[0]); B.rod([x1 - 5 + q, 1.3, z], [x1 - 5 + q, a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * 1.1, z], 0.03, '#3f3a38', 0.03, 3); } }
  for (let o = 0.6; o < 13; o += 1) { const s = FERRY, a = X(s, o), b = X(s, o + 1); B.quad([a, Y(a, s) + 0.06, -s + 1.5], [b, Y(b, s) + 0.06, -s + 1.5], [b, Y(b, s) + 0.06, -s - 1.5], [a, Y(a, s) + 0.06, -s - 1.5], '#8f8062'); }
  for (let s = 66; s < 186; s += 2) { const o = 11.6, a = X(s, o), d = X(s + 2, o); B.quad([a, Y(a, s) + 0.07, -s], [a + 2.6, Y(a + 2.6, s) + 0.07, -s], [d + 2.6, Y(d + 2.6, s + 2) + 0.07, -s - 2], [d, Y(d, s + 2) + 0.07, -s - 2], '#8f8062'); }

  railFence({ X, Y, B }, [[99, 13.6], [99, 30], [88, 30]], '#8a7a62'); railFence({ X, Y, B }, [[122, 26], [122, 38], [146, 38]], '#8a7a62'); railFence({ X, Y, B }, [[150, 23], [170, 23], [170, 40]], '#8a7a62');
  for (const [s, off, a, o] of [[113.6, 9.4, 0.5, {}], [129, 9.8, 2.2, { load: true }]]) { const m = woodCart(o), [x, y, z] = at(s, off); m.position.set(x, y + 0.04, z); m.rotation.set(-0.2, a, 0, 'YXZ'); scene.add(m); }
  for (const [s, off] of [[104.4, 15], [140.6, 16], [90, 17]]) { const [x, y, z] = at(s, off); for (let j = 0; j < 4; j++) for (let i = 0; i < 6 - j; i++) B.at(new THREE.CylinderGeometry(0.13, 0.13, 1.3, 6), (i + j) % 2 ? '#94826a' : '#7d6c56', x, y + 0.14 + j * 0.23, z + (i + j / 2) * 0.27 - 0.7, { rz: Math.PI / 2 }); }

  /* last year's grass, and a few poplars that are only starting to leaf */
  const tall = []; for (let i = 0; i < few(1900, 0.4); i++) { const s = 56 + rand() * 134, off = 2 + rand() ** 1.2 * 46; if (hash(Math.round(s), Math.round(off)) > 0.4 && !(off > 11 && off < 24)) tall.push([s, off, rand()]); }
  inst(grain(), MAT.crop, tall, (o, [s, off, q], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y, z); o.scale.set(1.4, 0.4 + q * 0.35, 1.4); k.set(['#b0a27a', '#9a9468', '#beb088', '#87895c'][i % 4]); }, { shadow: false, reach: 90, small: true });
  const stems = []; for (const [s, o, n] of [[102, 9, 5], [128, 28, 6], [111, 33, 7], [160, 26, 6], [87, 10, 5], [146, 30, 5]]) for (let i = 0; i < n; i++) stems.push([s + (rand() - 0.5) * 6, o + (rand() - 0.5) * 3, 0.8 + rand() * 0.5]);
  inst(new THREE.CylinderGeometry(0.05, 0.14, 6, 6), MAT.wood, stems, (o, [s, off, q], k) => { const [x, y, z] = at(s, off); o.position.set(x, y + 2.8 * q, z); o.scale.set(q, q, q); k.set('#d3cfbf'); }, { reach: 110 });
  const buds = []; for (const [s, o, q] of stems) for (let i = 0; i < (LITE ? 9 : 18); i++) { const h = 2.6 + rand() * 3.4, w = 2.3 - Math.abs(h - 3.9) * 0.62; buds.push([s + (rand() - 0.5) * w, o + (rand() - 0.5) * w, h * q, 0.14 + rand() * 0.16]); }
  inst(new THREE.IcosahedronGeometry(1, 0), MAT.leaf, buds, (o, [s, off, h, q], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y + h, z); o.scale.setScalar(q); k.set(['#a9b468', '#98a85e', '#b8bc7a'][i % 3]); }, { reach: 100, shadow: !LITE });
}
