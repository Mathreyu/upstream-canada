/**
 * The first days of July 1958, near Cornwall, Ontario: the St. Lawrence rises over the place where a village stood. It is not one real village. What the picture rests on:
 * - the water rose slowly for four days after 1 July 1958, over roads and the foundations of homes; some people came back every day to see how far it had come: The Canadian Encyclopedia, "The Lost Villages"; Ontario Heritage Trust, "Lost Villages of the St. Lawrence" (search text);
 * - streets, sidewalks and foundations were left behind and still lie under water: Wikipedia, "Aultsville, Ontario", with a photograph of a sidewalk under the river; the trees were cut and the houses taken away or pulled down first: Morrisburg Leader, "The human side of progress", 2018;
 * - the long concrete power dam across the river, 980 m long and 59 m high: Engineering News-Record, "St. Lawrence Seaway remade midcentury shipping routes"; new towns with rows of small houses: the same, and stlawrencepiks.com, "Seaway construction".
 * Simplified: the dam is nearer and smaller than it was. Guessed: the weather, the clothes, the boy with his bicycle, the rowing boat, and the earth dyke that people stand on. No house is being moved: that ended before July. No ships: traffic had stopped. The land taken at Kahnawake is far down the river and is not in this view.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, gable, hash, smooth } from '../../journey/kit.js';
import { mow, smallBoat } from '../6/parts.js';
import { car, pane, standAt } from './parts.js';

const c = bend(4, 1.6, 0.8), W = 20, near = (s) => smooth(100, 84, Math.abs(s - 140)), STREET = 114, DAM = 252;

/** A boy who has stopped with his bicycle, one foot on the ground. He faces -z. */
function cyclist() {
  const g = new THREE.Group(), b = new Bag(), red = '#b8403a', wheel = (z) => { const w = new Bag(); w.at(new THREE.TorusGeometry(0.33, 0.035, 5, 16), '#26262c', 0, 0, 0, { ry: Math.PI / 2 }); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; w.rod([0, 0, 0], [0, Math.sin(a) * 0.32, Math.cos(a) * 0.32], 0.01, '#c8ccd0', 0.01, 3); } const m = w.mesh(MAT.moving); m.position.set(0, 0.35, z); g.add(m); }; wheel(-0.55); wheel(0.55);
  b.rod([0, 0.35, 0.55], [0, 0.4, 0.05], 0.03, red).rod([0, 0.4, 0.05], [0, 0.85, 0.2], 0.03, red).rod([0, 0.8, 0.18], [0, 0.82, -0.4], 0.035, red).rod([0, 0.4, 0.05], [0, 0.78, -0.4], 0.03, red).rod([0, 0.35, 0.55], [0, 0.8, 0.18], 0.025, red).rod([0, 0.35, -0.55], [0, 1, -0.38], 0.03, '#c8ccd0').rod([-0.24, 1.02, -0.3], [0.24, 1.02, -0.3], 0.025, '#c8ccd0').box(0.16, 0.06, 0.28, '#3a2a24', 0, 0.86, 0.24);
  b.ball(0.2, '#f0e6cc', 0, 1.2, 0.1, [0.95, 1.35, 0.8]).ball(0.17, '#3f6a96', 0, 0.96, 0.18, [1.1, 0.7, 1.1]).rod([0, 1.38, 0.03], [0, 1.5, 0], 0.06, '#e0ac84').ball(0.16, '#e6b894', 0, 1.62, -0.02).ball(0.168, '#7a4a2a', 0, 1.67, 0.02, [1, 0.85, 1]); for (const q of [-1, 1]) b.rod([q * 0.17, 1.34, 0.06], [q * 0.22, 1.05, -0.28], 0.05, '#f0e6cc', 0.04);
  g.add(b.mesh(MAT.moving)); for (const q of [-1, 1]) { const m = new Bag().rod([0, 0, 0], [0, -0.32, -0.2], 0.07, '#3f6a96', 0.055).rod([0, -0.32, -0.2], [0, -0.66, -0.08], 0.05, '#e6b894', 0.04).box(0.08, 0.07, 0.2, '#f2efe8', 0, -0.72, -0.12).mesh(MAT.moving); m.position.set(q * 0.11, q < 0 ? 0.86 : 0.98, 0.14); m.rotation.set(q < 0 ? 0.3 : -0.1, 0, q < 0 ? -0.3 : 0); g.add(m); } return g;
}
/** Someone who sits in a rowing boat, with a hat or without, as a solid shape. */
const sitter = (b, z, coat, hair, hat, k = 1) => { b.ball(0.27 * k, coat, 0, 0.62 * k + 0.1, z, [1, 1.3, 0.8]).ball(0.17 * k, '#e0ac84', 0, 1.14 * k + 0.1, z).ball(0.18 * k, hair, 0, 1.19 * k + 0.1, z + 0.03, [1, 0.8, 1]); if (hat) b.rod([0, 1.24, z], [0, 1.28, z], 0.33, hat, 0.33, 10).rod([0, 1.27, z], [0, 1.42, z], 0.19, hat, 0.17, 10); };
/** A rowing boat with a man at the oars and a girl in the stern. Its bow is at -z. userData.row(a, k): a moves the oars, k is how far they swing. */
export function rowboat() {
  const g = new THREE.Group(), b = new Bag(), hull = smallBoat({ len: 4.6, w: 0.82, h: 0.5, colour: '#f2eee2', trim: '#4f7a68', inside: '#b8946a' }); g.add(hull); sitter(b, 0.15, '#7f9aa8', '#8f8a86', '#d8c08a'); sitter(b, 1.35, '#e0907a', '#a8683a', null, 0.82); g.add(b.mesh(MAT.moving));
  const oars = [-1, 1].map((q) => { const o = new Bag().rod([-q * 0.62, 0.16, 0], [q * 1.75, -0.42, 0], 0.035, '#c8a070', 0.035, 5).box(0.5, 0.05, 0.2, '#c8a070', q * 1.8, -0.5, 0, { rz: -q * 0.24 }).rod([-q * 0.6, 0.16, 0], [-q * 0.42, 0.34, 0.36], 0.06, '#7f9aa8', 0.08, 5).mesh(MAT.moving); o.position.set(q * 0.8, 0.62, -0.25); g.add(o); return o; });
  g.userData.row = (a, k) => oars.forEach((o, i) => { const q = i ? 1 : -1; o.rotation.set(0, Math.sin(a) * 0.5 * k * q, (Math.max(0, Math.cos(a)) * 0.22 * k + (1 - k) * 0.12) * q); }); return g;
}

