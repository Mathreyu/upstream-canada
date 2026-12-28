/**
 * The Detroit River at Windsor, a clear winter morning. The canoe heads upstream, so Windsor is on the right and Detroit on the left. What the picture rests on:
 * - the Ambassador Bridge: a suspension bridge with steel towers, truss approaches, painted teal, used by thousands of lorries a day (Wikipedia, "Ambassador Bridge");
 * - Detroit's Renaissance Center on the riverfront beyond it: a tall round glass tower with four lower ones around it (Detroit Historical Society, "Renaissance Center").
 * The other buildings on both banks are plain shapes, not portraits of real ones. A newer bridge downstream opened in 2026; the card is about 2025, so it is not drawn.
 * No sign on the bridge or on a lorry, and no flag.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, smooth } from '../../journey/kit.js';
import { birds, home, people, tower } from './parts.js';

const FLAT = 1.16, TEAL = '#2f8f8c', AT = 158, DECK = 7.2, TOP = 19.5;
export default {
  len: 214, stop: 106, side: 1, view: { from: [-6, 7, 13], look: [4, 6.4, -18] }, tall: { from: [-3, 7.6, 13], look: [4, 7, -18] },
  c: bend(2, 1, 0.3), w: () => 17, hill: 3, hills: 0.3, seed: 63, trees: 260, ever: 0.2, lamp: 0, open: true, snow: false,
  clear: (x, s) => smooth(100, 86, Math.abs(s - 150)),
  leaf: ['#8a7460', '#9a8268', '#75645a'], spruce: '#2f5a58',
  ground: ['#a8a49c', '#e8eef6', '#d4dce8', '#8a8c8c'], grass: ['#b8a878', '#a89a74', '#c8bc94'],
  water: ['#0c3050', '#245a80', '#e0f0ff', '#6a7c84'], sky: ['#2a66b8', '#7ab4e4', '#e8f0f4'], sun: [0.3, 0.3, '#fff0d0'], disc: 0.03,
  cloud: ['#ffffff', '#b4c4dc'], cover: 0.68, range: '#8ea8c4', shafts: 0.08, lift: '#44608a', light: ['#fff0d8', 2.8, [9, 10, 8]], fill: ['#d8e8fa', '#8c94a0', 1.6], fog: '#d4e4f0',
  build,
};

function build(p) {
  const { r, scene, rand, B, G, X, Y, inst, drift, smoke } = p;
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };
  const strip = (off, wide, y, colour, s0, s1, step = 2) => { for (let s = s0; s < s1; s += step) { const a = X(s, off), b = X(s + step, off); B.quad([a, y, -s], [a + wide, y, -s], [b + wide, y, -s - step], [b, y, -s - step], colour); } };
  /* the riverside path on the Windsor side, with a rail */
  strip(3.4, 3, FLAT + 0.05, '#9a9ea8', 58, 200); strip(9, 4, FLAT + 0.06, '#4f5662', 58, 200);
  for (let s = 60; s < 200; s += 2.4) { const [x, , z] = at(s, 2.2), x2 = X(s + 2.4, 2.2); B.rod([x, FLAT - 0.4, z], [x, FLAT + 1, z], 0.06, '#3a4150', 0.06, 4).rod([x, FLAT + 0.95, z], [x2, FLAT + 0.95, z - 2.4], 0.05, '#3a4150', 0.05, 4).rod([x, FLAT + 0.55, z], [x2, FLAT + 0.55, z - 2.4], 0.035, '#3a4150', 0.035, 4); }

  /* the bridge */
  { const z = -AT, c = r.c(AT), tw = 14.5, L = c - tw, R = c + tw, x0 = L - 34, x1 = R + 40;
    B.box(x1 - x0, 0.45, 4.4, '#6f7884', (x0 + x1) / 2, DECK, z);
    for (const q of [-2.2, 2.2]) { B.box(x1 - x0, 0.18, 0.18, TEAL, (x0 + x1) / 2, DECK - 1, z + q); for (let x = x0; x < x1 - 1; x += 2) B.rod([x, DECK - 1, z + q], [x + 1, DECK, z + q], 0.07, TEAL, 0.07, 4).rod([x + 1, DECK, z + q], [x + 2, DECK - 1, z + q], 0.07, TEAL, 0.07, 4); B.box(x1 - x0, 0.1, 0.1, TEAL, (x0 + x1) / 2, DECK + 1.05, z + q); for (let x = x0; x < x1; x += 1.4) B.box(0.07, 0.6, 0.07, TEAL, x, DECK + 0.45, z + q); }
    for (const x of [L, R]) { for (const q of [-2.5, 2.5]) { B.box(2.6, 1.4, 2.2, '#b4b0a8', x, -0.4, z + q); B.rod([x, 0.8, z + q * 1.12], [x, TOP, z + q * 0.82], 0.55, TEAL, 0.38, 6); B.box(1, 0.5, 1, dark(TEAL, 0.8), x, TOP, z + q * 0.82); } for (const h of [DECK - 1.6, DECK + 5.2, DECK + 9, TOP - 0.7]) B.box(0.5, 0.45, 4.4, TEAL, x, h, z); B.rod([x, DECK + 5.6, z - 2.1], [x, DECK + 9, z + 2.1], 0.11, TEAL).rod([x, DECK + 5.6, z + 2.1], [x, DECK + 9, z - 2.1], 0.11, TEAL).rod([x, DECK + 9.4, z - 2.1], [x, TOP - 0.7, z + 2.1], 0.11, TEAL).rod([x, DECK + 9.4, z + 2.1], [x, TOP - 0.7, z - 2.1], 0.11, TEAL); G.ball(0.2, '#ff5540', x, TOP + 0.9, z); }
    for (const q of [-2.1, 2.1]) { const cable = (ax, ay, bx, by, sag, hang) => { const n = 16; let was; for (let i = 0; i <= n; i++) { const t = i / n, pt = [ax + (bx - ax) * t, ay + (by - ay) * t - Math.sin(t * Math.PI) * sag, z + q]; if (was) B.rod(was, pt, 0.16, dark(TEAL, 0.9), 0.16, 5); if (hang && i && i < n) B.rod(pt, [pt[0], DECK + 0.4, z + q], 0.04, TEAL, 0.04, 3); was = pt; } };
      cable(L, TOP + 0.4, R, TOP + 0.4, TOP - DECK - 1.6, true); cable(x0 + 10, DECK + 0.5, L, TOP + 0.4, 1.8, false); cable(R, TOP + 0.4, x1 - 14, DECK + 0.5, 1.8, false); }
    for (let x = x0 + 6; x < L - 3; x += 9) B.box(1, DECK + 1, 3, '#a8a49c', x, -1.2, z);
    for (let x = R + 8; x < x1; x += 9) B.box(1, DECK + 1, 3, '#a8a49c', x, -1.2, z);
    /* lorries and a few cars crossing, both ways */
    const lorry = (load) => { const b = new Bag(); b.box(3.4, 1.35, 1.2, load, -0.6, 0.45, 0).box(1.1, 1.2, 1.15, '#c92a24', 1.8, 0.35, 0).box(0.3, 0.5, 1.18, '#35506a', 2.3, 0.95, 0); for (const x of [-2, -1.3, 1.7]) for (const q of [-0.6, 0.6]) b.at(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 8), '#22242c', x, 0.3, q, { rx: Math.PI / 2 }); return b.mesh(MAT.moving); };
    const run = ['#e8e4da', '#3f6fa0', '#d9a03a', '#f4f0e6', '#5f8a6a', '#e8e4da'].slice(0, LITE ? 4 : 6).map((c2, i) => { const m = lorry(c2); scene.add(m); return { m, k: i, back: i % 2 === 1 }; });
    const span = x1 - x0 - 6; r.updates.push((t) => { for (const { m, k, back } of run) { const q = (t * 3.4 + k * 17) % span; m.position.set(back ? x1 - 3 - q : x0 + 3 + q, DECK + 0.45, z + (back ? -0.9 : 0.9)); m.rotation.y = back ? Math.PI : 0; } }); }

  /* Detroit: the round tower and the four around it, then more of the city */
  { const s = 200, x = r.c(s) - 23, z = -s, glass = '#3f5f86', round = (cx, cz, rad, h) => { B.at(new THREE.CylinderGeometry(rad, rad, h, 16), glass, cx, h / 2 + 0.8, cz); for (let q = 1.6; q < h; q += 1.2) B.at(new THREE.CylinderGeometry(rad + 0.05, rad + 0.05, 0.14, 16), '#8fa8c8', cx, q + 0.8, cz); B.at(new THREE.CylinderGeometry(rad * 0.7, rad * 0.7, 0.7, 16), '#c8d4e4', cx, h + 1.1, cz); };
    round(x, z, 2.7, 25); for (const [a, q] of [[-4.6, -3], [4.6, -3], [-4.6, 3.4], [4.6, 3.4]]) round(x + a, z + q, 1.9, 15); B.box(14, 3, 10, '#8a8478', x, 0, z);
    const stone = ['#a89080', '#c2b4a0', '#8a7a86', '#9aa4b4', '#b08a70'];
    [[186, -38, 5, 13], [196, -34, 4, 9], [200, -46, 6, 19], [172, -36, 5, 8], [210, -30, 5, 12], [178, -50, 6, 15], [220, -40, 6, 16], [150, -40, 6, 7], [130, -34, 5, 6], [110, -38, 6, 9]].forEach(([s2, dx, w, h], i) => tower(p, r.c(s2) + dx, 0.8, -s2, w, h, 5, { glass: stone[i % 5], band: '#d4ccc0', share: 0.12, lit: '#ffe4ac', floor: 1.4 })); }

  /* Windsor: houses and a few taller blocks */
  const walls = ['#b8705c', '#e2d2ae', '#8fa6b4', '#c9a27a', '#d8d4cc'];
  [[74, 18], [83, 19], [92, 17.4], [101, 20], [112, 18], [122, 19.4], [134, 17.6], [144, 20], [172, 18], [184, 19]].forEach(([s, off], i) => { const [x, y, z] = at(s, off); home(p, x, y - 0.15, z, { wall: walls[i % 5], roof: i % 2 ? '#e8eef6' : '#c8d2e2', turn: ((i % 3) - 1) * 0.06 }); if (i % 3 === 0) smoke(x + 0.8, y + 5, z - 1, LITE ? 4 : 6); });
  [[106, 30, 6, 9], [130, 32, 6, 12], [180, 30, 7, 10], [200, 34, 7, 15], [86, 34, 6, 8]].forEach(([s, off, w, h], i) => { const [x, y] = at(s, off); tower(p, x, y - 0.3, -s, w, h, 5, { glass: walls[(i + 1) % 5], band: '#e8e4da', share: 0.14 }); });

  /* ice on the water */
  const ice = []; for (let i = 0; i < few(150, 0.55); i++) { const s = 20 + rand() * 190, side = rand() < 0.5 ? -1 : 1; ice.push([r.c(s) + side * (3.2 + rand() * 13), s, 0.3 + rand() ** 2 * 1.5]); }
  inst(new THREE.CylinderGeometry(1, 1.1, 0.14, 7), MAT.rock, ice, (o, [x, s, q], c, i) => { o.position.set(x, 0.06, -s); o.scale.set(q, 1, q * (0.6 + (i % 3) * 0.2)); c.set(['#eef6ff', '#d8e8f8', '#ffffff'][i % 3]); }, { shadow: false });
  people(p, [[95, 4.2], [96.4, 4.8], [109, 3.8, { pack: '#35558a' }], [118, 4.6], [119.4, 5, {}, 1.3], [128, 3.6], [137, 4.4]], { cap: '#c92a24' });
  birds(r, scene, [r.c(128), 10, -135], [[0, 0, 0], [2.4, 0.8, 3], [-3, 1.6, 6]], { size: 0.75, path: (t) => [Math.sin(t * 0.17) * 9, Math.sin(t * 0.3), Math.cos(t * 0.17) * 8, t * 0.17 + Math.PI / 2], flap: 6 });
  drift(few(80), { colours: ['#ffffff', '#e0ecfa'], size: 0.1, vel: [0.6, -0.5, 0.2], box: [50, 18, 46], sway: 1.4 });
}
