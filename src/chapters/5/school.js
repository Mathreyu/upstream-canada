/**
 * 1907, a residential school seen from a prairie river, a plain grey day in October. The hardest stop of the story. What the picture rests on:
 * - a large brick building on a low ridge above the river, fenced farm land in plots, a drive with small young trees, shrubs on the slope: Network in Canadian History and Environment, "A Perfect Square" (photographs of 1898 to about 1910);
 * - a barn, a workshop and an ice house beside such a school, wheat fields and a garden: Manitoba Historical Society, "Life at the Brandon Residential School, 1902";
 * - three floors and a wide plain front as the usual form early in the century: Parks Canada, "Former Portage La Prairie Indian Residential School".
 * This is not one named school. The shape of the roof is not described in what was read, so it is a plain sloped one. Nobody is drawn. No crosses, no graves, no weather for effect: the cards say it.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, hash, noise, smooth } from '../../journey/kit.js';
import { grain, railFence } from '../../journey/settle.js';
import { building, clearAir } from './parts.js';

const c = bend(6, 2, 1.1), W = 15;
export default {
  len: 214, stop: 106, side: 1, view: { from: [-6, 6.6, 13], look: [15.5, 5.6, -15] }, tall: { from: [-5, 6.6, 13], look: [17.4, 3.8, -11] }, open: true, hills: 0.2,
  c, w: () => W, hill: 2, rocks: 26, seed: 107, trees: 90, ever: 0, lamp: 0,
  clear: (x, s, side) => { const off = Math.abs(x - c(s)) - W; return side < 0 && off < 14 && noise(s * 0.05, 3) > 0.5 ? 0 : 1; },
  raise: (dx, s, d) => (dx > 0 ? smooth(3, 13, d) * 1.4 + smooth(20, 42, d) * 3.4 : 0),
  leaf: ['#94895e', '#8a7f58', '#a39568'], spruce: '#4a5f52',
  ground: ['#95886e', '#9a916a', '#a39970', '#847c5e'], grass: ['#aca27a', '#99926a', '#b8ae88', '#8c8662'],
  water: ['#4a555a', '#79858a', '#dcdfdd', '#8f8670'], sky: ['#a9b4bc', '#c2cace', '#dcdfdc'], sun: [-0.2, 0.4, '#e6e6e0'], disc: 0.001,
  cloud: ['#d3d8da', '#b4bdc3'], cover: 0.5, range: '#a0a8a8', shafts: 0, lift: '#62686e', light: ['#e9e8e2', 1.35, [-8, 13, 7]], fill: ['#d6dce0', '#8f8870', 2.25], fog: '#d3d6d3',
  build,
};

function build({ r, scene, rand, B, X, Y, smoke, inst }) {
  clearAir(scene); const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; }, home = { scene, X, Y, smoke };

  /* the school */
  { const [x, y, z] = at(150, 52), b = new Bag(), brick = '#86604f', stone = '#b5aa98', len = 34, deep = 13, H = 11.4, f = -deep / 2, e = len / 2;
    b.box(deep + 0.3, 1.5, len + 0.3, '#a39a8c', 0, -0.6, 0).box(deep, H, len, brick, 0, 0.9, 0).box(1.6, H + 0.5, 8, dark(brick, 1.04), f - 0.6, 0.9, 0); for (let h = 0.32; h < H; h += LITE ? 0.8 : 0.4) b.box(deep + 0.04, 0.04, len + 0.04, dark(brick, 0.9), 0, 0.9 + h, 0);
    for (const h of [0.9 + 3.75, 0.9 + 7.5]) b.box(deep + 0.14, 0.18, len + 0.14, stone, 0, h, 0).box(1.7, 0.18, 8.1, stone, f - 0.62, h, 0); b.box(deep + 0.8, 0.35, len + 0.8, stone, 0, 0.9 + H, 0);
    const t = 1.25 + H, R = 4, rx = deep / 2 + 0.6, rz = e + 0.6, i = e - 6, roof = '#5f5c5e'; b.quad([-rx, t, rz], [0, t + R, i], [0, t + R, -i], [-rx, t, -rz], roof); b.quad([rx, t, -rz], [0, t + R, -i], [0, t + R, i], [rx, t, rz], roof); b.quad([rx, t, rz], [0, t + R, i], [0, t + R, i], [-rx, t, rz], dark(roof, 0.9)); b.quad([-rx, t, -rz], [0, t + R, -i], [0, t + R, -i], [rx, t, -rz], dark(roof, 0.9));
    for (const q of [-12, -4.4, 4.4, 12]) b.box(1.1, 3.4, 1.4, dark(brick, 0.9), 0.4, t + 1.9, q).box(1.3, 0.2, 1.6, stone, 0.4, t + 5.3, q);
    const pane = (px, py, pz, side) => (side ? b.box(1.15, 2.05, 0.1, stone, px, py - 0.12, pz).box(0.95, 1.8, 0.14, '#414c58', px, py, pz).box(0.95, 0.07, 0.18, '#d8d4c8', px, py + 0.9, pz) : b.box(0.1, 2.05, 1.15, stone, px, py - 0.12, pz).box(0.14, 1.8, 0.95, '#414c58', px, py, pz).box(0.18, 0.07, 0.95, '#d8d4c8', px, py + 0.9, pz));
    for (let n = 0; n < 3; n++) { const h = 1.9 + n * 3.75; for (let q = 0; q < 6; q++) for (const k of [-1, 1]) pane(f - 0.02, h, k * (5.2 + q * 2.15), 0); for (const q of [-2.6, 0, 2.6]) if (n || q) pane(f - 1.42, h, q, 0); for (let q = 0; q < 5; q++) pane(-4.7 + q * 2.35, h, e + 0.02, 1); }
    b.box(0.16, 2.9, 1.9, stone, f - 1.42, 0.9, 0).box(0.2, 2.6, 1.5, '#4f4038', f - 1.44, 0.9, 0); for (let k = 0; k < 5; k++) b.box(0.5, 0.2, 3.4 + k * 0.3, '#a39a8c', f - 1.7 - k * 0.45, 0.65 - k * 0.2, 0);
    const m = b.mesh(MAT.moving); m.position.set(x, y, z); scene.add(m); }

  /* the farm buildings further along */
  building(home, 184, 46, { floors: 2, storey: 2.9, len: 14, deep: 9, wall: '#8a7a68', roof: '#66625f', trim: '#a89c88', bays: 4, chimneys: [], peak: 3.4 }); building(home, 118, 54, { len: 7, deep: 6, wall: '#b3aa98', roof: '#66625f', bays: 3, chimneys: [0.3] }); building(home, 196, 40, { len: 5, deep: 5, wall: '#a39a86', roof: '#66625f', bays: 2, chimneys: [] });

  /* the drive, with young trees that have lost their leaves */
  const road = (o) => 131 + Math.sin(o * 0.11) * 2.2; for (let o = 6; o < 45; o += 1.5) { const s = road(o) + (o - 6) * 0.3, s2 = road(o + 1.5) + (o - 4.5) * 0.3, a = X(s, o), d = X(s2, o + 1.5); B.quad([a, Y(a, s) + 0.08, -s + 1.2], [d, Y(d, s2) + 0.08, -s2 + 1.2], [d, Y(d, s2) + 0.08, -s2 - 1.2], [a, Y(a, s) + 0.08, -s - 1.2], '#a89c80'); }
  for (let o = 12; o < 44; o += 4) for (const q of [-2.6, 2.6]) { const s = road(o) + (o - 6) * 0.3 + q, [x, y, z] = at(s, o); B.rod([x, y, z], [x, y + 2.6, z], 0.06, '#6f6354', 0.03, 5); for (let i = 0; i < 6; i++) { const a = i * 2.3, h = 1.1 + i * 0.24; B.rod([x, y + h, z], [x + Math.cos(a) * 0.55, y + h + 0.55, z + Math.sin(a) * 0.55], 0.03, '#6f6354', 0.015, 3); } }

  /* fenced fields after the harvest, in straight plots */
  railFence({ X, Y, B }, [[78, 7.5], [124, 7.5], [124, 24], [78, 24], [78, 7.5]], '#8d8370'); railFence({ X, Y, B }, [[133, 7.5], [186, 7.5], [186, 24], [133, 24], [133, 7.5]], '#8d8370'); railFence({ X, Y, B }, [[101, 7.5], [101, 24]], '#8d8370');
  const stubble = [], gap = LITE ? 1.15 : 0.85; for (const [s0, s1] of [[79, 100], [134, 185]]) for (let s = s0; s < s1; s += gap * 1.3) for (let o = 8.4; o < 23.4; o += gap * 0.8) stubble.push([s, o, rand()]);
  inst(grain(), MAT.crop, stubble, (o, [s, off, q], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y, z); o.scale.set(1, 0.26 + q * 0.1, 1); k.set(['#c2b387', '#b3a47a', '#cbbd94'][i % 3]); }, { shadow: false, reach: 90, small: true });
  for (let i = 0; i < 9; i++) { const o = 9 + i * 1.7; for (let s = 102.5; s < 123; s += 3.4) { const a = X(s, o), d = X(s + 3.4, o); B.quad([a, Y(a, s) + 0.1, -s], [a + 0.9, Y(a + 0.9, s) + 0.1, -s], [d + 0.9, Y(d + 0.9, s + 3.4) + 0.1, -s - 3.4], [d, Y(d, s + 3.4) + 0.1, -s - 3.4], i % 2 ? '#7a6b54' : '#857660'); } }
  const tall = []; for (let i = 0; i < few(1500, 0.4); i++) { const s = 56 + rand() * 134, off = 0.8 + rand() * 6; if (hash(Math.round(s * 2), Math.round(off)) > 0.3) tall.push([s, off, rand()]); }
  inst(grain(), MAT.crop, tall, (o, [s, off, q], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y, z); o.scale.set(1.3, 0.5 + q * 0.4, 1.3); k.set(['#b5a981', '#a39970', '#c2b78f', '#948c66'][i % 4]); }, { shadow: false, reach: 90, small: true });
}
