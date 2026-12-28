/**
 * Spring 1963, Shawinigan on the Saint-Maurice River: the power station of the largest private power company that Quebec took over that year. What the picture rests on:
 * - a long station of brick and concrete with large round-topped windows; five steel pipes outside, 4.27 m wide, on a slope that drops 42 m over 180 m; owned by Hydro-Québec since 1963: Renewable Energy World, "Hydro Hall of Fame: Shawinigan-2";
 * - two spillways that hold back the river, and a line to Montreal 135 km long: Hydro-Québec, "Electricity in Quebec: a timeline"; Community Stories, "Shawinigan, the city of hydroelectricity".
 * Simplified: the station is shorter, and the dam, which stands above the falls, is drawn across the river just upstream. The shape of the line towers is ordinary, not copied from a photograph.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { bend, dark, few, noise, smooth } from '../../journey/kit.js';
import { archPane, car, clearAir, crowd, fall, lamps, pane, park, spot, strip } from './parts.js';

const c = bend(4, 1.5, 2), near = (s) => smooth(62, 46, Math.abs(s - 128)), S0 = 104, S1 = 152, MID = 128;
export default {
  len: 206, stop: 104, side: 1, view: { from: [-7, 6.8, 13], look: [13.5, 6.6, -16] }, tall: { from: [-5, 6.8, 13], look: [15.5, 6.4, -15] },
  c, w: () => 15, hill: 13, rocks: 170, seed: 163, trees: 260, ever: 0.46, woods: 1.25, lamp: 0,
  clear: (x, s, side) => (side > 0 ? near(s) : 0), raise: (dx, s, d) => (dx > 0 ? (smooth(0, 3, d) * 0.5 + smooth(20, 46, d) * 17) * near(s) : 0),
  leaf: ['#a8b87a', '#b8a486', '#94a868', '#a88a78', '#c4c48a'], spruce: '#2a5648',
  ground: ['#8f8a80', '#9a9868', '#a8a078', '#6f6a5a'], grass: ['#a8a468', '#8f9c58', '#c0b47c', '#8a8a5a'],
  water: ['#12343f', '#4a7a86', '#dce8ec', '#7f8274'], sky: ['#5a7ea4', '#a0b8c8', '#e8ecea'], sun: [-0.2, 0.34, '#fff4e0'], disc: 0.024,
  cloud: ['#f8fafa', '#90a0b2'], cover: 0.5, range: '#5c7484', shafts: 0.12, lift: '#46586c', light: ['#fff4e4', 2.7, [-9, 11, 7]], fill: ['#d0e0ea', '#7a7a62', 1.55], fog: '#ccd8dc',
  build,
};

function build(p) {
  clearAir(p, [52, 156]);
  const { r, B, X, Y, rand, inst, smoke, drift } = p, at = spot(p), brick = '#97594a', pale = '#d9cfba', x0 = X(MID, 11), deep = 10, high = 8.4, y = Y(X(MID, 14), MID) - 0.3, z = -MID, len = S1 - S0;

  /* the station */
  B.box(deep, high, len, brick, x0 + deep / 2, y, z).box(deep + 0.5, 1.5, len + 0.5, pale, x0 + deep / 2, y - 0.4, z).box(deep + 0.7, 0.7, len + 0.7, pale, x0 + deep / 2, y + high - 0.3, z).box(deep + 0.3, 0.8, len + 0.3, dark(brick, 0.9), x0 + deep / 2, y + high + 0.35, z).box(deep + 0.6, 0.2, len + 0.6, pale, x0 + deep / 2, y + high + 1.1, z);
  for (let i = 0; i < few(170); i++) B.box(0.05, 0.17, 0.5, rand() < 0.5 ? '#874c3e' : '#b07060', x0 - 0.02, y + 1.3 + rand() * (high - 2), z + (rand() - 0.5) * (len - 1));
  for (let i = 0; i < 8; i++) { const q = (i - 3.5) * 5.7; archPane(B, x0, y + 1.5, z + q, 3.5, 3.5, { trim: pale, glass: '#46667e' }); if (i < 7) B.box(0.5, high - 1, 0.9, dark(brick, 0.88), x0, y + 1, z + q + 2.85).box(0.6, 0.4, 1.1, pale, x0, y + high - 0.9, z + q + 2.85); }
  for (const q of [-2.6, 0, 2.6]) pane(B, 'z', x0 + deep / 2 + q, y + 1.9, z + len / 2, 1.5, 3.8, { trim: pale, glass: '#46667e' });
  /* a taller end with the doors */
  B.box(deep + 1, 11.6, 6.4, brick, x0 + deep / 2, y, z + len / 2 + 3).box(deep + 1.5, 0.6, 6.9, pale, x0 + deep / 2, y + 11.4, z + len / 2 + 3); archPane(B, x0 - 0.5, y + 0.5, z + len / 2 + 3, 2.6, 2.3, { trim: pale, glass: '#3a4a52', bars: 1 }); for (const q of [-1.6, 0, 1.6]) pane(B, 'x', x0 - 0.5, y + 6.6, z + len / 2 + 3 + q, 1, 2.6, { trim: pale }); for (const q of [-3, 0, 3]) pane(B, 'z', x0 + deep / 2 + q, y + 6.6, z + len / 2 + 6.2, 1.2, 2.6, { trim: pale }), pane(B, 'z', x0 + deep / 2 + q, y + 1.8, z + len / 2 + 6.2, 1.2, 2.6, { trim: pale });

  /* the five pipes, on concrete feet, and the gatehouse they start from */
  const steel = '#7f9094', R = 1.75; for (let i = 0; i < 5; i++) { const s = 110 + i * 8.6, pts = [[20, 0.6], [24, 1.5], [30, 1.6], [37, 1.6], [46, 1.8]].map(([o, up]) => { const q = at(s, o); q[1] += up; return q; }); pts[0][1] = pts[1][1]; for (let k = 1; k < pts.length; k++) B.rod(pts[k - 1], pts[k], R, k % 2 ? steel : dark(steel, 0.95), R, LITE ? 10 : 13); for (let k = 1; k < pts.length; k++) for (const t of [0.2, 0.6, 1]) { const m = pts[k - 1].map((v, n) => v + (pts[k][n] - v) * t), d = pts[k].map((v, n) => (v - pts[k - 1][n]) * 0.03); B.rod(m, m.map((v, n) => v + d[n]), R + 0.14, dark(steel, 0.78), R + 0.14, LITE ? 10 : 13); if (k > 1) B.box(1, 2.4, 3.9, '#a8a498', m[0], m[1] - 3, m[2]); } }
  { const [x, h] = at(127, 48); B.box(7, 5, 44, '#b4aea0', x + 2, h - 1.5, -127).box(7.6, 0.6, 44.6, dark(pale, 0.9), x + 2, h + 3.4, -127); for (let i = 0; i < 12; i++) pane(B, 'x', x - 1.5, h + 0.9, -127 + (i - 5.5) * 3.6, 1.4, 1.5, { trim: pale }); }

  /* steel towers and the lines they carry */
  const tower = (x, y1, z1, h) => { const s = '#8f9ca4', leg = 1.6; for (const a of [-1, 1]) for (const b of [-1, 1]) B.rod([x + a * leg, y1 - 1, z1 + b * leg], [x + a * 0.3, y1 + h, z1 + b * 0.3], 0.13, s, 0.1, 4); const w = (k) => leg + (0.3 - leg) * k; for (let i = 0; i < 6; i++) { const k = i / 6, n = (i + 1) / 6; for (const b of [-1, 1]) { B.rod([x - w(k), y1 + h * k, z1 + b * w(k)], [x + w(n), y1 + h * n, z1 + b * w(n)], 0.07, s, 0.07, 3).rod([x + b * w(k), y1 + h * k, z1 - w(k)], [x + b * w(n), y1 + h * n, z1 + w(n)], 0.07, s, 0.07, 3).rod([x + w(k), y1 + h * k, z1 + b * w(k)], [x - w(n), y1 + h * n, z1 + b * w(n)], 0.07, s, 0.07, 3); } } return [0.7, 0.84, 0.98].flatMap((k, i) => { const l = [3.4, 2.9, 2.2][i], v = y1 + h * k; B.rod([x, v, z1 - l], [x, v, z1 + l], 0.13, s, 0.13, 4); return [-1, 1].map((q) => { B.rod([x, v, z1 + q * l], [x, v - 0.8, z1 + q * l], 0.1, '#6a4a3a', 0.1, 5); return [x, v - 0.8, z1 + q * l]; }); }); };
  const wire = (a, b, sag) => { const n = LITE ? 7 : 12; let q = a; for (let i = 1; i <= n; i++) { const t = i / n, v = a.map((e, k) => e + (b[k] - e) * t); v[1] -= Math.sin(t * Math.PI) * sag; B.rod(q, v, 0.08, '#4a545c', 0.08, 3); q = v; } };
  const on = (s, off, h) => { const [x, v, zz] = at(s, off); return tower(x, v, zz, h); }, right = on(158, 25, 17), left = on(150, -11, 17), back = on(134, 60, 14), far = on(164, -52, 14);
  right.forEach((a, i) => { wire(a, left[i], 2.6); wire(a, back[i], 1.6); }); left.forEach((a, i) => wire(a, far[i], 2));

  /* the dam */
  { const s = 176, zz = -s, a = r.c(s) - 24, b = X(s, 12), n = 7, w = (b - a) / n; B.box(b - a, 10, 4, '#a9a598', (a + b) / 2, -2.4, zz - 2.6).box(b - a, 0.7, 5, '#bdb8aa', (a + b) / 2, 10.4, zz - 1).box(b - a, 0.12, 0.12, '#5a646c', (a + b) / 2, 12, zz + 1.4); for (let i = 0; i <= n; i++) { B.box(1.3, 13, 5.4, '#bdb8aa', a + i * w, -2.4, zz - 0.6); if (i < n) { fall(p, a + (i + 0.5) * w, -0.4, 8.4, zz - 0.2, w - 1.3, 1.8); B.box(w - 1.3, 2, 0.5, '#6a7a80', a + (i + 0.5) * w, 8.4, zz - 0.9); } } for (let i = 0; i <= n * 3; i++) B.box(0.1, 0.95, 0.1, '#5a646c', a + (i / (n * 3)) * (b - a), 11.1, zz + 1.4);
    B.box(4, 4.4, 5, brick, a + n * w - 3, 11, zz - 1.6).box(4.6, 0.4, 5.6, pale, a + n * w - 3, 15.3, zz - 1.6); for (let i = 0; i < (LITE ? 4 : 7); i++) smoke(a + (i + 0.5) * ((b - a) / (LITE ? 4 : 7)), -0.2, zz + 3, LITE ? 3 : 4, '#ffffff', 1.5); }

  /* the yard: a paved edge, a pickup, workers. The last snow lies in the shade. */
  strip(p, 5, 5, '#8f8f8c', { s0: 74, s1: 158 }); strip(p, 1.7, 0.5, '#b8b2a4', { s0: 84, s1: 158, up: 0.2 }); lamps(p, [[99, 5.4], [116, 5.4], [133, 5.4], [150, 5.4]]); park(p, car('pickup', '#c9a13a'), 98, 8); park(p, car('fin', '#4a5f6a', '#dfe2de'), 90, 8, 1);
  { const snow = []; for (let i = 0; i < few(70, 0.6); i++) { const s = 70 + rand() * 100, o = 24 + rand() * 24; if (noise(s * 0.2, o * 0.2) > 0.45) snow.push([s, o, 0.5 + rand() * 1.2]); } inst(new THREE.IcosahedronGeometry(1, 1), MAT.rock, snow, (o, [s, off, q], k) => { const [x, h, zz] = at(s, off); o.position.set(x, h, zz); o.scale.set(q * 1.6, q * 0.24, q * 1.5); k.set('#eef4fa'); }, { reach: 120 }); }
  crowd(p, [
    [112.6, 4, { skin: '#e0ac84', hair: '#4a3426', top: '#4f6a86', low: '#3f4a5a', helmet: '#f0c23a' }], [113.8, 4.4, { skin: '#d8a27a', hair: '#1f1820', top: '#8a7250', low: '#4a4a42', helmet: '#e8e6dc' }],
    [120.4, 7.6, { skin: '#c89468', hair: '#241a1a', top: '#a8453a', low: '#3f4a5a', helmet: '#f0c23a', box: '#7a8a8e' }], [105, 6.4, { skin: '#e6b894', hair: '#3a2620', top: '#5a5248', low: '#3a3a42', coat: '#e8e0d0', hat: '#4a4238' }], [106.2, 6, { skin: '#e0ac84', hair: '#2a1e1a', top: '#7a3f4a', low: '#d8a27a', coat: true, legs: 'skirt', style: 'bun' }], [129, 4.2, { skin: '#d8a27a', hair: '#5a3a26', top: '#3f6a5a', low: '#3f4a5a', helmet: '#f0c23a' }],
  ]);
  drift(few(90), { colours: ['#ffffff', '#e4f0f4'], size: 0.08, vel: [0.5, -0.3, 0.7], box: [50, 14, 46], sway: 1.2 }); // spray
}
