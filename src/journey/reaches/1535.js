/**
 * 1535, Stadacona, an autumn morning. What the picture rests on:
 * bark over bent poles, smoke holes and mats: Jesuit Relations, volumes 8 and 17 (the 1630s, about the Wendat, whose language was related);
 * corn, white whales, the French ship and the five words on the floating tiles: Cartier's account of 1535 and its word list.
 */
import { THREE, MAT } from '../view.js';
import { Bag, bend, cornStalk, floatingTiles, hull, longhouse, makeCanoe, mix, smooth } from '../kit.js';
import { WORDS } from '../../data/stops.js';

export default {
  len: 262,
  stop: 150,
  c: bend(9, 3, 0.4),
  w: (s) => mix(15, 10.5, smooth(0, 80, s)),
  wedge: (s) => Math.max(0, Math.min(16, (s - 224) * 0.42)),
  hill: 17,
  seed: 3,
  clear: (x, s, side) => (side > 0 ? smooth(34, 24, Math.abs(s - 172)) : 0),
  trees: 640,
  leaf: ['#e5502d', '#f08a2c', '#ffc23d', '#c93a2a', '#e8a13a', '#6f8f3c', '#d9682a'],
  spruce: '#2c6350',
  ever: 0.34,
  ground: ['#cfa765', '#93a045', '#bd8a3c', '#7d5a38'],
  grass: ['#b3b04a', '#8f9a3e', '#cfae52', '#a8793a'],
  water: ['#0a4a63', '#1f86a0', '#ffd9a0', '#a08a55'],
  sky: ['#1c62ad', '#58b2dc', '#ffcf94'],
  sun: [-0.2, 0.17, '#ffe9b0'],
  disc: 0.034,
  cloud: ['#fff6e4', '#86a6cf'],
  cover: 0.6,
  range: '#3f6f96',
  shafts: 0.2,
  lift: '#3a5a8a',
  light: ['#ffe0a8', 3, [-9, 12, 7]],
  fill: ['#b7dcef', '#a5743f', 1.55],
  fog: '#ffd9a6',
  lamp: 0,
  side: 1,
  view: { from: [-4.5, 5.6, 9.5], look: [9, 1.6, -15] },
  build,
};
function build({ r, R, scene, rand, B, X, Y, folk, smoke, fire, inst, drift }) {
  /* bark-covered longhouses: bent-pole frame, overlapping sheets, poles outside to hold them down */
  const house = (s, off, len, ry) => longhouse({ X, Y, rand, scene, smoke }, s, off, len, ry);
  house(160, 9, 9, -0.9);
  house(170, 14, 11, -1.15);
  house(181, 10, 9, -1.3);
  house(168, 25, 10, -0.8);
  house(184, 23, 9, -1.1);
  fire(163, 4.6);
  /* a drying rack with corn, and baskets */
  {
    const x = X(156.5, 5),
      y = Y(x, 156.5);
    for (const q of [-1.4, 1.4])
      B.rod([x + q, y, -157], [x + q, y + 2, -156.5], 0.06, '#5f3d28').rod([x + q, y, -156], [x + q, y + 2, -156.5], 0.06, '#5f3d28');
    B.rod([x - 1.7, y + 1.95, -156.5], [x + 1.7, y + 1.95, -156.5], 0.05, '#6b4630');
    for (let i = 0; i < 14; i++) B.ball(0.09, ['#ffc23d', '#e8a13a', '#c93a2a'][i % 3], x - 1.4 + i * 0.21, y + 1.62, -156.5, [0.9, 2.4, 0.9]);
    for (const [q, w] of [
      [2.4, 0.34],
      [3, 0.26],
    ])
      B.at(new THREE.CylinderGeometry(w, w * 0.75, w * 1.4, 9), '#c2965c', x + q, y + w * 0.7, -156).at(
        new THREE.TorusGeometry(w, 0.04, 5, 10),
        '#7a4a29',
        x + q,
        y + w * 1.4,
        -156,
        { rx: Math.PI / 2 },
      );
  }
  const tops = ['#c2965c', '#a4693a', '#d8b27a', '#b5814a'];
  [
    [161.5, 3.4],
    [164.6, 3.6],
    [163.4, 6.6],
    [158, 6.2],
    [171, 6],
    [175, 5],
    [155.2, 3.2],
    [178, 4.6],
    [166.5, 9],
  ].forEach(([s, o], i) =>
    folk(
      s,
      o,
      { top: tops[i % 4], low: '#8c5a34', long: i % 3 === 1, pose: i === 0 || i === 6 ? 1 : 0, trim: i % 2 ? '#f0d9a8' : '#c93a2a' },
      i === 6 ? 1.35 : 1.85,
    ),
  );
  const corn = [];
  for (let i = 0; i < 14; i++) for (let j = 0; j < 9; j++) corn.push([187 + i * 1.15 + rand() * 0.3, 6.5 + j * 1.25 + rand() * 0.3]);
  const stalk = cornStalk();
  inst(stalk, MAT.grass, corn, (o, [s, f], c, i) => {
    const x = X(s, f);
    o.position.set(x, Y(x, s), -s);
    o.scale.setScalar(0.9 + (i % 5) * 0.07);
    c.set(['#c9b24a', '#a8a044', '#d9c05a'][i % 3]);
  });
  for (const [s, f, a] of [
    [156, 0.5, 1.1],
    [159, 0.8, 1.25],
    [167, 0.6, 1.0],
  ]) {
    const c = makeCanoe('#d2ab78', false);
    c.position.set(X(s, f), Y(X(s, f), s) + 0.1, -s);
    c.rotation.set(0, a, 0.05);
    scene.add(c);
  }
  /* Cartier's ship at anchor */
  const ship = new THREE.Group(),
    b = new Bag();
  hull(b, { len: 13, w: 2.2, h: 2.1, lift: 1.9, n: 26, colour: '#7a4a2c', inside: '#a4774a', stripe: '#c8963c', full: 3.4, planks: 1 });
  b.box(3.5, 0.12, 8.4, '#a4774a', 0, 1.5, 0)
    .box(3.1, 1.3, 2.7, '#8c5a34', 0, 1.7, 4.4)
    .box(3.3, 0.16, 2.9, '#c8963c', 0, 3, 4.4)
    .box(2.4, 0.9, 1.9, '#8c5a34', 0, 1.8, -4.6)
    .box(2.6, 0.16, 2.1, '#c8963c', 0, 2.7, -4.6);
  for (let i = 0; i < 6; i++) for (const q of [-1.5, 1.5]) b.box(0.1, 0.5, 0.1, '#5a3524', q, 3.1, 3.2 + i * 0.48);
  for (const q of [-1.56, 1.56]) for (const z of [3.7, 4.6, 5.3]) b.box(0.06, 0.45, 0.4, '#2a2030', q, 2.1, z);
  for (const [z, h] of [
    [-3, 9],
    [0.5, 11.5],
    [4, 7.5],
  ]) {
    b.rod([0, 1, z], [0, h, z], 0.17, '#5a3524', 0.08);
    for (const [y, w] of [
      [0.62, 0.32],
      [0.88, 0.2],
    ])
      if (h > 8 || y < 0.7) {
        const l = h * w;
        b.rod([-l, h * y, z], [l, h * y, z], 0.08, '#5a3524');
        for (let i = 0; i < 9; i++)
          b.ball(0.24, i % 2 ? '#fff6e2' : '#e8dcc0', -l * 0.85 + (i / 8) * l * 1.7, h * y - 0.18 - (i % 2) * 0.05, z, [1.5, 0.8, 1]);
      }
    for (const q of [-1, 1]) for (let i = -1; i <= 1; i++) b.rod([q * 1.9, 2.1, z + i * 0.6], [0, h * 0.86, z], 0.022, '#33201c', 0.022, 4);
    b.at(new THREE.CylinderGeometry(0.42, 0.3, 0.45, 9), '#7a4a29', 0, h * 0.87, z).at(
      new THREE.BoxGeometry(1.5, 0.42, 0.04),
      '#f7f0e0',
      0.8,
      h + 0.1,
      z,
    );
  }
  b.rod([0, 2.8, -5.8], [0, 4.6, -9], 0.11, '#5a3524', 0.06)
    .rod([0, 4.6, -9], [0, 8.4, -3], 0.02, '#33201c', 0.02, 4)
    .rod([0, 9, -3], [0, 11, 0.5], 0.02, '#33201c', 0.02, 4);
  ship.add(b.mesh(MAT.moving));
  const SHIP = 89; // passed before the question: the three answers need the whole river
  ship.position.set(X(SHIP, -1) + 4.6, -0.7, -SHIP);
  ship.rotation.y = 0.35;
  scene.add(ship);
  r.updates.push((t) => {
    ship.position.y = -0.7 + Math.sin(t * 0.8) * 0.1;
    ship.rotation.z = Math.sin(t * 0.6) * 0.022;
  });
  /* white whales, geese, falling leaves */
  const wh = [0, 1, 2].map((i) => {
    const q = new Bag();
    q.ball(1, '#f3f7fa', 0, 0, 0, [0.62, 0.56, 1.9])
      .ball(0.5, '#fbfdff', 0, 0.12, -1.55, [0.85, 0.85, 0.8])
      .at(new THREE.ConeGeometry(0.3, 0.8, 5), '#dfe8ee', 0, 0, 2, { rx: Math.PI / 2, s: [2.8, 1, 0.35] })
      .ball(0.04, '#22304a', 0.4, 0.16, -1.75)
      .ball(0.04, '#22304a', -0.4, 0.16, -1.75);
    const m = q.mesh(MAT.moving);
    scene.add(m);
    return { m, i };
  });
  r.updates.push((t) =>
    wh.forEach(({ m, i }) => {
      const f = (t * 0.12 + i * 0.3) % 1,
        s = 26 + i * 9 + f * 11;
      m.position.set(r.c(s) + [-5.5, 6, -7.5][i], Math.sin(f * Math.PI * 2) * 0.9 - 0.52, -s);
      m.rotation.x = Math.cos(f * Math.PI * 2) * 0.42;
    }),
  );
  const geese = Array.from({ length: 11 }, (_, i) => {
    const g = new THREE.Group(),
      b = new Bag();
    b.ball(0.24, '#7a665c', 0, 0, 0, [0.9, 0.85, 2.5])
      .rod([0, 0.04, -0.45], [0, 0.14, -1.1], 0.09, '#1f1820', 0.07)
      .ball(0.11, '#1f1820', 0, 0.16, -1.15, [0.9, 0.9, 1.4])
      .ball(0.08, '#f4f0e8', 0, 0.12, -1.08)
      .box(0.34, 0.06, 0.4, '#f4f0e8', 0, 0, 0.6);
    g.add(b.mesh(MAT.moving));
    const wing = [-1, 1].map((q) => {
      const h = new THREE.Group();
      const w = new Bag();
      w.quad([0, 0, -0.3], [q * 0.95, 0.05, -0.22], [q * 0.95, 0.05, 0.22], [0, 0, 0.34], '#8a766a').quad(
        [q * 0.95, 0.05, -0.22],
        [q * 1.75, 0, 0.12],
        [q * 1.65, 0, 0.32],
        [q * 0.95, 0.05, 0.22],
        '#4a3c3a',
      );
      h.add(w.mesh(MAT.moving));
      h.userData.q = q;
      g.add(h);
      return h;
    });
    scene.add(g);
    return { g, wing, i };
  });
  r.updates.push((t, cam) =>
    geese.forEach(({ g, wing, i }) => {
      const k = Math.ceil(i / 2) * (i % 2 ? 1 : -1);
      g.position.set(-46 + ((t * 5 + 22) % 120) + -Math.abs(k) * 1.8, 17 + Math.sin(t + i) * 0.3, cam.z - 46 + k * 1.7);
      g.rotation.y = -Math.PI / 2;
      for (const w of wing) w.rotation.z = (Math.sin(t * 6.5 + i) * 0.55 + 0.1) * w.userData.q;
    }),
  );
  drift(150, { colours: ['#e5502d', '#ffb02e', '#f08a2c', '#ffd34d'], size: 0.2, vel: [1.3, -0.95, 0.3], box: [50, 18, 48] });
  r.tiles = floatingTiles(r, WORDS);
}
