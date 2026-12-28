/**
 * October 1970, Montreal: an ordinary street beside the Lachine Canal at dusk. A hard stop: quiet, nothing to collect. What the picture rests on:
 * - the canal, closed to ships in November 1970, with mills and factories on its banks and working-class homes beside it: Parks Canada, "The course of history" (Lachine Canal); MEM (Montreal), "Le canal de Lachine"; Wikipedia, "Saint-Henri, Montreal";
 * - two- and three-floor homes in a row, with flat roofs, cornices, balconies and outside iron stairs: Atlas Obscura, "Montreal's outdoor staircases"; Bloomberg, "Get to know the plex".
 * No soldiers, police, weapons, posters, flags or portraits. The people in the street stand for nobody in the story: they are walking home. The card says what happened.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { bend, dark, few, noise, smooth } from '../../journey/kit.js';
import { car, crowd, lamps, noReeds, pane, park, spot, streetTrees, strip } from './parts.js';

const c = bend(1.6, 0.5, 0.3), W = 11, near = (s) => smooth(84, 72, Math.abs(s - 132));
export default {
  len: 216, stop: 104, side: 1, view: { from: [-6.5, 6.4, 13], look: [13.5, 5, -14] }, tall: { from: [-4.6, 6.4, 13], look: [15.5, 4.8, -13] }, hills: 0.3,
  c, w: () => W, hill: 3, rocks: 0, seed: 70, trees: 260, ever: 0.04, lamp: 14,
  clear: (x, s, side) => (side > 0 ? near(s) : smooth(90, 76, Math.abs(s - 132))), raise: (dx, s, d) => smooth(-0.1, 0.5, d) * 0.9 * near(s),
  leaf: ['#a8602c', '#c07c34', '#8a4a2a', '#b89040', '#7a5230'], spruce: '#2a4048',
  ground: ['#6a6468', '#75705a', '#8a7a56', '#5a5450'], grass: ['#8a7f52', '#75744a', '#a08c58', '#66684a'],
  water: ['#0e1a30', '#2c4664', '#c89a8c', '#4a5264'], sky: ['#1c2850', '#5a6090', '#e8a884'], sun: [-0.42, 0.045, '#ffb888'], disc: 0.03,
  cloud: ['#d8a09c', '#4a4c78'], cover: 0.56, range: '#3a4060', shafts: 0.08, lift: '#3a406a', light: ['#ffc09a', 1.35, [-10, 6, 7]], fill: ['#8a94c0', '#5a4c50', 1.45], fog: '#8f7f92',
  build,
};

function build(p) {
  const { r, B, G, X, Y, rand, inst, smoke, drift, scene } = p, at = spot(p);
  noReeds(r);

  /* stone walls along both sides of the canal, and a rail */
  for (const side of [-1, 1]) for (let s = 40; s < 214; s += 3) { const x = (q, o) => r.c(q) + side * (W + o), t = 1.22, k = ['#8a8580', '#7d7974', '#948e86'][((s / 3) | 0) % 3], a = [x(s, -0.35), x(s + 3, -0.35), x(s, 0.7), x(s + 3, 0.7)], f = [[a[0], -1.4, -s], [a[0], t, -s], [a[1], t, -s - 3], [a[1], -1.4, -s - 3]], u = [[a[0], t, -s], [a[2], t, -s], [a[3], t, -s - 3], [a[1], t, -s - 3]]; if (side > 0) f.reverse(); else u.reverse(); B.quad(...f, dark(k, 0.8)).quad(...u, k); if (s % 9 < 3) B.box(0.3, 0.45, 0.3, '#4a4a50', x(s, 0.2), t, -s); }

  strip(p, 1.6, 2.4, '#8a7f72', { s0: 56, s1: 206 }); strip(p, 8, 6.4, '#4a4c56', { s0: 56, s1: 206 }); for (const o of [7.6, 14.4]) strip(p, o, 0.4, '#9a9690', { s0: 56, s1: 206, up: 0.18 }); strip(p, 14.8, 2.4, '#8a8682', { s0: 56, s1: 206, up: 0.16 });

  /* homes in a row: brick or grey stone, flat roofs, balconies, iron stairs outside */
  const glow = ['#ffb860', '#ffcf86', '#ffa850'], bricks = ['#8f4436', '#7a3f36', '#a09a92', '#9a5540', '#83493c', '#948c86', '#a05a42'];
  for (let i = 0; i < 15; i++) {
    const s = 72 + i * 7.6, w = 7.5, [x, y0, z] = at(s, 20.4), y = y0 - 0.1, tall = [2, 3, 2, 2, 3][i % 5], fh = 3, H = 0.7 + tall * fh + 0.5, wall = bricks[(i * 3) % 7], trim = '#cfc4b4', iron = '#2e3238', lit = (n) => (noise(i * 3.1, n * 7.7) > 0.5 ? glow[(i + n) % 3] : undefined), o = (n) => ({ trim, glass: '#2f3e54', shine: '#5a6a8a', lit: lit(n), g: G });
    B.box(9, H, w, wall, x + 4.5, y, z).box(9.2, 0.7, w + 0.02, '#8a8580', x + 4.5, y, z).box(0.7, 0.55, w, dark(trim, 0.7), x - 0.2, y + H - 0.4, z).box(0.95, 0.16, w + 0.05, trim, x - 0.25, y + H + 0.1, z); for (let q = -3; q <= 3; q += 1) B.box(0.5, 0.4, 0.24, dark(trim, 0.55), x - 0.25, y + H - 0.62, z + q);
    if (i === 0) for (let f = 0; f < tall; f++) for (const q of [2.4, 6]) pane(B, 'z', x + q, y + 1.6 + f * fh, z + w / 2, 1, 1.6, o(f + 20 + q));
    for (let f = 0; f < tall; f++) { const b = y + 0.7 + f * fh; pane(B, 'x', x, b + 0.8, z - 2.1, 1.15, 1.65, o(f)); pane(B, 'x', x, b + 0.8, z - 0.3, 1.0, 1.65, o(f + 3)); for (const [k, q, wide] of [[f, -2.1, 1.15], [f + 3, -0.3, 1]]) if (!lit(k)) (r.unlit ??= []).push([x, b + 0.8, z + q, wide, 1.65]); pane(B, 'x', x, b + 0.05, z + 1.6, 0.95, 2.35, { trim, glass: ['#4a2a28', '#2f4a44', '#3a3a5a'][(i + f) % 3], shine: '#6a7a92', bar: false }); if (f) { B.box(1.5, 0.12, w - 1, '#5a5450', x - 0.8, b - 0.05, z).box(0.05, 0.06, w - 1, iron, x - 1.5, b + 0.95, z); for (let q = 0; q <= 14; q++) B.box(0.04, 0.95, 0.04, iron, x - 1.5, b, z - w / 2 + 0.5 + q * ((w - 1) / 14)); } }
    /* the stair curves from the pavement to the first balcony */
    const n = 13, e = i % 2 ? 1 : -1; let last; for (let k = 0; k <= n; k++) { const t = k / n, sx = x - 3.5 + 2 * smooth(0.45, 1, t), sz = z + e * (3 - 2.7 * t), sy = y + 0.05 + t * 3.6; B.box(0.95, 0.07, 0.42, '#6a6e76', sx, sy, sz, { ry: e * t * 0.7 }); const rail = [sx - 0.42, sy + 0.95, sz]; B.box(0.04, 0.95, 0.04, iron, rail[0], sy, sz); if (last) B.rod(last, rail, 0.045, iron, 0.045, 3).rod([last[0], last[1] - 0.95, last[2]], [rail[0], rail[1] - 0.95, rail[2]], 0.07, iron, 0.07, 3); last = rail; }
    if (i % 2 === 0) B.box(0.8, 1.2, 0.8, '#7a4438', x + 3.4, y + H, z + 1.6); if (i % 4 === 1) smoke(x + 3.4, y + H + 0.8, z + 1.6, 3, '#c8b8c0');
  }

  /* across the water: a mill with a tall chimney, and storage towers further on */
  { const L = (s, off) => { const x = X(s, -off); return [x, Y(x, s), -s]; }, [x, y, z] = L(150, 12); B.box(14, 11, 46, '#6f4238', x - 7, y - 0.3, z).box(14.6, 0.6, 46.6, '#8a7a70', x - 7, y + 10.7, z); for (let f = 0; f < 3; f++) for (let i = 0; i < 15; i++) { const lit = noise(i * 2.7, f * 5) > 0.7, k = z + (i - 7) * 3; (lit ? G : B).box(0.2, 1.9, 1.7, lit ? '#ffc070' : '#2f3a50', x + 0.02, y + 1.4 + f * 3.2, k, lit ? { boost: 1.2 } : undefined); B.box(0.3, 0.16, 2, '#8a7a70', x, y + 1.2 + f * 3.2, k); } for (let i = 0; i < 4; i++) { const k = z + 23; B.box(1.7, 1.9, 0.2, '#2f3a50', x - 2 - i * 3.2, y + 4.6, k).box(1.7, 1.9, 0.2, '#2f3a50', x - 2 - i * 3.2, y + 1.4, k); }
    B.rod([x - 9, y, z + 27], [x - 9, y + 25, z + 27], 1.3, '#7a4a3e', 0.85, 12).rod([x - 9, y + 24.4, z + 27], [x - 9, y + 25.2, z + 27], 1.05, '#8a7a70', 1.05, 12); const [u, v, w] = L(196, 12); for (let i = 0; i < 6; i++) B.rod([u - 3, v, w + i * 5 - 14], [u - 3, v + 17, w + i * 5 - 14], 2.6, '#8f8a90', 2.6, 12); B.box(6, 4, 30, '#847f86', u - 3, v + 17, w - 2); }
  /* a plain steel road bridge */
  { const s = 190, y = 5, x0 = r.c(s) - W - 14, x1 = X(s, 15), n = 10, z = -s; B.box(x1 - x0, 0.5, 6, '#4f545e', (x0 + x1) / 2, y, z); for (const q of [-3, 3]) for (let i = 0; i < n; i++) { const f = (k, t) => [x0 + ((x1 - x0) * k) / n, y + 0.5 + (t ? 2.7 : 0), z + q]; B.rod(f(i, i % 2), f(i + 1, (i + 1) % 2), 0.12, '#4a5a62', 0.12, 4).rod(f(i, 1), f(i + 1, 1), 0.14, '#4a5a62', 0.14, 4); } for (const q of [-W - 0.6, W + 0.6]) B.box(1.6, y + 1.5, 6.4, '#8a8580', r.c(s) + q, -1.5, z); }

  /* trees losing their leaves, leaves on the ground, lamps, parked cars */
  const hues = ['#c8752c', '#d99a3a', '#a8502a']; streetTrees(p, [[82, 5.8, 5.2], [97, 5.8, 4.6], [128, 5.8, 5], [143, 5.8, 4.6], [158, 5.8, 5.4], [173, 5.8, 5]].map(([s, o, h], i) => [s, o, h, hues[i % 3]]));
  const fallen = []; for (let i = 0; i < few(420, 0.45); i++) fallen.push([70 + rand() * 112, 1.6 + rand() * 15, rand()]); inst(new THREE.BoxGeometry(0.2, 0.03, 0.15), MAT.rock, fallen, (o, [s, off], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y + 0.2, z); o.rotation.y = i; k.set(['#c8752c', '#d99a3a', '#a8502a', '#8a4a2a'][i % 4]); }, { shadow: false, reach: 76, small: true });
  lamps(p, [[88, 7.2], [106, 7.2], [120, 7.2], [136, 7.2], [152, 7.2], [168, 7.2]], '#ffd08a', 5.2); for (const s of LITE ? [120] : [106, 120, 136]) { const [x, y, z] = at(s, 6.2), l = new THREE.PointLight('#ffb870', 34, 17, 1.7); l.position.set(x, y + 5, z); scene.add(l); }
  [['box', '#5a6a5c', 90], ['bug', '#b8a070', 101], ['box', '#3f4f6a', 113, '#d8d4c8'], ['box', '#7a3a34', 126], ['bug', '#6a8a9a', 141], ['box', '#a8a49a', 150]].forEach(([k, a, s, b]) => park(p, car(k, a, b), s, 13.2, 0, 0.08));

  crowd(p, [
    [111, 3, { skin: '#e0ac84', hair: '#4a3426', top: '#4a4438', low: '#3a3a44', coat: true, cap: '#3a3430' }], [119.4, 3.2, { skin: '#d8a27a', hair: '#3a2620', top: '#7a4a52', low: '#4a4458', coat: true, style: 'long', legs: 'skirt' }], [120.3, 2.8, { skin: '#d8a27a', hair: '#3a2620', top: '#4a6a7a', low: '#3a3a44', toque: '#a8453a' }, 1.25],
    [134, 15.6, { skin: '#6b4430', hair: '#1a1418', top: '#5a5a68', low: '#33384a', coat: true, hat: '#33303a' }], [99, 15.8, { skin: '#e6b894', hair: '#d9d2c8', top: '#5a5060', low: '#5a5060', coat: true, legs: 'skirt', style: 'scarf' }], [147, 3.2, { skin: '#e0ac84', hair: '#5a3a26', top: '#5f5a48', low: '#33405c', style: 'long' }],
  ]);
  drift(few(34), { colours: ['#c8752c', '#d99a3a'], size: 0.13, vel: [0.7, -0.5, 0.2], box: [46, 14, 46], sway: 2.2 });
}