function build(p) {
  const { r, B, inst, rand, scene, drift } = p; [scene.fog.near, scene.fog.far] = LITE ? [58, 236] : [60, 226];
  const wet = '#56807e', x = (s, o) => r.c(s) + W + o, y = (s, o) => Math.max(0, o > 0 ? r.height(x(s, o), s) : 0);
  mow(r, (px, s) => { const o = px - r.c(s) - W; return o > -4 && (Math.abs(s - STREET) < 6 || Math.abs(s - 150) < 5 || (s > 96 && s < 170 && o < 13)); });

  /* two old streets that go down into the river. What is under water is drawn paler and greener, just at the surface */
  const flat = (s, o0, o1, d0, d1, colour, up, broken) => { for (let o = o0; o < o1; o += 1) { const k = smooth(-1, -9, o); if (k > 0.93 || (broken && hash(o, d0 + s) < k * 0.8)) continue; const h = (q) => Math.max(0.05, y(s, q)) + up, col = '#' + new THREE.Color(dark(colour, 0.93 + hash(o * 3, d0) * 0.12)).lerp(new THREE.Color(wet), o < 0 ? 0.3 + k * 0.68 : 0).getHexString(); B.quad([x(s, o), h(o), -s - d0], [x(s, o + 1), h(o + 1), -s - d0], [x(s, o + 1), h(o + 1), -s - d1], [x(s, o), h(o), -s - d1], col); } };
  for (const s of [STREET, 150]) { flat(s, -11, 46, -2.3, 2.3, '#7d7c7a', 0.05); for (const q of [-1, 1]) { const a = q < 0 ? [-4, -2.8] : [2.8, 4]; flat(s, -12, 30, a[0], a[1], '#d2ccbe', 0.13, true); } for (let o = 1; o < 44; o += 3) flat(s, o, o + 1, -0.09, 0.09, '#e8dfb8', 0.08); }

  /* what is left of the houses: square stone foundations with steps that lead nowhere, some already in the water */
  const stone = ['#a29a90', '#b4aca0', '#938c86'];
  [[104.6, -7.4, 6, 5.4], [105.4, 3.4, 6.4, 6], [122.4, -8.4, 5.6, 6], [122.6, 1.6, 6.4, 6.4], [122.8, 11.6, 6, 6], [141.6, -7, 6, 6], [141.4, 3.6, 6.4, 6.4], [158.4, -6.6, 6, 6], [158.6, 3.4, 6.2, 6.2], [104.4, 13.4, 6, 5.6]].forEach(([s, o, w, l], i) => {
    const h = Math.max(0, y(s, o + w / 2)), top = h + (o < 0 ? 0.42 : 0.62), k = (n) => stone[(n + i) % 3], wall = (px, pz, a, b2) => { const long = Math.max(a, b2), n = Math.round(long / 0.8); for (let j = 0; j < n; j++) { const q = (j + 0.5) / n - 0.5, u = hash(j, i * 7 + px); if (u < 0.03) continue; B.box(a > b2 ? long / n - 0.03 : a, top + 0.7 - (u > 0.86 ? 0.12 : 0), a > b2 ? b2 : long / n - 0.04, k(j), px + (a > b2 ? q * long : 0), -0.7, pz + (a > b2 ? 0 : q * long)); } };
    const cx = x(s, o + w / 2), z = -s; wall(cx, z - l / 2, w, 0.4); wall(cx, z + l / 2, w, 0.4); wall(cx - w / 2, z, 0.4, l); wall(cx + w / 2, z, 0.4, l); if (o > 0) B.box(w - 0.4, 0.06, l - 0.4, '#6f6250', cx, h + 0.06, z);
    const face = s < STREET || (s > 130 && s < 150) ? -1 : 1; for (let j = 0; j < 3; j++) B.box(1.5, top - j * 0.2 + 0.3, 0.42, '#cfc8ba', cx + 0.8, -0.3, z + face * (l / 2 + 0.4 + j * 0.42)); });

  /* cut trees: along the streets, on the slope and in the water */
  const stumps = []; for (const s of [STREET, 150]) for (let o = -9; o < 26; o += 4.2) for (const q of [-5.2, 5.2]) stumps.push([s + q + hash(o, s) * 0.6, o + hash(q, o) * 0.9, 0.34 + hash(o, q) * 0.16]); for (let i = 0; i < few(70, 0.7); i++) stumps.push([60 + rand() * 140, -6 + rand() * 22, 0.22 + rand() * 0.2]);
  const left = stumps.filter(([s, o]) => Math.abs(s - STREET) > 4.4 && Math.abs(s - 150) > 4.4), put = (o, [s, off, q], k) => { o.position.set(x(s, off), Math.max(0, y(s, off)) + k, -s); o.scale.set(q, 1, q); };
  inst(new THREE.CylinderGeometry(1, 1.25, 0.8, 9), MAT.wood, left, (o, e, k) => { put(o, e, 0.1); k.set('#6a5140'); }); inst(new THREE.CylinderGeometry(0.93, 0.93, 0.05, 9), MAT.wood, left, (o, e, k) => { put(o, e, 0.52); k.set('#ecd0a0'); }, { shadow: false });
  { const far = []; for (let i = 0; i < few(60, 0.7); i++) { const s = 20 + rand() * 180, o = 0.6 + rand() * 12, X0 = r.c(s) - W - o; far.push([X0, r.height(X0, s), s, 0.25 + rand() * 0.2]); } inst(new THREE.CylinderGeometry(1, 1.25, 0.7, 8), MAT.wood, far, (o, [px, h, s, q], k) => { o.position.set(px, h + 0.15, -s); o.scale.set(q, 1, q); k.set('#7a604a'); }); }

  /* the new earth dyke, with people on it who watch the water */
  const D0 = 162, D1 = 216, H = 3; for (let s = D0; s < D1; s += 2) { const a = (q, o, h) => [x(q, o), h, -q], e = (q) => H * smooth(D0, D0 + 9, q), s2 = s + 2, k = (n) => dark('#a88a62', 0.9 + hash(s, n) * 0.18); B.quad(a(s, 1.4, 0.4), a(s, 7, 1.1 + e(s)), a(s2, 7, 1.1 + e(s2)), a(s2, 1.4, 0.4), k(1)).quad(a(s, 7, 1.1 + e(s)), a(s, 10.4, 1.1 + e(s)), a(s2, 10.4, 1.1 + e(s2)), a(s2, 7, 1.1 + e(s2)), k(2)).quad(a(s, 10.4, 1.1 + e(s)), a(s, 16, 0.9), a(s2, 16, 0.9), a(s2, 10.4, 1.1 + e(s2)), dark('#8fa05c', 0.94 + hash(s, 3) * 0.12)); }

  /* the new town on higher ground: rows of small houses on curved streets, thin young trees */
  const walls = ['#f2ead8', '#c8dcd4', '#f0d8b8', '#d8e0e8', '#e8c8b8', '#e6e2b8'], roofs = ['#6f7a80', '#8a5a4a', '#5f7a6a', '#7a6a70'];
  const house = (s, o, i) => { const X0 = x(s, o), h = y(s, o) - 0.2, w = walls[i % 6], rf = roofs[i % 4], l = 7.4, d = 5.4, z = -s; B.box(d, 2.7, l, w, X0, h, z).box(d + 0.14, 0.4, l + 0.14, '#b4aea2', X0, h - 0.1, z).at(gable(d + 1, 1.9, l + 0.7), rf, X0, h + 2.7, z).at(gable(d, 1.6, l + 0.04), w, X0, h + 2.7, z).box(0.6, 1.4, 0.7, '#a0604a', X0 + 0.8, h + 3.7, z - l * 0.3).box(0.1, 1.95, 0.9, ['#a8483a', '#3f6a7a', '#4f7a56'][i % 3], X0 - d / 2 - 0.02, h + 0.3, z).box(0.9, 0.25, 1.4, '#c8c2b4', X0 - d / 2 - 0.4, h, z);
    for (const q of [-2.3, 2.3]) pane(B, 'x', X0 - d / 2, h + 1.1, z + q, 1.5, 1.1, { trim: '#ffffff', glass: '#5a7f9a' }); pane(B, 'z', X0, h + 1.1, z + l / 2, 1.3, 1.1, { trim: '#ffffff', glass: '#5a7f9a' }); };
  let i = 0; for (const [o, s0, n, gap] of [[27, 78, 12, 11.4], [39, 84, 11, 12], [52, 80, 11, 12.6]]) for (let k = 0; k < n; k++) { const s = s0 + k * gap; if (Math.abs(s - STREET) > 6.4 && Math.abs(s - 150) > 6.4) house(s, o + Math.sin(s * 0.05) * 2, i); i++; }
  for (const o of [21.6, 33.6]) for (let s = 74; s < 214; s += 2) { const o1 = o + Math.sin(s * 0.05) * 2, o2 = o + Math.sin((s + 2) * 0.05) * 2; B.quad([x(s, o1), y(s, o1 + 1.6) + 0.12, -s], [x(s, o1 + 3.2), y(s, o1 + 1.6) + 0.12, -s], [x(s + 2, o2 + 3.2), y(s + 2, o2 + 1.6) + 0.12, -s - 2], [x(s + 2, o2), y(s + 2, o2 + 1.6) + 0.12, -s - 2], '#a39c90'); }
  { const young = []; for (let k = 0; k < 22; k++) young.push([80 + k * 6, 25.4 + (k % 2) * 11.6]); const pts = young.map(([s, o]) => { const q = o + Math.sin(s * 0.05) * 2; return [x(s, q), y(s, q), -s]; }); inst(new THREE.CylinderGeometry(0.05, 0.07, 2, 5), MAT.wood, pts, (o, [a, b, z], k) => { o.position.set(a, b + 0.9, z); k.set('#8a6a50'); }); inst(new THREE.IcosahedronGeometry(0.62, 1), MAT.leaf, pts, (o, [a, b, z], k, n) => { o.position.set(a, b + 2.2, z); o.scale.set(1, 1.3, 1); k.set(n % 2 ? '#8fbf6a' : '#a4c878'); }); }

  /* the dam, far ahead, from bank to bank */
  { const z = -DAM, m = r.c(DAM), a = m - 74, b = m + 78, wide = b - a, pale = '#b4b0a6', n = 26; B.box(wide, 9.4, 7, pale, (a + b) / 2, -1, z).box(wide, 0.7, 8.4, '#ece6da', (a + b) / 2, 8.4, z).box(wide, 0.1, 0.1, '#7a8488', (a + b) / 2, 10, z + 4); for (let k = 0; k <= n; k++) B.box(1.5, 9.8, 1.5, '#cac5ba', a + (k / n) * wide, -1, z + 4); for (let k = 0; k < n; k++) B.box(wide / n - 2.4, 3.4, 0.4, '#8a9896', a + ((k + 0.5) / n) * wide, 2.6, z + 3.7);
    B.box(20, 7, 7.6, '#cdc6b8', m - 40, 8.8, z).box(20.8, 0.6, 8.4, '#ece6da', m - 40, 15.6, z); for (let k = 0; k < 6; k++) B.box(1.8, 3.6, 0.3, '#7f949a', m - 48 + k * 3.2, 10.4, z + 3.9);
    for (const [q, k] of [[-14, '#c89a4a'], [16, '#b8683e']]) { const X0 = m + q; for (const e of [-3, 3]) for (const w of [-2.6, 2.6]) B.rod([X0 + e, 9, z + w], [X0 + e * 0.8, 17, z + w * 0.8], 0.26, k, 0.22, 4); B.box(9, 1, 5, k, X0, 17, z).box(2.6, 1.8, 3, dark(k, 0.8), X0, 18, z).rod([X0 + 3, 18, z], [X0 + 8, 21, z + 3], 0.2, k, 0.12, 4).rod([X0 + 8, 21, z + 3], [X0 + 8, 13, z + 3], 0.06, '#4a4a4a', 0.06, 3); } }

  { const m = cyclist(); m.position.set(x(STREET, 1.9), y(STREET, 1.9) + 0.13, -STREET + 0.9); m.rotation.set(0, Math.PI / 2 + 0.5, 0.1); scene.add(m); }
  /* people and their cars. The old street is where the car stopped, and nobody goes further */
  { const put2 = (m, s, o, turn) => { const X0 = x(s, o); m.position.set(X0, y(s, o) + 0.12, -s); m.rotation.y = turn; scene.add(m); }; put2(car('fin', '#5f9a94', '#f0ead8'), 113.2, 13.2, Math.PI / 2 + 0.06); put2(car('pickup', '#a8584a', '#e8e0d0'), 151, 12.4, Math.PI / 2); for (const [s, o, k, a, b] of [[172, 17.2, 'fin', '#d8c08a', '#f2ead8'], [178.4, 17.4, 'box', '#6a7f9a'], [185, 17, 'fin', '#8a4a44', '#f2ead8']]) put2(car(k, a, b), s, o, 0.1); }
  const sk = ['#e0ac84', '#e6b894', '#d8a27a', '#c89468'], man = (k, top) => ({ skin: sk[k % 4], hair: ['#4a3426', '#8f8a86', '#1f1820'][k % 3], top, low: ['#5a5a52', '#3f4a5a', '#6a5a48'][k % 3], ...(k % 2 ? { hat: '#c8b48c' } : {}) }), wom = (k, top) => ({ skin: sk[(k + 1) % 4], hair: ['#5a3a26', '#a8683a', '#d9d2c8'][k % 3], top, low: top, legs: 'skirt', style: k % 2 ? 'long' : 'bun', shoes: '#f2efe8' });
  for (const [s, o, look, size] of [[111.6, 4.4, man(1, '#f0ece0')], [112.6, 4.9, wom(0, '#d88a7a')], [111.9, 5.4, wom(3, '#f0d27a'), 1.2], [117, 6.8, man(2, '#a8c4cc')], [118.1, 7.2, wom(2, '#8fb0a0')], [109.4, 9, wom(5, '#7f8fb8')], [147.4, 5, man(3, '#e8d8a8')], [148.6, 5.6, wom(1, '#e8b0a0')]]) { const X0 = x(s, o); standAt(p, X0, y(s, o) + 0.1, -s, look, size ?? 1.82); }
  const tops = ['#f0ece0', '#d88a7a', '#a8c4cc', '#f0d27a', '#8fb0a0', '#e8b0a0', '#7f8fb8', '#e8d8a8']; for (let k = 0; k < (LITE ? 9 : 13); k++) { const s = 172 + k * 2.6 + hash(k, 2) * 1.1, o = 7.8 + hash(k, 5) * 1.6; standAt(p, x(s, o), 1.1 + H, -s, k % 2 ? wom(k, tops[k % 8]) : man(k, tops[k % 8]), k % 5 === 3 ? 1.25 : 1.82); }
  drift(few(46), { colours: ['#fff4d8', '#f4ffe8'], size: 0.07, vel: [0.12, 0.05, 0.08], box: [50, 14, 46], sway: 1.6 });
}

