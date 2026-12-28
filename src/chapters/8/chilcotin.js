/**
 * The Chilcotin River country, British Columbia, summer at midday. What the picture rests on:
 * - a turquoise river in a deep canyon, pale cliffs with tall thin pillars of rock (hoodoos), sagebrush, sand, and bighorn sheep
 *   (Wikipedia, "Chilcotin River"; pages on Farwell Canyon; the colour is from the glacier-fed rivers that join above).
 * - pines on the plateau above. Which pine grows where was not checked.
 * - people fishing for salmon from the bank with long-handled dip nets (Tŝilhqot'in National Government, tsilhqotin.ca/fisheries; Williams Lake First Nation, 2026 fishing plan).
 *   Two nations claim the best-known fishing place here, so the picture names neither the place nor a nation.
 * No house or fence is drawn, so the picture points at no home as being in dispute.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, few, noise, smooth } from '../../journey/kit.js';
import { birds } from './parts.js';

const step = (d, a, b, h) => smooth(a, b, d) * h;
export default {
  len: 214, stop: 108, side: 1, view: { from: [-6.5, 6.8, 13], look: [13.5, 5, -15] }, tall: { from: [-4.5, 7.2, 13], look: [14.5, 6, -13] },
  c: bend(7, 3, 2.1), w: () => 9.5, hill: 5, hills: 0.5, seed: 46, trees: 180, ever: 1, woods: 1, lamp: 0, rocks: 260, open: true,
  clear: (x, s, side) => (side > 0 ? smooth(96, 80, Math.abs(s - 140)) * 0.9 : 0.2),
  /* the canyon wall: a steep face, a ledge, a second face, then the plateau. Gullies cut into it. */
  raise: (dx, s, d) => { const cut = (noise(s * 0.19, dx > 0 ? 3 : 9) - 0.5) * 9, e = d + cut; return dx > 0 ? step(e, 17, 20, 6) + step(e, 25, 28.5, 7) * (0.75 + noise(s * 0.05, 2) * 0.5) : step(e, 10, 17, 6) + step(e, 24, 30, 5); },
  leaf: ['#8fa070', '#a0ac7c', '#7c9068'], spruce: '#35603f',
  ground: ['#dcc69a', '#c9b474', '#b8a862', '#d09a68'], grass: ['#c8b45c', '#a9a860', '#dcc878', '#8f9c58'],
  water: ['#06646e', '#14b4ac', '#c8fff0', '#7cc8b0'], sky: ['#1458c0', '#52a8ea', '#d4ecf4'], sun: [-0.22, 0.42, '#fff4d0'], disc: 0.03,
  cloud: ['#ffffff', '#b8cce4'], cover: 0.6, range: '#6a8cac', shafts: 0.08, lift: '#4a5a7c', light: ['#fff2d2', 3.3, [-11, 12, 5]], fill: ['#d0e8fa', '#b08c60', 1.45], fog: '#d8e4dc',
  build,
};

