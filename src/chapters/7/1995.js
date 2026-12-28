/**
 * 30 October 1995, a village on the south shore of the St. Lawrence in Quebec, late in the day. It is not one real village. What the picture rests on:
 * - people waited in line at a church in Montreal to vote that day: photo caption, CTV News, "Looking back on the 1995 Quebec referendum";
 * - houses with roofs that curve out over the walls, on the south shore: Parks Canada, "Chapais House"; metal roofs: Conseil du patrimoine religieux du Québec, "Roof";
 * - thousands of greater snow geese rest along this shore in autumn: Canadian Wildlife Service, "Montmagny Migratory Bird Sanctuary" and "Cap Tourmente".
 * No signs, flags, posters or colours of either side, and nobody's face shows a side: the two neighbours at the fence only talk. No source gives the weather here that day; clear light is a choice.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { bend, dark, few, gable, smooth } from '../../journey/kit.js';
import { railFence } from '../../journey/settle.js';
import { archPane, car, clearAir, crowd, curvedHouse, lamps, pane, park, spot, streetTrees, strip, traffic } from './parts.js';

const c = bend(5, 2, 2.2), W = 22, near = (s) => smooth(84, 70, Math.abs(s - 130));
export default {
  len: 222, stop: 104, side: 1, view: { from: [-6.5, 6.4, 13], look: [16, 5.4, -15] }, tall: { from: [-4.6, 6.4, 13], look: [20.4, 5.2, -14] }, open: true, hills: 0.7,
  c, w: () => W, hill: 4, rocks: 150, seed: 95, trees: 300, ever: 0.3, lamp: 0,
  clear: (x, s, side) => (side > 0 ? near(s) * smooth(64, 50, x - c(s) - W) : 0), raise: (dx, s, d) => (dx > 0 ? smooth(5, 16, d) * 1.3 * near(s) : 0),
  leaf: ['#d8a03a', '#b8803a', '#c0682e', '#e0b84a', '#a87a48'], spruce: '#2a5046',
  ground: ['#a8926c', '#b0a24e', '#c8ac58', '#8a7a48'], grass: ['#c8b05a', '#b0a04e', '#d8c070', '#a08a4c'],
  water: ['#1c3c5c', '#5a84a0', '#ffd8a0', '#a08a68'], sky: ['#2f62b0', '#90b8d8', '#ffd494'], sun: [-0.4, 0.12, '#ffd48a'], disc: 0.045,
  cloud: ['#ffe4bc', '#a08cb0'], cover: 0.66, range: '#66789c', shafts: 0.2, lift: '#5a5078', light: ['#ffd292', 3.2, [-10, 6.5, 6]], fill: ['#c4d0ea', '#98805c', 1.5], fog: '#f4d4ac',
  build,
};

function build(p) {
  clearAir(p);
  const { r, B, X, Y, inst, rand, scene, drift, smoke } = p, at = spot(p);

  /* the road, paths, cars of the time */
  strip(p, 14, 5, '#6a6a70', { s0: 58, s1: 200 }); strip(p, 16.4, 0.16, '#e8d070', { s0: 58, s1: 200, up: 0.1 }); strip(p, 19.4, 1.3, '#c4beb2', { s0: 58, s1: 200, up: 0.12 });
  [['new', '#7a2f38', 98], ['van', '#4a6a7a', 154], ['new', '#dfe0dc', 161], ['new', '#3f5f4f', 168]].forEach(([k, a, s]) => park(p, car(k, a), s, 18.2)); traffic(p, [[car('new', '#c9ccd2'), 15.3, 40, 1]], { from: 62, to: 196, speed: 3.4 });

  /* the church: grey stone, a silver steeple */
  { const [x, y0, z] = at(147, 33), y = y0 - 0.2, st = '#b4aea4', pale = '#e4ddd0', tin = '#cfd8de'; B.box(20, 7, 11, st, x + 12, y, z).at(gable(12.2, 6.4, 20.6), tin, x + 12, y + 6.9, z, { ry: Math.PI / 2 }); for (let i = 0; i < 8; i++) for (const q of [-1, 1]) B.rod([x + 2.4 + i * 2.7, y + 7, z + q * 6.1], [x + 2.4 + i * 2.7, y + 13.3, z], 0.06, dark(tin, 0.82), 0.06, 3); for (let i = 0; i < 4; i++) { const k = x + 5.6 + i * 4.4; B.box(1.5, 3.2, 0.2, '#4a5e78', k, y + 2, z + 5.55).at(new THREE.CylinderGeometry(0.75, 0.75, 0.2, 12), '#4a5e78', k, y + 5.2, z + 5.55, { rx: Math.PI / 2 }); }
    B.at(gable(11, 5.9, 0.5), st, x + 2, y + 6.9, z, { ry: Math.PI / 2 }); B.box(4.6, 13.4, 4.6, st, x + 1.4, y, z).box(5, 0.4, 5, pale, x + 1.4, y + 7.2, z).box(5.1, 0.5, 5.1, pale, x + 1.4, y + 13.2, z); archPane(B, x - 0.95, y + 0.4, z, 2, 2.3, { trim: pale, glass: '#6a3a30', bars: 1 }); archPane(B, x - 0.95, y + 8.6, z, 1.5, 2.2, { trim: pale, glass: '#4a5e78', bars: 1 }); for (const q of [-3.7, 3.7]) archPane(B, x + 1.72, y + 2.2, z + q, 1.2, 2.2, { trim: pale, glass: '#4a5e78', bars: 1 }); B.box(1.4, 2.4, 0.2, '#4a5e78', x + 1.4, y + 8.8, z + 2.35);
    for (const a of [-1, 1]) for (const b of [-1, 1]) B.box(0.5, 3, 0.5, pale, x + 1.4 + a * 1.5, y + 13.6, z + b * 1.5); B.box(2.2, 3, 2.2, '#5a5248', x + 1.4, y + 13.6, z).box(4, 0.4, 4, tin, x + 1.4, y + 16.5, z).at(new THREE.CylinderGeometry(1.1, 2.3, 1.7, 8), tin, x + 1.4, y + 17.7, z).at(new THREE.ConeGeometry(1.15, 9, 8), tin, x + 1.4, y + 23, z).rod([x + 1.4, y + 27, z], [x + 1.4, y + 29.4, z], 0.08, '#8a929a', 0.08, 4).rod([x + 1.4, y + 28.6, z - 0.6], [x + 1.4, y + 28.6, z + 0.6], 0.07, '#8a929a', 0.07, 4); for (let i = 0; i < 4; i++) B.box(0.7, 0.16 * (4 - i), 4.4, '#c4beb2', x - 1.3 - i * 0.6, y + 0.1, z); }

  /* the hall where people vote: a plain wooden building with its door open */
  { const [x, y0, z] = at(130, 25), y = y0 - 0.1, w = '#e8e0cc', rf = '#5f7a72'; B.box(9, 4, 11, w, x + 4.5, y + 0.3, z).box(9.3, 0.6, 11.3, '#9a948a', x + 4.5, y - 0.1, z).at(gable(12.4, 3.4, 10.2), rf, x + 4.5, y + 4.2, z, { ry: Math.PI / 2 }).at(gable(10.6, 2.8, 10.3), dark(w, 1.02), x + 4.5, y + 4.2, z, { ry: Math.PI / 2 }); for (let i = 0; i < 10; i++) B.box(9.05, 0.05, 11.05, dark(w, 0.88), x + 4.5, y + 0.7 + i * 0.36, z); for (const q of [-3.8, 3.8]) pane(B, 'x', x, y + 1.4, z + q, 1.5, 1.7, { trim: '#ffffff', glass: '#4a6a86', lit: '#ffcf86', g: p.G }); for (const q of [-2.6, 0, 2.6]) pane(B, 'z', x + 4.5 + q, y + 1.4, z + 5.5, 1.2, 1.7, { trim: '#ffffff', lit: '#ffcf86', g: p.G }); pane(B, 'x', x, y + 4.8, z, 1.1, 1.1, { trim: '#ffffff' });
    p.G.box(0.12, 2.3, 1.7, '#ffd896', x - 0.02, y + 0.4, z, { boost: 1.4 }); B.box(0.16, 2.6, 0.18, '#ffffff', x - 0.04, y + 0.3, z - 0.95).box(0.16, 2.6, 0.18, '#ffffff', x - 0.04, y + 0.3, z + 0.95).box(0.16, 0.2, 2.1, '#ffffff', x - 0.04, y + 2.8, z).box(0.95, 2.25, 0.1, '#5a4a3c', x - 0.5, y + 0.4, z - 0.95).box(0.95, 2.25, 0.1, '#5a4a3c', x - 0.5, y + 0.4, z + 0.95); for (let i = 0; i < 2; i++) B.box(0.7, 0.2 * (2 - i), 2.8, '#c4beb2', x - 0.35 - i * 0.6, y, z); }

  /* houses with curved roofs */
  [[82, 24, { wall: '#f4f0e6', roof: '#a33d34' }], [94.5, 25, { wall: '#e8d49a', roof: '#4f6a72', door: '#7a3a34' }], [112, 25, { wall: '#f4f0e6', roof: '#4a7a62', door: '#a33d34' }], [164, 25, { wall: '#c8d8dc', roof: '#8a4038', door: '#2f5f4f' }], [175.5, 24.5, { wall: '#f4f0e6', roof: '#6a6e78' }], [187, 25, { wall: '#d8a88a', roof: '#4a5a62' }]].forEach(([s, o, q], i) => { curvedHouse(p, s, o + 3, { ...q, lit: i % 2 ? undefined : '#ffc878' }); if (i % 3 !== 1) { const [x, y, z] = at(s, o + 3); smoke(x + 0.2, y + 7.6, z + 2.2, LITE ? 3 : 4, '#f0e2d4'); } });

  /* two neighbours at a fence, pumpkins, wood for the winter */
  railFence(p, [[118.6, 21], [118.6, 25], [118.6, 30]], '#f0ece2'); railFence(p, [[105.4, 21], [118.6, 21]], '#f0ece2');
  for (const [s, o] of [[108.4, 22.4], [109.2, 22.8], [97, 22.6], [115.4, 22.3]]) { const [x, y, z] = at(s, o); B.ball(0.34, '#e0782a', x, y + 0.24, z, [1.15, 0.85, 1.15]).rod([x, y + 0.5, z], [x + 0.05, y + 0.68, z], 0.05, '#5a7a3a', 0.04, 4); }

  /* the shore: grass, a path, a boat drawn up, the geese */
  strip(p, 8.6, 1.2, '#b8a888', { s0: 60, s1: 196 });
  { const birds = []; for (let i = 0; i < few(120, 0.55); i++) { const k = i % 3, s0 = [113, 126, 144][k], s = s0 + (rand() - 0.5) * 13, o = 0.4 + rand() * 5.6; birds.push([s, o, rand(), rand() < 0.55]); }
    const put = (geo, mat, f, hue) => inst(geo, mat, birds, (o, [s, off, a, down], k) => { const [x, y, z] = at(s, off), t = a * 6.283; f(o, x, Math.max(y, 0.02), z, t, down); k.set(hue); }, { shadow: hue === '#ffffff', reach: 86 });
    const ball = new THREE.SphereGeometry(1, LITE ? 6 : 8, LITE ? 4 : 6), rod = new THREE.CylinderGeometry(0.045, 0.06, 1, 5), part = (dx, dy, w, h, l) => (o, x, y, z, t) => { o.position.set(x + Math.sin(t) * dx, y + dy, z + Math.cos(t) * dx); o.rotation.set(0, t, 0); o.scale.set(w, h, l); };
    put(ball, MAT.rock, part(0, 0.42, 0.18, 0.17, 0.36), '#ffffff'); put(ball, MAT.rock, part(-0.36, 0.45, 0.09, 0.08, 0.17), '#2a2a30');
    put(rod, MAT.rock, (o, x, y, z, t, down) => { o.position.set(x + Math.sin(t) * (down ? 0.42 : 0.34), y + (down ? 0.33 : 0.64), z + Math.cos(t) * (down ? 0.42 : 0.34)); o.rotation.set(down ? 2.3 : 0.25, t, 0, 'YXZ'); o.scale.set(1, 0.42, 1); }, '#fffefa'); put(ball, MAT.rock, (o, x, y, z, t, down) => { o.position.set(x + Math.sin(t) * (down ? 0.6 : 0.44), y + (down ? 0.17 : 0.86), z + Math.cos(t) * (down ? 0.6 : 0.44)); o.rotation.set(0, t, 0); o.scale.set(0.07, 0.07, 0.12); }, '#f0b890'); put(rod, MAT.rock, (o, x, y, z) => { o.position.set(x, y + 0.14, z); o.rotation.set(0, 0, 0); o.scale.set(0.7, 0.3, 0.7); }, '#d88a5a'); }
  /* a line of geese in the air, slowly crossing */
  { const n = LITE ? 11 : 17, g = new THREE.BufferGeometry(), a = new Float32Array(n * 18), col = new Float32Array(n * 18), W1 = new THREE.Color('#ffffff').multiplyScalar(1.1), K1 = new THREE.Color('#3a3a44'); for (let i = 0; i < n; i++) for (let k = 0; k < 6; k++) { const q = k % 3 === 2 ? K1 : W1; col.set([q.r, q.g, q.b], (i * 6 + k) * 3); } g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })); m.frustumCulled = false; scene.add(m);
    r.updates.push((t, cam) => { const k = (t * 0.02 + 0.25) % 1, x = cam.x - 46 + k * 100, y = 19 + k * 4, z = cam.z - 62; for (let i = 0; i < n; i++) { const q = i - (n - 1) * 0.35, X1 = x - Math.abs(q) * 1.9, Y1 = y + Math.sin(i * 2.1 + t) * 0.25, Z1 = z + q * 2.1, f = Math.sin(t * 7 + i) * 0.75; a.set([X1 + 0.75, Y1, Z1, X1 - 0.6, Y1, Z1, X1 - 0.15, Y1 + f, Z1 - 1.35, X1 + 0.75, Y1, Z1, X1 - 0.6, Y1, Z1, X1 - 0.15, Y1 + f, Z1 + 1.35], i * 18); } g.attributes.position.needsUpdate = true; }); }

  const hues = ['#d8a03a', '#c0682e', '#e0b84a']; streetTrees(p, [[77, 22, 5.6], [88.6, 28, 6], [101, 34, 6.4], [121.4, 31, 6], [139, 24.6, 4.8], [156.5, 22.4, 5], [169.6, 28, 6], [181, 22, 5.4]].map(([s, o, h], i) => [s, o, h, hues[i % 3]])); lamps(p, [[90, 13.4], [112, 13.4], [134, 13.4], [156, 13.4]], '#ffe2a8', 4.8);

  crowd(p, [
    /* the line at the hall */
    ...[[130.6, 23.4], [131.2, 22.4], [132.2, 21.7], [133.4, 21.4], [134.6, 21.6], [135.8, 21.3], [137, 21.6], [138.2, 21.3], [139.4, 21.6]].map(([s, o], i) => [s, o, [
      { skin: '#e0ac84', hair: '#4a3426', top: '#4a5a72', low: '#33405c' }, { skin: '#e6b894', hair: '#d9d2c8', top: '#8a5a63', low: '#5a5060', coat: true, style: 'bun' }, { skin: '#d8a27a', hair: '#1f1820', top: '#5f7a5a', low: '#3a4456', cap: '#3a4456' }, { skin: '#6b4430', hair: '#1a1418', top: '#c8a24a', low: '#33384a', style: 'curly' }, { skin: '#e0ac84', hair: '#a8683a', top: '#7a6a9a', low: '#35558a', style: 'long' }, { skin: '#c89468', hair: '#241a1a', top: '#9a5a42', low: '#3f3f48' }, { skin: '#e6b894', hair: '#c8c4c0', top: '#6a6a5a', low: '#4a4a52', coat: true, hat: '#4a4238' }, { skin: '#d8b08a', hair: '#1a1620', top: '#4f8f8a', low: '#33405c', style: 'long' }, { skin: '#e0ac84', hair: '#5a3a26', top: '#8a4a5a', low: '#35558a' }][i]]),
    /* the two neighbours, on either side of the fence */
    [119.5, 21.8, { skin: '#e0ac84', hair: '#7a4a2a', top: '#6a8a6a', low: '#4a4a5a' }], [117.7, 21.8, { skin: '#d8a27a', hair: '#3a2620', top: '#b08a5a', low: '#35558a', style: 'long' }],
    [107.4, 9, { skin: '#e6b894', hair: '#c98a40', top: '#d8783a', low: '#33405c', style: 'long' }], [108.4, 9.4, { skin: '#e6b894', hair: '#c98a40', top: '#4a7a9a', low: '#4a4a5a', toque: '#e8e4d8' }, 1.2], [122, 9, { skin: '#a8704a', hair: '#1f1820', top: '#5a5a7a', low: '#3a3a44', coat: true }],
  ]);
  drift(few(34), { colours: ['#e0b84a', '#c0682e'], size: 0.12, vel: [0.8, -0.45, 0.2], box: [48, 14, 46], sway: 2 });
}