export default {
  len: 212, stop: 104, side: 1, view: { from: [-7, 6.6, 13], look: [6.4, 3.4, -16] }, tall: { from: [-5, 7.4, 13], look: [9, 2.6, -18] }, open: true, hills: 0.4,
  c, w: () => W, hill: 3, rocks: 26, seed: 158, trees: 90, ever: 0.25, woods: 0.9, lamp: 0,
  clear: (x, s, side) => (side > 0 ? near(s) : smooth(40, 24, Math.abs(x - c(s)) - W) * near(s)), raise: (dx, s, d) => (dx > 0 ? (smooth(9, 38, d) * 5 + smooth(38, 60, d) * 1.4) * near(s) : 0),
  leaf: ['#7fa866', '#94b870', '#6f9a62', '#a4c07a'], spruce: '#3f6f5c',
  ground: ['#a8906c', '#b8ac78', '#a4b070', '#94805c'], grass: ['#a8b86c', '#94a860', '#c4bc80', '#8a9c5a'],
  water: ['#2c5c62', '#7fb0a8', '#fff0d4', '#9aa08a'], sky: ['#7fb0c4', '#cfe4d8', '#ffe2c0'], sun: [-0.34, 0.17, '#fff0cc'], disc: 0.036,
  cloud: ['#fff4e2', '#c4cfd0'], cover: 0.7, range: '#a4bcb4', shafts: 0.3, lift: '#7a8c8c', light: ['#ffe4bc', 2.5, [-10, 7, 5]], fill: ['#d8ece8', '#a89878', 1.7], fog: '#efe6d2',
  build,
};
