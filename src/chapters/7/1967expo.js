/**
 * Summer 1967, Expo 67 on the St. Lawrence at Montreal. What the picture rests on:
 * - the United States pavilion, a dome of steel triangles under a clear acrylic skin, 76 m across, on Saint Helen's Island; a small train on a raised track ran through it: Wikipedia, "Montreal Biosphere", "Minirail" and "Expo 67 pavilions" (search text);
 * - Habitat 67, homes of stacked concrete boxes: Wikipedia, "Habitat 67" and "Expo 67 pavilions" (search text).
 * Simplified: the dome is smaller than the real one, and the two stand closer together. The white tents and the colours of the train are only a guess at the style of the fair.
 * The Indians of Canada Pavilion, named on the card, is not drawn: no source read describes it closely enough. No flags, names or company marks.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, hull, noise, smooth } from '../../journey/kit.js';
import { clearAir, crowd, noReeds, spot, streetTrees, strip } from './parts.js';

const c = bend(4, 2, 0.7), W = 19, near = (s) => smooth(104, 90, Math.abs(s - 144));
export default {
  len: 226, stop: 106, side: 1, view: { from: [-6.5, 6.6, 13], look: [13.5, 7, -16] }, tall: { from: [-4.6, 6.8, 13], look: [14.4, 7.4, -15] }, open: true, hills: 0.2,
  c, w: () => W, hill: 2, rocks: 60, seed: 167, trees: 260, ever: 0.06, lamp: 0,
  clear: (x, s, side) => (side > 0 ? near(s) : 0.3), raise: (dx, s, d) => (dx > 0 ? smooth(1, 6, d) * 0.7 * near(s) : 0),
  leaf: ['#4fa63a', '#6fbf48', '#3f9440', '#8acb52', '#57a84a'], spruce: '#2a6a4e',
  ground: ['#cdbf9c', '#74b84c', '#96c25a', '#7f9a50'], grass: ['#7fc04c', '#98cc5a', '#66ac42'],
  water: ['#11507a', '#3f9ac0', '#f0faff', '#8a9a80'], sky: ['#1460c8', '#4aa4ec', '#d8f0fa'], sun: [-0.3, 0.5, '#fffbe8'], disc: 0.03,
  cloud: ['#ffffff', '#c0d4ea'], cover: 0.72, range: '#86a8c4', shafts: 0.06, lift: '#4a74a8', light: ['#fff6e0', 3.2, [-9, 13, 7]], fill: ['#d8ecfc', '#a8a884', 1.7], fog: '#d4eaf4',
  build,
};

function build(p) {
  clearAir(p, [64, 170], [70, 205]);
  const { r, scene, B, X, Y, rand, drift } = p, at = spot(p), flat = Y(X(130, 14), 130);
  noReeds(r);
  /* the promenade by the water, with a rail and coloured pennants on white poles */
  strip(p, 2.6, 9, '#d8cbb4', { s0: 60, s1: 222 }); strip(p, 2.4, 0.4, '#f4efe4', { s0: 60, s1: 222, up: 0.1 });
  const gay = ['#e8423a', '#ffc23d', '#2f8fd0', '#f07fa8', '#3fae7a', '#f4892e'];
  for (let s = 72, i = 0; s < 214; s += 7, i++) { const [x, y, z] = at(s, 10.8); B.rod([x, y, z], [x, y + 6.4, z], 0.07, '#f8f6f0', 0.05, 5); for (const [h, l] of [[6.2, 2], [5.2, 1.6]]) { const k = gay[(i + (h > 6 ? 0 : 2)) % 6]; B.quad([x, y + h, z], [x + l, y + h - 0.35, z + 0.25], [x + l, y + h - 0.45, z + 0.25], [x, y + h - 0.85, z], k).quad([x, y + h - 0.85, z], [x + l, y + h - 0.45, z + 0.25], [x + l, y + h - 0.35, z + 0.25], [x, y + h, z], k); } }

  /* the dome: steel triangles, a clear skin, floors inside */
  const S = 158, R = LITE ? 13 : 13.4, [dx, , dz] = at(S, 21), cy = flat + R * 0.42;
  { const g = new THREE.IcosahedronGeometry(R, LITE ? 2 : 3), a = g.attributes.position, seen = new Set(), key = (v) => v.map((q) => q.toFixed(2)).join(), skinBag = new Bag(), low = -R * 0.44;
    for (let i = 0; i < a.count; i += 3) { const P = [0, 1, 2].map((j) => [a.getX(i + j), a.getY(i + j), a.getZ(i + j)]); if (Math.min(...P.map((v) => v[1])) < low) continue;
      for (const [u, v] of [[0, 1], [1, 2], [2, 0]]) { const k = [key(P[u]), key(P[v])].sort().join('|'); if (seen.has(k)) continue; seen.add(k); const w = (q) => [dx + q[0], cy + q[1], dz + q[2]]; B.rod(w(P[u]), w(P[v]), 0.11, '#f0f4f6', 0.11, 4); }
      const k = 0.985, w = (q) => [q[0] * k, q[1] * k, q[2] * k]; skinBag.quad(w(P[0]), w(P[1]), w(P[2]), w(P[2]), ['#d4eef8', '#bfe2f2', '#e8f8fc', '#a8d4ec'][Math.floor(noise(i * 1.3, 4) * 4)]); }
    const sk = skinBag.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false })); sk.castShadow = sk.receiveShadow = false; sk.position.set(dx, cy, dz); scene.add(sk);
    for (const [h, w, k] of [[2.4, 12, '#e8e4dc'], [7.4, 9, '#e8423a'], [11.4, 6, '#f4f0e6']]) { B.box(w, 0.4, w, k, dx + 1, flat + h, dz - 1); for (const q of [-1, 1]) for (const e of [-1, 1]) B.rod([dx + 1 + q * w * 0.35, flat, dz - 1 + e * w * 0.35], [dx + 1 + q * w * 0.35, flat + h, dz - 1 + e * w * 0.35], 0.16, '#c8d0d6', 0.16, 5); }
    B.rod([dx - 3, flat + 2.6, dz + 4], [dx + 3, flat + 7.6, dz], 0.3, '#ffc23d', 0.3, 4); }

  /* the raised track and its small open train, which goes through the dome */
  const off = (s) => 12.5 + 8.5 * smooth(120, 146, s) - 6 * smooth(172, 200, s), H = flat + 4.6, P = (s) => new THREE.Vector3(X(s, off(s)), H, -s);
  for (let s = 58; s < 224; s += 2) { const a = P(s), b = P(s + 2); B.rod([a.x, a.y, a.z], [b.x, b.y, b.z], 0.24, '#eef0f2', 0.24, 4); if (s % 8 === 2) B.rod([a.x, flat - 0.3, a.z], [a.x, H, a.z], 0.2, '#d4dade', 0.16, 6).box(1.2, 0.2, 0.4, '#d4dade', a.x, H - 0.4, a.z); }
  const wagon = (k) => { const b = new Bag(); b.box(1.5, 0.7, 2.5, k, 0, 0.3, 0).box(1.56, 0.12, 2.54, '#f8f6f0', 0, 0.86, 0).box(1.6, 0.12, 2.6, '#2f8fd0', 0, 2.05, 0); for (const q of [-0.7, 0.7]) for (const e of [-1.15, 1.15]) b.box(0.07, 1.1, 0.07, '#f8f6f0', q, 0.95, e); for (const e of [-0.6, 0.5]) b.ball(0.2, ['#8a5a3c', '#e6b894'][e > 0 ? 1 : 0], -0.2, 1.45, e).box(0.5, 0.5, 0.34, gay[(k.charCodeAt(2) + (e > 0 ? 1 : 3)) % 6], -0.2, 0.86, e); return b.mesh(MAT.moving); };
  const trains = [0, 78].map((from) => ({ from, cars: Array.from({ length: 5 }, (_, i) => { const m = wagon(i % 2 ? '#ffc23d' : '#ffd35e'); scene.add(m); return m; }) }));
  r.updates.push((t) => { for (const { from, cars } of trains) cars.forEach((m, i) => { const s = 62 + ((t * 3.2 + from + 24 - i * 2.75 + 156) % 156), a = P(s), b = P(s + 0.6); m.position.copy(a); m.rotation.y = Math.atan2(a.x - b.x, a.z - b.z); }); });

  /* white tents on masts */
  { const [tx, , tz] = at(187, 14), M = [[-5, -3, 6], [1, 2, 8.5], [6, -2, 6.5]], n = LITE ? 12 : 18, h = (x, z) => { let y = 1.4 + 0.25 * Math.sin(x) * Math.cos(z); for (const [mx, mz, k] of M) y = Math.max(y, 1.4 + k * Math.exp(-Math.hypot(x - mx, z - mz) / 2.5)); return flat + y; };
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const q = (u, v) => { const x = (u / n - 0.5) * 20, z = (v / n - 0.5) * 13; return [tx + x, h(x, z), tz + z]; }; const k = (i + j) % 2 ? '#fbfaf4' : '#ece8de'; B.quad(q(i, j), q(i, j + 1), q(i + 1, j + 1), q(i + 1, j), k); } for (const [mx, mz, k] of M) B.rod([tx + mx, flat, tz + mz], [tx + mx, flat + k + 2.6, tz + mz], 0.13, '#8f98a2', 0.09, 5); }

  /* homes of stacked boxes, further up the river */
  { const [hx, , hz] = at(214, 7), w = ['#d8cdb8', '#c8bca6', '#e4dac6']; let n = 0; for (let f = 0; f < 6; f++) for (let i = 0; i < 9 - f; i++) { if (noise(i * 2.3 + 7, f * 3.1) < 0.24 && f > 1) continue; const x = hx + i * 3.3 + f * 1.8 + (f % 2) * 1.2, z = hz - f * 1.1 + ((i * 7 + f * 3) % 3) * 1.5, y = flat - 0.2 + f * 2.35; B.box(4.4, 2.3, 4.6, w[n++ % 3], x, y, z).box(2.6, 1.1, 0.12, '#3f5468', x, y + 0.7, z + 2.3).box(0.12, 1.1, 2.4, '#3f5468', x - 2.2, y + 0.7, z).box(1.6, 0.7, 0.14, dark(w[0], 0.86), x + 1, y + 2.3, z + 2.2); } }

  streetTrees(p, [[96, 14, 5, '#5fae44'], [106, 16, 5.4, '#4f9e3e'], [119, 18, 5, '#6fbb4c'], [131, 21, 5.6, '#58a644'], [90, 20, 6, '#4f9e3e'], [176, 8, 4.6, '#6fbb4c'], [197, 20, 5, '#58a644']]);
  /* boats on the river */
  for (const [s, lat, k, a] of [[150, -11, '#f4f2ec', 0.4], [176, -6, '#2f6fa8', -0.5], [196, -12, '#e8423a', 0.2]]) { const b = new Bag(); hull(b, { len: 5, w: 0.8, h: 0.55, lift: 0.16, n: 12, colour: k, inside: '#d8c4a0' }); b.rod([0, 0.3, -0.4], [0, 6, -0.4], 0.06, '#d8d4c8', 0.04, 5).quad([0, 0.9, -0.3], [0, 0.9, 2.1], [0, 5.7, -0.35], [0, 5.7, -0.35], '#fffdf6').quad([0, 1, -0.5], [0, 5.2, -0.45], [0, 0.8, -2.2], [0, 0.8, -2.2], '#f0ece0'); const m = b.mesh(MAT.moving); scene.add(m); r.updates.push((t) => { m.position.set(r.c(s) + lat, Math.sin(t * 1.2 + s) * 0.05, -s + Math.sin(t * 0.08 + s) * 4); m.rotation.set(0, a, Math.sin(t * 0.9 + s) * 0.05); }); }

  /* visitors in summer clothes of 1967 */
  const SK = ['#e6b894', '#8a5a3c', '#d8b08a', '#c08a60', '#6b4430', '#e0ac84', '#a8704a'], HR = ['#4a3426', '#1a1418', '#b5703a', '#2a1e1a', '#d8b070'], look = (i) => { const k = gay[(i * 5) % 6], f = i % 2; return { skin: SK[(i * 3) % 7], hair: HR[(i * 2) % 5], top: k, low: f ? k : ['#35405a', '#8a7a5a', '#4a4a52'][i % 3], legs: f ? 'skirt' : 'trousers', style: f ? ['curly', 'bun', 'long'][i % 3] : 'short', ...(i % 5 === 2 ? { hat: '#e8dcb8' } : {}) }; };
  const kid = (i) => ({ ...look(i), legs: 'shorts', low: '#35558a', style: 'short' });
  crowd(p, [[95, 5], [96.2, 5.6], [97, 5, 1], [101, 8], [104.6, 4.4], [105.7, 4.9], [106.6, 4.2, 1], [110, 7], [113, 4.6], [114.1, 5.2], [118, 8.2], [119.2, 8.8], [122, 5], [124.4, 6.4], [125.4, 7, 1], [129, 4.6], [132, 8], [136, 5.4], [137.2, 6], [142, 7.6], [147, 5], [152, 7]].map(([s, o, k], i) => [s, o, k ? kid(i) : look(i), k ? 1.25 : 1.85]));
  drift(few(36), { colours: ['#ffffff', '#fff0c0'], size: 0.07, vel: [0.5, 0.05, 0.1], box: [46, 14, 46], sway: 1.6 });
}
