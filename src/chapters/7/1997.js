/**
 * A bright December morning in 1997, a river town in Quebec that is not a real place. What the picture rests on:
 * - low-cost child care that began in 1997 with 4-year-olds: MIT News, 2008. No source read describes one building, so this is a plain low brick one with a fenced yard;
 * - children on an outing who hold on to a rope: an ordinary thing in child care, drawn from general knowledge and not from a source.
 * Mothers, fathers and workers of different backgrounds bring the children. Nobody is shown as sad or as a better parent. No signs, names or flags.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, smooth } from '../../journey/kit.js';
import { car, clearAir, crowd, curvedHouse, lamps, noReeds, pane, park, spot, strip } from './parts.js';

const c = bend(4, 2, 5.1), W = 14, near = (s) => smooth(84, 68, Math.abs(s - 130)), SNOW = '#f4f8fd';
export default {
  len: 214, stop: 104, side: 1, view: { from: [-6.5, 6.2, 13], look: [13, 4.6, -14] }, tall: { from: [-4.6, 6.4, 13], look: [15.4, 2.2, -13] }, open: true, snow: true, hills: 0.5,
  c, w: () => W, hill: 5, rocks: 120, seed: 97, trees: 340, ever: 0.5, lamp: 0,
  clear: (x, s, side) => (side > 0 ? near(s) * smooth(60, 46, x - c(s) - W) : 0), raise: (dx, s, d) => (dx > 0 ? smooth(2, 9, d) * 0.9 * near(s) : 0),
  leaf: ['#dce4f0', '#c8d4e4'], spruce: '#3f6a6a',
  ground: ['#b8c8dc', '#f6f8fd', '#e6ecf8', '#aabccc'], grass: ['#c8b890', '#dfe6ee', '#b8a888'],
  water: ['#16385c', '#5a8cb0', '#ffeadc', '#92a4b4'], sky: ['#3f7cc8', '#a8cce8', '#ffe0cc'], sun: [-0.3, 0.17, '#ffeccc'], disc: 0.035,
  cloud: ['#fff4ea', '#b8c0dc'], cover: 0.68, range: '#90a8c8', shafts: 0.1, lift: '#54649a', light: ['#ffe8cc', 2.7, [-10, 8, 7]], fill: ['#d0e0fa', '#b0b8d0', 1.4], fog: '#e8e4ec',
  build,
};

function build(p) {
  clearAir(p); noReeds(p.r);
  const { r, scene, B, G, X, Y, drift, smoke } = p, at = spot(p), flat = Y(X(130, 16), 130);
  const sky = scene.children.find((o) => o.renderOrder === -9); if (sky) sky.material.uniforms.night.value = 0; // snow, but by day
  strip(p, 4.2, 2.2, '#cfd8e6', { s0: 62, s1: 200, up: 0.08 }); strip(p, 30, 5, '#8f98a8', { s0: 62, s1: 200 });

  /* the child care centre: one floor, big warm windows, coloured doors, snow on a flat roof */
  { const [x, , z] = at(133, 15), y = flat, L = 25, D = 9, brick = '#b8694c'; B.box(D, 3.8, L, brick, x + D / 2, y, z).box(D + 0.2, 0.7, L + 0.2, '#8a8f98', x + D / 2, y - 0.2, z).box(D + 0.7, 0.35, L + 0.7, '#4a7fa8', x + D / 2, y + 3.7, z).box(D + 0.5, 0.4, L + 0.5, SNOW, x + D / 2, y + 4.02, z); for (let i = 0; i < 9; i++) B.box(D + 0.04, 0.05, L + 0.04, dark(brick, 0.86), x + D / 2, y + 0.8 + i * 0.34, z);
    const paper = ['#e8423a', '#2f8fd0', '#3fae7a', '#f07fa8', '#ffc23d']; for (const [i, q] of [-10, -6.4, 3.4, 7, 10.5].entries()) { pane(B, 'x', x, y + 0.95, z + q, 2.6, 1.9, { trim: '#f8f4ea', lit: '#ffcf86', g: G }); for (let k = 0; k < 4; k++) B.box(0.1, 0.36, 0.36, paper[(i + k) % 5], x - 0.16, y + 1.1 + ((k * 7 + i) % 3) * 0.5, z + q - 0.95 + k * 0.62, { rx: k }); }
    for (const q of [-2.6, 2.6]) pane(B, 'z', x + D / 2 + q, y + 0.95, z + L / 2, 2.4, 1.9, { trim: '#f8f4ea', lit: '#ffcf86', g: G });
    B.box(0.2, 2.5, 2.8, '#f8f4ea', x, y, z - 1.5).box(0.26, 2.3, 1.15, '#ffc23d', x - 0.04, y, z - 2.15).box(0.26, 2.3, 1.15, '#2f8fd0', x - 0.04, y, z - 0.85); for (const q of [-2.15, -0.85]) G.box(0.3, 0.8, 0.6, '#ffdc9c', x - 0.04, y + 1.2, z + q, { boost: 1.3 }); B.box(2.6, 0.22, 4.2, '#4a7fa8', x - 1.2, y + 2.8, z - 1.5).box(2.6, 0.26, 4.2, SNOW, x - 1.2, y + 3.02, z - 1.5); for (const q of [-3.4, 0.4]) B.box(0.16, 2.8, 0.16, '#f8f4ea', x - 2.3, y, z + q); B.box(2.6, 0.12, 2.8, '#b8bcc4', x - 1.3, y + 0.02, z - 1.5); B.box(1, 1, 1, '#8a8f98', x + 5, y + 4.4, z + 5); smoke(x + 5, y + 5.6, z + 5, LITE ? 3 : 5, '#f4f6fa'); }

  /* the yard: low coloured fence, a slide with a small tower, swings, a snowman */
  { const cols = ['#e8423a', '#ffc23d', '#2f8fd0', '#3fae7a']; let n = 0; const post = (s, o) => { const [x, y, z] = at(s, o); B.box(0.12, 1.05, 0.3, cols[n++ % 4], x, y, z); }, step = LITE ? 0.9 : 0.6; for (let s = 105; s < 120; s += step) if (Math.abs(s - 112) > 1) post(s, 6.6); for (let o = 6.6; o < 14; o += step) { const [x, y, z] = at(105, o); B.box(0.3, 1.05, 0.12, cols[n++ % 4], x, y, z); }
    const [x, y, z] = at(116, 11.4); for (const a of [-0.8, 0.8]) for (const q of [-0.8, 0.8]) B.box(0.18, 3.4, 0.18, '#a4774a', x + a, y, z + q); B.box(1.9, 0.16, 1.9, '#c4965a', x, y + 1.7, z).at(new THREE.ConeGeometry(1.7, 1.1, 4), '#e8423a', x, y + 3.9, z, { ry: Math.PI / 4 }).at(new THREE.ConeGeometry(1.3, 0.8, 4), SNOW, x, y + 4.16, z, { ry: Math.PI / 4 }); for (const q of [-0.45, 0.45]) B.rod([x - 0.9, y + 2, z + q], [x - 4, y + 0.35, z + q], 0.07, '#ffc23d', 0.07, 4); B.quad([x - 0.9, y + 1.75, z + 0.45], [x - 4, y + 0.2, z + 0.45], [x - 4, y + 0.2, z - 0.45], [x - 0.9, y + 1.75, z - 0.45], '#ffd35e').quad([x - 0.9, y + 1.75, z - 0.45], [x - 4, y + 0.2, z - 0.45], [x - 4, y + 0.2, z + 0.45], [x - 0.9, y + 1.75, z + 0.45], '#d8a02e');
    const [u, v, w] = at(108.6, 11.6); for (const q of [-1.9, 1.9]) for (const a of [-1, 1]) B.rod([u + a, v, w + q], [u, v + 2.9, w + q], 0.08, '#2f8fd0', 0.08, 5); B.rod([u, v + 2.9, w - 1.9], [u, v + 2.9, w + 1.9], 0.08, '#2f8fd0', 0.08, 5); for (const q of [-0.8, 0.8]) { const m = new Bag().rod([0, 0, -0.25], [0, -2.1, -0.25], 0.025, '#4a5058', 0.025, 3).rod([0, 0, 0.25], [0, -2.1, 0.25], 0.025, '#4a5058', 0.025, 3).box(0.3, 0.07, 0.62, '#e8423a', 0, -2.15, 0).mesh(MAT.moving); m.position.set(u, v + 2.9, w + q); scene.add(m); r.updates.push((t) => { m.rotation.z = Math.sin(t * 1.5 + q * 2) * (q > 0 ? 0.35 : 0.08); }); }
    const [a, b, d] = at(112.6, 9.4); B.ball(0.62, SNOW, a, b + 0.5, d).ball(0.45, SNOW, a, b + 1.35, d).ball(0.31, SNOW, a, b + 1.98, d).rod([a - 0.28, b + 2, d + 0.06], [a - 0.62, b + 1.96, d + 0.16], 0.06, '#f4892e', 0.02, 5).at(new THREE.TorusGeometry(0.33, 0.09, 5, 12), '#e8423a', a, b + 1.7, d, { rx: Math.PI / 2 }).at(new THREE.CylinderGeometry(0.24, 0.26, 0.4, 9), '#2f8fd0', a, b + 2.4, d); for (const q of [-1, 1]) B.rod([a, b + 1.4, d + q * 0.35], [a - 0.1, b + 1.8, d + q * 1.05], 0.035, '#5a4030', 0.02, 4).ball(0.05, '#1a1418', a - 0.27, b + 2.08, d + q * 0.1); }

  /* houses with snow on the roofs, and parked cars */
  [[92, 22, '#e8dcc0', '#8a3f3a'], [156, 17, '#7f9fb4', '#f0ece0'], [169, 17.4, '#e4c8a4', '#3f6a5a'], [182, 16.6, '#b8705c', '#e8e4da'], [108, 40, '#c8d0c0', '#35558a'], [126, 41, '#e8dcc0', '#8a3f3a'], [146, 40, '#d8a890', '#3f6a5a']].forEach(([s, o, w, d], i) => { const m = curvedHouse(p, s, o, { wall: w, roof: '#eaf0fa', door: d, trim: '#ffffff', lit: i % 3 ? undefined : '#ffcf86', porch: i > 0 && i < 4 }); if (i < 4) smoke(m.position.x + 0.2, m.position.y + 7.6, m.position.z + 2, LITE ? 3 : 5, '#f4f6fa'); });
  for (const [k, q, s, o] of [['van', '#7a2f38', 101, 12.5], ['new', '#3f5f7f', 97, 12.8], ['new', '#4f7f5f', 150.5, 11.6]]) { const m = park(p, car(k, q), s, o), cap = new Bag().box(1.35, 0.14, k === 'van' ? 3 : 1.5, SNOW, 0, k === 'van' ? 1.78 : 1.54, k === 'van' ? 0.55 : 0.25).mesh(MAT.moving); m.add(cap); }
  lamps(p, [[88, 7.4], [126, 7.4], [152, 7.4], [176, 7.4]]);

  /* children in snowsuits on a rope, others at play, parents and workers */
  const suit = (skin, top, low, toque) => ({ skin, hair: '#2a1e1a', top, low, toque, shoes: '#3a4456' }), K = [['#e6b894', '#e8423a', '#35558a', '#ffc23d'], ['#6b4430', '#ffc23d', '#3fae7a', '#e8423a'], ['#d8b08a', '#2f8fd0', '#2f8fd0', '#f07fa8'], ['#e0ac84', '#f07fa8', '#7a4a8a', '#ffffff'], ['#a8704a', '#3fae7a', '#35405a', '#f4892e'], ['#c08a60', '#f4892e', '#4a5a7a', '#2f8fd0']], line = K.map((k, i) => [100.6 + i * 1.05, 5.2, suit(...k), 1.16]);
  const teacher = { skin: '#e0ac84', hair: '#8a5a34', top: '#7a4a8a', low: '#35405a', coat: '#f0ece0', style: 'long', toque: '#f0ece0' };
  crowd(p, [[99.2, 5, teacher], ...line, [107.2, 5.4, { skin: '#8a5a3c', hair: '#1a1418', top: '#2f7f6f', low: '#3a4456', coat: true, toque: '#ffc23d' }],
    [110.6, 8.4, suit(...K[3]), 1.2], [113.9, 8.8, suit(...K[1]), 1.12], [114.4, 11.2, suit(...K[0]), 1.15], [118, 8.6, suit(...K[4]), 1.2], [118.7, 9.8, { skin: '#d8b08a', hair: '#1a1620', top: '#4f8fa0', low: '#33405c', coat: true, style: 'long', toque: '#e8423a' }],
    [128.6, 11, { skin: '#e6b894', hair: '#4a3426', top: '#3f5f86', low: '#2a3040', coat: true, bag: '#5a4030' }], [129.5, 11.5, suit(...K[2]), 1.15], [133.4, 11.6, { skin: '#6b4430', hair: '#1a1418', top: '#c0453a', low: '#c0453a', legs: 'skirt', coat: '#f0d9a8', style: 'curly' }], [134.3, 12, suit(...K[5]), 1.12], [139, 9, { skin: '#c89468', hair: '#2a1e1a', top: '#8a6a4a', low: '#3a4456', coat: true, style: 'scarf' }], [140, 9.4, suit(...K[1]), 1.18]]);
  for (let i = 0; i < 7; i++) { const [x, y, z] = at(99.4 + i * 1.08, 5.2), [u, v, w] = at(100.48 + i * 1.08, 5.2); B.rod([x + 0.32, y + 0.55, z + 0.1], [u + 0.32, v + 0.55, w + 0.1], 0.035, '#e8423a', 0.035, 4); }
  drift(few(170, 0.5), { colours: ['#ffffff', '#f0f6ff'], size: 0.1, vel: [0.4, -0.7, 0.15], box: [48, 18, 46], sway: 1.3 });
}