function build(p) {
  const { r, scene, rand, B, X, Y, inst, drift, folk } = p;
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };
  /* the pillars of earth and rock, each with a harder cap */
  const tones = ['#dcb682', '#d2a672', '#e2c08e', '#c89a6a'];
  const pillar = (s, off, h, w) => { const [x, y0, z] = at(s, off), y = y0 - 1; let q = 0, rad = w;
    for (let i = 0; q < h; i++) { const part = h / 7, next = w * (1 - (q / h) * 0.72) * (0.72 + rand() * 0.56); B.at(new THREE.CylinderGeometry(next, rad * 1.06, part, LITE ? 5 : 7), tones[i % 4], x + (rand() - 0.5) * w * 0.35, y + q + part / 2, z + (rand() - 0.5) * w * 0.35, { ry: i * 1.9 }); q += part; rad = next; }
    B.ball(rad * 1.25, '#a8845f', x, y + h + rad * 0.2, z, [1.2, 0.55, 1]); B.at(new THREE.ConeGeometry(w * 1.8, h * 0.3, 7), '#d8b27e', x, y + h * 0.14, z); };
  [[92, 15.5, 7, 1.2], [96, 17, 9.5, 1.5], [99.5, 16, 6, 1.1], [122, 16.5, 8, 1.4], [126, 15, 5.5, 1], [131, 17.5, 10.5, 1.7], [150, 15, 8, 1.3], [155, 17, 11, 1.6], [176, 15, 7, 1.3], [110, 23, 6, 1], [142, 24, 8, 1.2]].forEach((a) => pillar(...a));

  /* bands of darker and lighter earth along the cliff faces */
  const beds = []; for (let i = 0; i < few(900, 0.45); i++) { const s = 60 + rand() * 150, side = rand() < 0.62 ? 1 : -1, off = side * (side > 0 ? (rand() < 0.5 ? 17 + rand() * 3 : 25 + rand() * 4) : 10 + rand() * 7); const x = X(s, off); beds.push([x, Y(x, s), -s, 0.5 + rand() * 1.2]); }
  inst(new THREE.IcosahedronGeometry(1, 0), MAT.rock, beds, (o, [x, y, z, q], c, i) => { o.position.set(x, y, z); o.scale.set(q * 0.7, q * 0.28, q * 1.5); o.rotation.set(0, (i % 5) * 0.1, 0); c.set(tones[Math.floor(y * 0.9) & 3]); });

  /* sagebrush, and a sand bar on the inside of the bend */
  const sage = []; for (let i = 0; i < few(700, 0.45); i++) { const s = 30 + rand() * 180, side = rand() < 0.6 ? 1 : -1, x = X(s, side * (1.2 + rand() * 14)); sage.push([x, Y(x, s), -s, 0.3 + rand() * 0.45]); }
  inst(new THREE.IcosahedronGeometry(1, 1), MAT.leaf, sage, (o, [x, y, z, q], c, i) => { o.position.set(x, y + q * 0.5, z); o.scale.set(q * 1.15, q * 0.8, q); c.set(['#98ae94', '#aabc9c', '#86a07c', '#c4c084'][i % 4]); }, { reach: 100 });
  for (let i = 0; i < 40; i++) { const s = 98 + rand() * 30, [x, y, z] = at(s, 0.4 + rand() * 3.4); B.ball(0.7 + rand() * 0.6, '#e6d0a0', x, y - 0.12, z, [1.4, 0.25, 1.8]); }

  /* bighorn sheep on the lower slope */
  const sheep = (s, off, turn, y1, big = 1) => { const [x, y0, z] = at(s, off), b = new Bag(), c = '#9a7458', y = y1 ?? y0;
    b.ball(0.42, c, 0, 0.95, 0, [0.85, 0.85, 1.6]).ball(0.3, '#efe6d4', 0, 0.98, 0.56, [0.9, 1, 0.6]); for (const q of [-0.22, 0.22]) for (const f of [-0.4, 0.4]) b.rod([q, 0.85, f], [q, 0, f], 0.09, '#7a5a44', 0.06, 5);
    b.rod([0, 1.0, -0.5], [0, 1.45, -0.85], 0.2, c, 0.15).ball(0.2, c, 0, 1.52, -0.98, [0.85, 0.9, 1.4]).ball(0.11, '#efe6d4', 0, 1.45, -1.22);
    for (const q of [-1, 1]) b.at(new THREE.TorusGeometry(0.19, 0.075, 6, 12, Math.PI * 1.5), '#d8c49a', q * 0.2, 1.6, -0.84, { ry: Math.PI / 2 });
    const m = b.mesh(MAT.moving); m.position.set(x, y - 0.05, z); m.rotation.y = turn; m.scale.setScalar(big); scene.add(m); };
  sheep(103.5, 8.5, 0.9, undefined, 1.35); sheep(107, 10.5, 2.2, undefined, 1.2); sheep(112.5, 7.5, 1.4, undefined, 1.3); sheep(114, 9, 1.1, undefined, 0.8); sheep(140, 9, 0.6, undefined, 1.2);

  /* three people with dip nets on the rocks at the water, and two more behind them */
  const net = (s, off) => { const [x, y, z] = at(s, off), end = [x - 4.1, 0.25, z + 0.5]; B.rod([x + 0.5, y + 2.25, z], end, 0.05, '#8a6a48', 0.045, 5); B.at(new THREE.TorusGeometry(0.62, 0.05, 5, 14), '#5a5a62', end[0] - 0.45, 0.22, end[2], { rx: Math.PI / 2 }); for (const q of [-0.35, 0, 0.35]) B.rod([end[0] - 1, 0.16, end[2] + q], [end[0] + 0.1, 0.16, end[2] + q], 0.02, '#e8ecec', 0.02, 4); B.ball(1.1, '#b89a78', x + 0.1, y - 0.55, z, [1.3, 0.55, 1.1]); };
  [[119, 0.9, { top: '#c8452f', low: '#33405c', cap: '#2b3a55' }], [126, 0.8, { top: '#2f6fa8', low: '#4a4a44', style: 'long' }], [134.5, 0.9, { top: '#e0a030', low: '#2f3a4a', cap: '#5a4030' }]].forEach(([s, off, look]) => { net(s, off); folk(s, off, { today: true, skin: '#a8704a', ...look }, 1.95); });
  folk(122.4, 3.2, { today: true, skin: '#b57c54', top: '#5a8a5a', low: '#5a4a3c', style: 'bun' }, 1.9); folk(123.6, 3, { today: true, skin: '#a8704a', top: '#d8d0c0', low: '#35558a', style: 'short', legs: 'shorts' }, 1.35);
  for (const [s, off, c] of [[121, 2.6, '#3f7fb0'], [128.4, 2.4, '#e8e4dc']]) { const [x, y, z] = at(s, off); B.box(0.8, 0.5, 1.1, c, x, y, z).box(0.86, 0.12, 1.16, '#f4f2ec', x, y + 0.5, z); }

  /* an eagle, high over the river */
  birds(r, scene, [r.c(130) + 6, 13.5, -136], [[0, 0, 0]], { colour: '#3f2e26', tip: '#f4efe6', size: 1.7, path: (t) => [Math.cos(t * 0.18) * 9, Math.sin(t * 0.27) * 1.2, -Math.sin(t * 0.18) * 9, t * 0.18], flap: 1.4 });
  drift(few(60), { colours: ['#ffffff', '#f4ecc8'], size: 0.08, vel: [0.8, 0.05, 0.3], box: [46, 14, 46], sway: 2.2 });
}
