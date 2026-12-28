/**
 * The Bow River at Calgary on a warm August afternoon, paddling west towards the Rocky Mountains, with downtown on the left bank. What the picture rests on:
 * - the Peace Bridge, a low red tube of crossing steel bands with a glass roof, for people on foot and on bicycles, with no piers in the water, between downtown and Sunnyside: Wikipedia, "Peace Bridge (Calgary)"; Architect Magazine, "Making Peace Bridge" (search text);
 * - people who float down the river on rafts in summer, and the round tower with a red top on the skyline: general knowledge, not checked in a source.
 * The other towers are plain shapes and are not placed as on a map.
 * No sign, poster, slogan or flag: the cards are about money, a petition and a poll, and the picture takes no side.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, smooth } from '../../journey/kit.js';
import { peaks, standAt } from '../7/parts.js';
import { birds, home, look, people, tower } from './parts.js';

const RED = '#d8282c', AT = 148;
export default {
  len: 224, stop: 106, side: -1, view: { from: [6.5, 6.6, 13], look: [-9, 6.4, -16] }, tall: { from: [5, 7.4, 13], look: [-3.4, 3.2, -15] },
  c: bend(4, 1.5, 0.4), w: () => 13, hill: 5, hills: 0.25, seed: 403, trees: 230, ever: 0.12, woods: 1.7, lamp: 0, open: true, rocks: 190,
  clear: (x, s, side) => (side < 0 ? smooth(96, 82, Math.abs(s - 146)) : 0.25), raise: (dx, s, d) => (dx < 0 ? smooth(3, 10, d) * 0.9 * smooth(96, 82, Math.abs(s - 146)) : smooth(16, 44, d) * 5),
  leaf: ['#5fa03c', '#7ab648', '#4a8f3c', '#93c254', '#6aa844'], spruce: '#2f6a52',
  ground: ['#c8bca0', '#8fb452', '#a8b85c', '#8a8a58'], grass: ['#96b850', '#b4c060', '#7fa846', '#c8c070'],
  water: ['#0f5f70', '#48a8ac', '#f4fcf4', '#9aa890'], sky: ['#1c62c0', '#62b0ec', '#f4ecd4'], sun: [0.32, 0.34, '#fff2cc'], disc: 0.034,
  cloud: ['#ffffff', '#b8cce4'], cover: 0.74, range: '#7f9cc0', shafts: 0.08, lift: '#4a6ca0', light: ['#fff0cc', 3.2, [10, 10, 7]], fill: ['#d4e8fa', '#a89c78', 1.6], fog: '#dce8ec',
  build,
};

function build(p) {
  const { r, scene, B, G, X, Y, drift } = p; [scene.fog.near, scene.fog.far] = LITE ? [66, 170] : [76, 215];
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };
  peaks(p, { tall: (a) => 13 + 5 * Math.exp(-((a - 0.12) ** 2) * 10) + 3 * Math.sin(a * 8 + 1), snow: 12, rock: '#5f7a9c', ice: '#f8fafc', shade: '#7a98c4', base: '#dce8ec', haze: 0.3, sun: 1, seed: 11 });
  /* paths by the water */
  const path = (o, wide, k, up) => { for (let s = 62; s < 214; s += 2) { const a = X(s, o), b = X(s + 2, o), h = Y(X(s, o - wide / 2), s) + up, h2 = Y(X(s + 2, o - wide / 2), s + 2) + up; B.quad([a - wide, h, -s], [a, h, -s], [b, h2, -s - 2], [b - wide, h2, -s - 2], k); } }; path(-3.6, 2.6, '#d4ccbc', 0.1); path(-4.8, 0.14, '#f0d060', 0.13); path(-11, 6, '#5f6672', 0.1);

  /* the red bridge: bands of steel that cross around a tube, a floor, a glass roof, people on it */
  { const z = -AT, m = r.c(AT), x0 = m - 17.5, x1 = m + 17.5, cy = 5.1, hw = 2.7, hh = 2.05, N = LITE ? 110 : 190, turns = 5.5, P = (t, dir, ph) => { const a = dir * t * turns * Math.PI * 2 + ph; return [x0 + (x1 - x0) * t, cy + Math.sin(a) * hh, z + Math.cos(a) * hw]; };
    for (const dir of [-1, 1]) for (const ph of [0, Math.PI]) for (let i = 0; i < N; i++) B.rod(P(i / N, dir, ph), P((i + 1) / N, dir, ph), 0.17, i % 9 === 0 ? dark(RED, 0.86) : RED, 0.17, 4);
    for (const q of [-1, 1]) B.box(x1 - x0, 0.3, 0.28, RED, m, cy - hh * 0.62, z + q * hw * 0.8).box(x1 - x0, 0.18, 0.2, RED, m, cy + hh * 0.7, z + q * hw * 0.7); B.box(x1 - x0 + 5, 0.24, 3.8, '#e8e4da', m, cy - hh * 0.66, z); for (const e of [x0, x1]) B.at(new THREE.TorusGeometry(1, 0.1, 5, 20), RED, e, cy, z, { ry: Math.PI / 2, s: [hw, hh, 1] });
    const roof = new Bag(); for (let i = 0; i < 6; i++) { const A = (k) => [Math.sin(0.5 + (k / 6) * 2.14) * hh, Math.cos(0.5 + (k / 6) * 2.14) * hw], [ay, az] = A(i), [by, bz] = A(i + 1); roof.quad([x0, ay, az], [x1, ay, az], [x1, by, bz], [x0, by, bz], i % 2 ? '#cfe6f0' : '#e4f4fa'); } const gl = roof.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })); gl.castShadow = gl.receiveShadow = false; gl.position.set(0, cy, z); scene.add(gl);
    for (const [e, k] of [[x0 - 1.4, -1], [x1 + 1.4, 1]]) { const h = Math.max(0.2, Y(e, AT)); B.box(3, cy - hh * 0.66 - h + 0.6, 4.6, '#c8c2b4', e, h - 0.6, z); for (let i = 0; i < 5; i++) B.box(1.5, 0.3, 3.6, '#d8d2c4', e + k * (2 + i * 1.3), cy - hh * 0.62 - 0.35 - i * 0.45, z); }
    for (const [k, i] of [[-10, 3], [-7.6, 9], [-1.4, 5], [3.8, 12], [9, 8]]) standAt(p, m + k, cy - hh * 0.66 + 0.24, z + (i % 2 ? 0.4 : -0.5), look(i, { style: ['short', 'long', 'curly', 'bun'][i % 4] })); }

  /* downtown */
  const glass = ['#7fa4c8', '#a8b8c4', '#5f86ac', '#c4b49c', '#8f9cb4', '#6f9aa8'];
  [[128, -27, 6, 15], [139, -33, 7, 22], [150, -25, 6, 13], [160, -38, 7, 26], [172, -24, 6, 17], [196, -25, 7, 21], [206, -36, 7, 27], [118, -36, 6, 12], [214, -23, 6, 14], [184, -42, 8, 24], [106, -30, 6, 9], [150, -48, 7, 20]].forEach(([s, off, w, h], i) => { const [x, y] = at(s, off); tower(p, x, y - 1, -s, w, h, 5.4, { glass: glass[i % 6], band: ['#e4ecf2', '#d8d4cc'][i % 2], share: 0, floor: 1.35 }); });
  { const [x, y, z] = at(178, -20), n = LITE ? 12 : 18, col = '#e4dccc'; B.rod([x, y - 1, z], [x, y + 21, z], 1.15, col, 0.8, n); const ring = (h, a, b, t, k) => B.at(new THREE.CylinderGeometry(b, a, t, n), k, x, y + h, z); ring(20.6, 1, 2.8, 1.4, RED); ring(21.9, 2.8, 2.9, 1.2, '#4a6a86'); ring(22.8, 3, 3, 0.6, col); ring(23.7, 2.6, 2.3, 1.2, RED); ring(24.8, 1.6, 0.9, 1.1, col); B.rod([x, y + 25.2, z], [x, y + 29, z], 0.12, '#c8ccd0', 0.04, 5); }
  /* a curved glass tower with large steel triangles */
  { const [x, y, z] = at(190, -31), H = 31, R = 8, n = 10, A = (i) => { const a = -0.75 + (i / n) * 1.5; return [x + 5 - Math.cos(a) * -R * 0.9 - R, z + Math.sin(a) * R]; }; for (let i = 0; i < n; i++) { const [ax, az] = A(i), [bx, bz] = A(i + 1); B.quad([ax, y, az], [bx, y, bz], [bx, y + H, bz], [ax, y + H, az], i % 2 ? '#5f90b8' : '#6f9ec4').quad([bx, y, bz], [ax, y, az], [ax, y + H, az], [bx, y + H, bz], '#4a6f94'); } for (let k = 0; k < 5; k++) for (let i = 0; i < n; i += 5) { const q = (j, h) => { const [a, b] = A(j); return [a + 0.12, y + h, b + 0.05]; }, h = (k * H) / 5; B.rod(q(i, h), q(i + 5, h + H / 5), 0.13, '#dce6ee', 0.13, 4).rod(q(i + 5, h), q(i, h + H / 5), 0.13, '#dce6ee', 0.13, 4); } }

  /* houses among trees on the other bank */
  const walls = ['#e2d2ae', '#8fa6b4', '#c9896a', '#a8b490']; [[122, 15], [132, 17], [160, 15], [171, 17], [183, 15]].forEach(([s, o], i) => { const [x, y, z] = at(s, o); home(p, x, y - 0.2, z, { wall: walls[i % 4], roof: ['#4a4652', '#6b4440'][i % 2] }); });

  /* rafts that drift down the river, people in life vests */
  const raft = (k, i) => { const b = new Bag(); b.at(new THREE.TorusGeometry(1.05, 0.32, LITE ? 6 : 8, LITE ? 14 : 20), k, 0, 0.28, 0, { rx: Math.PI / 2, s: [1, 1.5, 1] }).box(1.5, 0.08, 2.4, dark(k, 0.8), 0, 0.14, 0); [[-0.45, -0.7], [0.45, 0.1], [-0.4, 0.85]].forEach(([x, z], n) => { const q = look(i * 3 + n); b.ball(0.27, ['#f4892e', '#ffc23d', '#e8423a'][(i + n) % 3], x, 0.68, z, [1, 1.2, 0.85]).ball(0.19, q.skin, x, 1.14, z).ball(0.2, n === 1 ? '#f2efe6' : q.hair, x, 1.22, z + 0.03, [1, 0.8, 1]).rod([x, 0.7, z], [x + (n % 2 ? 0.7 : -0.7), 0.5, z - 0.35], 0.07, q.skin, 0.06, 4); }); return b.mesh(MAT.moving); };
  [['#ffc23d', 118, -7], ['#3f8fd0', 139, -4], ['#e87a3a', 128, 6], ['#3fae7a', 176, 2]].forEach(([k, s, lat], i) => { const m = raft(k, i); scene.add(m); r.updates.push((t) => { const q = 112 + ((s - 112 - t * 0.55 + 7000) % 88); m.position.set(r.c(q) + lat, Math.sin(t * 1.5 + i) * 0.05, -q); m.rotation.y = Math.sin(t * 0.13 + i * 2) * 1.2; }); });

  /* people on the path, two on bicycles */
  people(p, [[94, -4], [95.4, -4.6], [103, -5.4, { legs: 'shorts' }], [111, -4.4], [112.2, -4.9, { legs: 'shorts' }, 1.3], [117.5, -5.6], [123, -4.2, { pack: '#5f8a5a' }], [131, -5], [132.2, -5.5], [137, -4.2, { legs: 'shorts' }], [99, -8]]);
  [[120, -5.2, 1], [152, -4.3, -1]].forEach(([s0, o, dir], i) => { const b = new Bag(), k = i ? '#2f6fa8' : '#e87a3a'; for (const z of [-0.55, 0.55]) b.at(new THREE.TorusGeometry(0.36, 0.035, 4, 14), '#22242c', 0, 0.38, z, { ry: Math.PI / 2 }); b.rod([0, 0.4, 0.55], [0, 0.95, 0.2], 0.03, k, 0.03, 4).rod([0, 0.95, 0.2], [0, 0.95, -0.4], 0.03, k, 0.03, 4).rod([0, 0.4, -0.55], [0, 1.1, -0.42], 0.03, k, 0.03, 4).box(0.5, 0.04, 0.04, '#22242c', 0, 1.1, -0.42).ball(0.24, i ? '#ffc23d' : '#2f7f5f', 0, 1.42, 0.02, [0.9, 1.25, 0.8]).ball(0.17, i ? '#8a5a3c' : '#e6b894', 0, 1.88, -0.12).ball(0.19, i ? '#d0453a' : '#f2efe6', 0, 1.96, -0.1, [1, 0.7, 1.1]).rod([0.1, 1.15, 0.1], [0.1, 0.5, -0.1], 0.08, '#33405c', 0.06, 4).rod([-0.1, 1.15, 0.1], [-0.1, 0.6, 0.12], 0.08, '#33405c', 0.06, 4).rod([0.2, 1.5, -0.05], [0.22, 1.12, -0.4], 0.06, i ? '#8a5a3c' : '#e6b894', 0.05, 4); const m = b.mesh(MAT.moving); scene.add(m); r.updates.push((t) => { const q = 84 + ((((s0 - 84 + dir * t * 3) % 110) + 110) % 110), [x, y, z] = at(q, o); m.position.set(x, y + 0.12, z); m.rotation.y = -(r.c(q + 2) - r.c(q - 2)) / 4 + (dir < 0 ? Math.PI : 0); }); });
  birds(r, scene, [r.c(130) - 4, 12, -140], [[0, 0, 0], [2.6, 0.9, 3], [-3, 1.7, 5]], { size: 0.7, path: (t) => [Math.sin(t * 0.16) * 10, Math.sin(t * 0.3), Math.cos(t * 0.16) * 8, t * 0.16 + Math.PI / 2], flap: 6 });
  drift(few(50), { colours: ['#ffffff', '#fff4d0'], size: 0.08, vel: [0.5, 0.08, 0.1], box: [46, 14, 46], sway: 1.8 });
}
