/**
 * Winter 1973, the Nass River in northwestern British Columbia: Gitwinksihlkw, a Nisga'a village then also called Canyon City. The Supreme Court gave its ruling on 31 January. What the picture rests on:
 * - the footbridge, one hanging span of about 103 m, 1968, and for generations the only way into the village, so that food and furniture were carried over it: Nisga'a Nation website, "Suspension Bridge" (read as search text; the page itself no longer opens); Bridgemeister, no. 254; BC Magazine;
 * - the village on the north bank, lava rock across the river, mountains all round: Nisga'a Nation website, "The Four Villages" (search text); Wikipedia, "Gitwinksihlkw".
 * No source read shows the houses of 1973, so they are plain wooden houses. No totem poles, crests, regalia or ceremony: no source read places them outdoors here in that year.
 * People are in ordinary winter clothes. No cars in the village: no road reached it then.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { bend, few, hull, Bag, noise, smooth, dark } from '../../journey/kit.js';
import { crowd, noReeds, pane, peaks, spot, standAt } from './parts.js';

const c = bend(5, 2, 3.4), W = 15, near = (s) => smooth(74, 58, Math.abs(s - 126));
export default {
  len: 214, stop: 104, side: 1, view: { from: [-6.5, 6.6, 13], look: [12.5, 5.2, -15] }, tall: { from: [-4.6, 6.6, 13], look: [13.6, 5, -14] }, snow: true,
  c, w: () => W, hill: 12, rocks: 230, seed: 73, trees: 430, ever: 0.86, lamp: 0, hills: 0.5,
  clear: (x, s, side) => (side > 0 ? near(s) : 0), raise: (dx, s, d) => (dx > 0 ? smooth(2, 11, d) * 2.3 * near(s) : 0),
  leaf: ['#d8e2ec', '#c2d0de'], spruce: '#4a7280',
  ground: ['#b4c6d8', '#f2f6fc', '#dfe9f6', '#a4b6c8'], grass: ['#c8b890', '#b4a884', '#dfe6ee'],
  water: ['#0f3448', '#3a7488', '#e4f2f8', '#8aa0ac'], sky: ['#2a6cc4', '#7ab8e8', '#e4f2f8'], sun: [-0.36, 0.3, '#fff6e4'], disc: 0.03,
  cloud: ['#ffffff', '#b4c8e0'], cover: 0.74, range: '#8aa8c4', shafts: 0.08, lift: '#40609a', light: ['#fff2dc', 2.7, [-10, 9, 6]], fill: ['#cfe2fa', '#a8bcd4', 1.35], fog: '#d4e6f2',
  build,
};

function build(p) {
  const { r, B, X, Y, inst, rand, smoke, drift, scene } = p, at = spot(p), snow = '#f4f8fd';
  const sky = scene.children.find((o) => o.renderOrder === -9); if (sky) sky.material.uniforms.night.value = 0; // snow, but by day
  noReeds(r); peaks(p, { tall: (a) => 25 + 17 * Math.exp(-((a + 0.32) ** 2) * 14) + 13 * Math.exp(-((a - 0.42) ** 2) * 16) + 5 * Math.sin(a * 7), snow: 11, rock: '#4a6080', ice: '#ffffff', shade: '#6a8cc4', base: '#d4e6f2', haze: 0.1, sun: -1, seed: 5 });

  /* wooden houses with snow on the roofs, on short posts, with a step up to the door */
  const house = (s, off, wall, { len = 7, deep = 6, high = 2.8, peak = 2, side = true, door = '#8a4438' } = {}) => {
    const [x, y0, z] = at(s, off), y = y0 + 0.25, L = len / 2, H = y + high, D = deep; B.box(D, high, len, wall, x + D / 2, y, z).box(D - 0.3, 0.7, len - 0.3, '#5a5a5e', x + D / 2, y - 0.6, z); for (let i = 0; i < 8; i++) B.box(D + 0.05, 0.05, len + 0.05, dark(wall, 0.86), x + D / 2, y + 0.3 + i * 0.33, z);
    const both = (q, k) => B.quad(...q, k).quad(...q.slice().reverse(), k), up = ([a, b, d]) => [a, b + 0.32, d];
    /* side: the ridge runs along the river. Otherwise the gable faces it. */
    const [m, w, l] = side ? [x + D / 2, D / 2 + 0.6, L + 0.4] : [z, L + 0.5, D / 2 + 0.55], P = (u, h, v) => (side ? [m + u, h, z + v] : [x + D / 2 + v, h, m + u]);
    for (const q of [-1, 1]) { const E = [P(q * w, H - 0.25, l), P(0, H + peak, l), P(0, H + peak, -l), P(q * w, H - 0.25, -l)]; both(E.map(up), snow); both(E, '#8a7a68'); for (const [a, b] of [[0, 1], [2, 3], [3, 0]]) both([E[a], up(E[a]), up(E[b]), E[b]], '#dfe9f4'); }
    for (const v of [-1, 1]) { const e = side ? L : D / 2, k = side ? D / 2 : L; both([P(-k, H - 0.1, v * e), P(k, H - 0.1, v * e), P(0, H + peak - 0.05, v * e), P(0, H + peak - 0.05, v * e)], wall); }
    if (side) pane(B, 'z', x + D / 2, H + 0.1, z + L, 0.9, 0.9, { trim: '#f4f4f0' }); else pane(B, 'x', x, H + 0.1, z, 0.9, 0.9, { trim: '#f4f4f0' });
    B.box(0.14, 2, 1.05, '#f4f4f0', x, y, z).box(0.2, 1.85, 0.85, door, x - 0.02, y + 0.02, z).box(1.5, 0.16, 2.2, '#8a7a68', x - 0.75, y - 0.12, z).box(0.6, 0.16, 1.4, '#8a7a68', x - 1.8, y - 0.36, z).box(1.4, 0.08, 2.1, snow, x - 0.75, y + 0.04, z);
    for (const q of [-0.32, 0.32]) pane(B, 'x', x, y + 0.95, z + q * len, 1.3, 1.15, { trim: '#f4f4f0', glass: '#4a6a86' }); for (const q of [-1.4, 1.4]) pane(B, 'z', x + D / 2 + q, y + 0.95, z + L, 1.1, 1.15, { trim: '#f4f4f0', glass: '#4a6a86' });
    B.rod([x + D * 0.62, H, z - 1.4], [x + D * 0.62, H + peak + 1.1, z - 1.4], 0.17, '#6a6e76', 0.17, 7).rod([x + D * 0.62, H + peak + 1.05, z - 1.4], [x + D * 0.62, H + peak + 1.2, z - 1.4], 0.28, '#6a6e76', 0.28, 7); smoke(x + D * 0.62, H + peak + 1.3, z - 1.4, LITE ? 3 : 5, '#f4f6fa');
  };
  [[84, 13, '#c9a24a'], [95, 20, '#7aa0b0', { side: false }], [105, 12.5, '#e8e2d2', { door: '#3f6a5a' }], [116, 19.5, '#8a5f48', { side: false }], [127, 12.8, '#5f8f7a', { len: 7.8, door: '#e8c86a' }], [139, 18.5, '#e4d8b4', { side: false, door: '#35558a' }], [150, 12.8, '#a8564a', { door: '#f0ece0' }], [107, 30, '#b8b4a4'], [129, 30, '#d8c8a0', { side: false }], [149, 30, '#7f9098'], [163, 20, '#e8e2d2', { side: false }]].forEach(([s, o, w, q]) => house(s, o, w, q));

  /* the footbridge: two timber towers, cables, a narrow deck that sags. People carry things over it. */
  { const s = 146, z = -s, x0 = r.c(s) - W - 6, x1 = X(s, 6), yR = Y(x1, s) + 0.9, yL = Y(x0, s) + 0.6, n = LITE ? 26 : 40, deck = (t) => [x0 + (x1 - x0) * t, yL + (yR - yL) * t + 2.4 - Math.sin(t * Math.PI) * 0.9 - 1.6 * (Math.abs(t - 0.5) * 2) ** 6, z], cable = (t) => [x0 + (x1 - x0) * t, yL + (yR - yL) * t + 8.6 - Math.sin(t * Math.PI) * 5, z], wood = '#7a5f48';
    for (const [x, y] of [[x0, yL], [x1, yR]]) { for (const q of [-1, 1]) B.rod([x, y - 3, z + q * 1.5], [x, y + 8.9, z + q * 0.95], 0.24, wood, 0.2, 7); for (const h of [3.6, 6, 8.5]) B.rod([x, y + h, z - 1.4], [x, y + h, z + 1.4], 0.17, wood, 0.17, 6); B.rod([x, y + 3.7, z - 1.2], [x, y + 6, z + 1.1], 0.1, wood, 0.1, 5).rod([x, y + 3.7, z + 1.2], [x, y + 6, z - 1.1], 0.1, wood, 0.1, 5).box(0.6, 0.14, 2.6, snow, x, y + 8.8, z); }
    for (let i = 0; i < n; i++) { const [ax, ay] = deck(i / n), [bx, by] = deck((i + 1) / n), [cx, cy] = cable(i / n), [dx, dy] = cable((i + 1) / n); B.box((bx - ax) * 0.92, 0.12, 1.5, i % 2 ? '#8a7258' : '#76614b', (ax + bx) / 2, (ay + by) / 2 - 0.06, z); for (const q of [-0.85, 0.85]) B.rod([cx, cy, z + q], [dx, dy, z + q], 0.09, '#4a525c', 0.09, 4).rod([ax, ay + 1, z + q], [bx, by + 1, z + q], 0.05, '#4a525c', 0.05, 3).rod([ax, ay, z + q], [cx, cy, z + q], 0.035, '#5a626c', 0.035, 3); }
    for (const [x, y, e] of [[x0, yL, -1], [x1, yR, 1]]) for (const q of [-0.9, 0.9]) B.rod([x, y + 8.6, z + q], [x + e * 8, y + 0.4, z + q * 1.6], 0.08, '#4a525c', 0.08, 4); for (let i = 0; i < 9; i++) B.box(0.42, 0.14, 1.5, '#a08a70', x1 + 0.3 + i * 0.4, yR + 0.8 - i * 0.2, z); B.box(0.2, 3, 0.2, wood, x1 + 2, yR - 2, z);
    for (const [t, look] of [[0.42, { skin: '#a8704a', hair: '#1f1820', top: '#a8453a', low: '#33405c', toque: '#e8e4d8', box: '#a8845a' }], [0.58, { skin: '#b57a50', hair: '#1f1820', top: '#3f5f4a', low: '#4a4a52', toque: '#c9a24a', bag: '#8a8e96' }], [0.9, { skin: '#9a6440', hair: '#1f1820', top: '#35558a', low: '#33384a', coat: true, style: 'long' }]]) { const [x, y] = deck(t); standAt(p, x, y + 0.05, z, look); } }

  /* river boats pulled up for the winter, stacks of firewood, dark lava rock on the far side */
  for (const [s, o, k, a] of [[100.4, 3, '#4f7f8f', 1.25], [120, 3.4, '#8f9ca4', 1.05]]) { const b = new Bag(); hull(b, { len: 5.6, w: 0.85, h: 0.62, lift: 0.22, n: 14, colour: k, inside: '#d8e2ec', planks: 1 }); b.box(1.2, 0.12, 4.4, snow, 0, 0.36, 0); const [x, y, z] = at(s, o), m = b.mesh(MAT.moving); m.position.set(x, y + 0.02, z); m.rotation.y = a; scene.add(m); }
  for (const [s, o] of [[89.6, 13], [110.6, 13], [133, 13]]) { const [x, y, z] = at(s, o); for (let i = 0; i < 18; i++) B.rod([x - 0.5, y + 0.2 + ((i / 6) | 0) * 0.27, z - 0.75 + (i % 6) * 0.29], [x + 0.5, y + 0.2 + ((i / 6) | 0) * 0.27, z - 0.75 + (i % 6) * 0.29], 0.14, i % 3 ? '#8a6448' : '#a8825e', 0.14, 6); B.box(1.1, 0.16, 1.9, snow, x, y + 0.98, z); }
  const lava = []; for (let i = 0; i < few(260, 0.5); i++) { const s = 60 + rand() * 140, o = 0.3 + rand() ** 1.6 * 11; lava.push([s, o, 0.5 + rand() * 1.1]); } inst(new THREE.IcosahedronGeometry(1, 0), MAT.rock, lava, (o, [s, off, q], k, i) => { const x = X(s, -off); o.position.set(x, Math.max(0, Y(x, s)) + 0.1, -s); o.scale.set(q * 1.3, q * 0.8, q); o.rotation.set(i, i * 2, 0); k.set(i % 4 ? ['#3a3a42', '#4a4850', '#32343c'][i % 3] : '#e4ecf6'); });
  { const path = []; for (let s = 78; s < 160; s += 0.7) path.push([s, 8.6 + Math.sin(s * 0.2) * 0.4]); inst(new THREE.BoxGeometry(1.5, 0.05, 0.9), MAT.rock, path, (o, [s, off], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y + 0.03, z); o.rotation.set(0, noise(i, 1), 0); k.set('#b8c8da'); }, { shadow: false }); }

  crowd(p, [
    [108, 8.4, { skin: '#a8704a', hair: '#1f1820', top: '#c0603a', low: '#33405c', coat: true, toque: '#35558a' }], [109, 8.9, { skin: '#9a6440', hair: '#c8c4c0', top: '#4a5a4a', low: '#3f3f48', coat: true, cap: '#5a5048' }], [110.1, 8.3, { skin: '#b57a50', hair: '#1f1820', top: '#6a4a7a', low: '#33384a', coat: '#f0ece0', style: 'long' }],
    [115, 5, { skin: '#a8704a', hair: '#1f1820', top: '#e0a83a', low: '#35558a', toque: '#c0453a' }, 1.25], [116.2, 5.6, { skin: '#b57a50', hair: '#1f1820', top: '#4f9f9a', low: '#4a4a5a', toque: '#f0ece0' }, 1.15], [117.6, 5.2, { skin: '#a8704a', hair: '#1f1820', top: '#c05a7a', low: '#33405c', style: 'long' }, 1.3],
    [101.6, 9.4, { skin: '#9a6440', hair: '#1f1820', top: '#8a4a34', low: '#33384a', coat: true, box: '#a8845a', toque: '#4a5a6a' }], [122.6, 9.2, { skin: '#c08a60', hair: '#d9d2c8', top: '#4a5f86', low: '#d0c8b8', coat: true, legs: 'skirt', style: 'scarf' }], [132, 8.6, { skin: '#a8704a', hair: '#1f1820', top: '#3f6f5a', low: '#3a4456', coat: true }], [138.6, 8.4, { skin: '#b57a50', hair: '#1f1820', top: '#b8483f', low: '#33405c', bag: '#6a7a8a', toque: '#e8e4d8' }],
  ]);
  drift(few(70, 0.5), { colours: ['#ffffff', '#eaf4ff'], size: 0.07, vel: [0.35, -0.22, 0.1], box: [48, 16, 46], sway: 1.2 });
}
