/**
 * Today: a river town on a clear spring day. It is not a real town and the page says so. What the picture rests on:
 * ordinary things of the present, houses, a school with its yellow bus and a flag, a footpath, a road bridge.
 * No ceremony, dance, regalia or writing in an Indigenous language is drawn, and nobody is marked as belonging to any group:
 * the cards say that people described themselves in a census, so the picture does not decide it for them.
 */
import { THREE, MAT, LITE } from '../view.js';
import { Bag, ICON, bend, dark, few, gable, hull, makeCanoe, smooth, tex } from '../kit.js';

const FLAT = 1.16; // height of the cleared bank, five metres and more from the water

export default {
  len: 210, stop: 108, side: 1, view: { from: [-5.5, 6.4, 12], look: [14, 4.2, -13] },
  c: bend(6, 2, 3.2), w: () => 12, hill: 12, seed: 34, trees: 430, ever: 0.22, lamp: 0,
  clear: (x, s, side) => (side > 0 ? smooth(70, 58, Math.abs(s - 122)) : smooth(1, 0, Math.abs(s - 150) / 40)),
  leaf: ['#8fc653', '#aed865', '#6fb04a', '#f3b9cb', '#c4e07a', '#7fbf5a', '#f7d3dd'], spruce: '#2f7a5a',
  ground: ['#cdb58a', '#7db84f', '#93c95a', '#6f9a4a'], grass: ['#8fcf55', '#a9d868', '#6fb04a', '#c9dc7a'],
  water: ['#0b4a72', '#2590b8', '#c4e6f0', '#93a57a'], sky: ['#1a63c4', '#4fabe8', '#bfe3f0'], sun: [0.26, 0.34, '#fff6d8'], disc: 0.03,
  cloud: ['#ffffff', '#a8c4de'], cover: 0.66, range: '#4f86a0', shafts: 0.12, lift: '#3a5a8a', light: ['#fff2d4', 3, [-8, 13, 7]], fill: ['#cfe8f8', '#88a05a', 1.6], fog: '#bcdfec',
  build,
};

function build({ r, scene, rand, B, X, Y, folk, inst, drift }) {
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };

  /* a footpath and a road that follow the river */
  const ribbon = (off, wide, y, colour, s0 = 56, s1 = 188, step = 2) => { for (let s = s0; s < s1; s += step) { const a = X(s, off), b = X(s + step, off); B.quad([a, y, -s], [a + wide, y, -s], [b + wide, y, -s - step], [b, y, -s - step], colour); } };
  ribbon(5.2, 1.7, FLAT + 0.05, '#dccfb4'); ribbon(10, 6, FLAT + 0.05, '#5f6672'); ribbon(9.5, 0.5, FLAT + 0.12, '#c9ccd2'); ribbon(16, 1.3, FLAT + 0.1, '#c9ccd2');
  for (let s = 58; s < 186; s += 4) { const a = X(s, 12.9), b = X(s + 2, 12.9); B.quad([a, FLAT + 0.08, -s], [a + 0.18, FLAT + 0.08, -s], [b + 0.18, FLAT + 0.08, -s - 2], [b, FLAT + 0.08, -s - 2], '#f4d35e'); }

  const faceWindow = (x, y, z, w = 1, h = 1.1, trim = '#ffffff') => B.box(0.12, h + 0.22, w + 0.22, trim, x, y - 0.11, z).box(0.14, h, w, '#4f7ea6', x - 0.02, y, z).box(0.16, h * 0.32, w * 0.5, '#a9d3ec', x - 0.02, y + h * 0.6, z + w * 0.2).box(0.17, h, 0.06, trim, x - 0.03, y, z);

  /* houses: doors and porches towards the river */
  const house = (s, off, wall, roof, door) => { const [x, y0, z] = at(s, off), y = y0 - 0.1, w = 6.4, d = 5.6, h = 3.1, f = x - d / 2;
    B.box(d, h, w, wall, x, y, z); for (let i = 0; i < 8; i++) B.box(d + 0.05, 0.05, w + 0.05, dark(wall, 0.88), x, y + 0.3 + i * 0.36, z);
    B.at(gable(w + 0.8, 2.7, d + 0.8), roof, x, y + h, z, { ry: Math.PI / 2 }).at(gable(w - 0.6, 2.1, d + 0.86), dark(wall, 1.06), x, y + h, z, { ry: Math.PI / 2 });
    B.box(0.7, 1.7, 0.7, '#a0604a', x + 1.2, y + h + 1.2, z - 1.5).box(0.84, 0.14, 0.84, '#d9d2c4', x + 1.2, y + h + 2.9, z - 1.5);
    B.box(0.12, 2.05, 1.05, '#ffffff', f - 0.02, y + 0.15, z).box(0.14, 1.9, 0.86, door, f - 0.05, y + 0.18, z); faceWindow(f, y + 1.05, z - 2); faceWindow(f, y + 1.05, z + 2); faceWindow(f, y + h + 0.6, z, 0.9, 0.9);
    B.box(1.7, 0.2, 3, '#e6ddcc', f - 0.8, y, z).box(1.9, 0.14, 3.2, roof, f - 0.85, y + 2.5, z); for (const q of [-1.4, 1.4]) B.box(0.14, 2.3, 0.14, '#ffffff', f - 1.5, y + 0.2, z + q); ribbonWalk(f - 1.6, X(s, 17.3), y0, z); };
  const ribbonWalk = (a, b, y, z) => B.quad([b, y + 0.06, z + 0.5], [a, y + 0.06, z + 0.5], [a, y + 0.06, z - 0.5], [b, y + 0.06, z - 0.5], '#dcd6c8');
  [[74, '#c9573f', '#4a4f5c', '#f2efe6'], [84, '#e9d9a8', '#6b4a44', '#2f6fa8'], [94, '#6f9fc0', '#454a58', '#ffc23d'], [104, '#f1ece0', '#5a6470', '#c92a24'], [152, '#8fb58a', '#54484a', '#f1ece0'], [162, '#d98a5b', '#4a4f5c', '#24466e'], [172, '#f1ece0', '#6b4a44', '#3f7f5f']].forEach(([s, a, b, c]) => house(s, 23, a, b, c));

  /* the school: long, brick, two floors of wide windows, a flag and a yellow bus */
  { const [x, y0, z] = at(129, 25), y = y0 - 0.1, len = 24, d = 9, f = x - d / 2, brick = '#b8654a', pale = '#efe5d2';
    B.box(d, 6.6, len, brick, x, y, z).box(d + 0.3, 0.5, len + 0.3, pale, x, y + 6.5, z).box(d + 0.1, 0.3, len + 0.1, pale, x, y + 3.2, z).box(d + 0.1, 0.5, len + 0.1, '#8d8f96', x, y, z);
    for (let i = 0; i < 90; i++) B.box(0.04, 0.16, 0.44, rand() < 0.5 ? '#a4563e' : '#cb7a5e', f - 0.01, y + 0.6 + rand() * 5.6, z + (rand() - 0.5) * (len - 0.6));
    for (const row of [1.05, 4.2]) for (let q = -10; q <= 10; q += 2.5) if (row > 2 || Math.abs(q) > 2.4) faceWindow(f - 0.02, y + row, z + q, 1.9, 1.7, pale);
    B.box(0.5, 7.6, 5, '#d9d2c4', f - 0.15, y, z).box(0.2, 2.5, 3.2, '#3d5f7f', f - 0.45, y + 0.25, z).box(0.24, 2.5, 0.1, pale, f - 0.5, y + 0.25, z).box(2.4, 0.25, 4.6, '#2f6fa8', f - 1.4, y + 2.9, z); for (const q of [-2, 2]) B.box(0.2, 2.9, 0.2, pale, f - 2.4, y, z + q); faceWindow(f - 0.4, y + 4.3, z, 2.8, 1.6, pale);
    ribbonWalk(f - 0.4, X(129, 17.3), y0, z);
    const px = f - 2.6, pz = z + 6.5, top = y + 9; B.rod([px, y, pz], [px, top, pz], 0.08, '#dfe4ea', 0.05).ball(0.13, '#e0b04a', px, top, pz);
    const g = new THREE.PlaneGeometry(3.4, 1.83, 12, 3); g.translate(1.7, 0, 0); const cloth = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex(ICON.flag()), side: THREE.DoubleSide })); cloth.position.set(px, top - 1.05, pz); cloth.castShadow = true; scene.add(cloth); const p0 = g.attributes.position.array.slice();
    r.updates.push((t, cam) => { cloth.rotation.y = Math.atan2(cam.x - px, cam.z - pz) - 0.35; const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const q = p0[i * 3], u = q * 2.4 - t * 4; a.array[i * 3 + 2] = Math.sin(u) * 0.07 * q; a.array[i * 3 + 1] = p0[i * 3 + 1] - q * q * 0.02; } a.needsUpdate = true; g.computeVertexNormals(); });
  }

  /* cars, a bus. Each is one shape, turned to follow the road. */
  const wheels = (b, zs, x) => { for (const z of zs) for (const q of [-x, x]) b.at(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 12), '#22242c', q, 0.34, z, { rz: Math.PI / 2 }).at(new THREE.CylinderGeometry(0.16, 0.16, 0.27, 8), '#c9ccd2', q, 0.34, z, { rz: Math.PI / 2 }); };
  const car = (colour) => { const b = new Bag(); b.box(1.8, 0.62, 4.1, colour, 0, 0.32, 0).box(1.6, 0.56, 2.2, '#35506a', 0, 0.94, 0.15).box(1.5, 0.08, 1.9, colour, 0, 1.5, 0.15); for (const q of [-0.75, 0.75]) for (const z of [-0.9, 0.2, 1.2]) b.box(0.12, 0.56, 0.1, colour, q, 0.94, z); for (const q of [-0.6, 0.6]) b.box(0.4, 0.16, 0.06, '#fff3c4', q, 0.62, -2.06).box(0.4, 0.16, 0.06, '#d6322c', q, 0.62, 2.06); wheels(b, [-1.25, 1.25], 0.85); return b.mesh(MAT.moving); };
  const bus = () => { const b = new Bag(), y = '#f5b51e'; b.box(2.2, 2.1, 7.6, y, 0, 0.5, 0.4).box(2, 0.95, 1.5, y, 0, 0.5, -4).box(2.1, 0.12, 7.5, '#f8f4e8', 0, 2.6, 0.4); for (const h of [0.95, 1.35]) b.box(2.24, 0.07, 7.62, '#22242c', 0, h, 0.4); for (let i = 0; i < 7; i++) b.box(2.26, 0.62, 0.78, '#35506a', 0, 1.65, -2.6 + i * 1.02); b.box(1.9, 0.8, 0.08, '#35506a', 0, 1.6, -3.42).box(1.7, 0.8, 0.08, '#35506a', 0, 1.6, 4.2); for (const q of [-0.8, 0.8]) b.box(0.3, 0.22, 0.06, '#fff3c4', q, 0.9, -4.78); wheels(b, [-3.7, 2.7], 1); return b.mesh(MAT.moving); };
  const put = (m, s, off, back) => { m.position.set(X(s, off), FLAT + 0.06, -s); m.rotation.y = -(r.c(s + 2) - r.c(s - 2)) / 4 + (back ? Math.PI : 0); };
  const still = (m, s, off) => { put(m, s, off); scene.add(m); }; still(bus(), 128, 14.7); still(car('#3f7f9f'), 96, 14.9); still(car('#e8e4da'), 106, 14.9); still(car('#5f8a5a'), 150, 14.9);
  const moving = [['#d0453a', 11.4, 0, 1], ['#f2efe6', 14.2 - 2.8, 62, 1], ['#2f4f7f', 13, 30, 0]].slice(0, LITE ? 2 : 3).map(([c, off, s, back]) => { const m = car(c); scene.add(m); return { m, off, s, back }; });
  r.updates.push((t) => { for (const { m, off, s, back } of moving) { const q = (t * 4.5 + s) % 126; put(m, back ? 184 - q : 58 + q, off, back); } });

  /* a dock with two canoes and a kayak */
  { const [x, , z] = at(118, 0.1); for (let i = 0; i < 9; i++) B.box(0.56, 0.12, 2, i % 2 ? '#b08a5c' : '#9c784e', x + 2.2 - i * 0.6, 0.55, z); for (const q of [2, -0.4, -2.6]) for (const e of [-0.9, 0.9]) B.rod([x + q, -1, z + e], [x + q, 1, z + e], 0.09, '#6b4f36'); const b = new Bag(); hull(b, { len: 4, w: 0.36, h: 0.32, lift: 0.18, colour: '#f2b134', inside: '#c98a20' }); const k = b.mesh(MAT.moving); k.position.set(x - 1.6, 0.05, z + 1.9); k.rotation.y = 1.5; scene.add(k); r.updates.push((t) => { k.position.y = 0.05 + Math.sin(t * 1.5) * 0.04; }); }
  for (const [s, a] of [[112.6, 1.2], [114.3, 1.05]]) { const c = makeCanoe(s < 113 ? '#2f7f5f' : '#c9573f', false); const [x, y, z] = at(s, 2.4); c.position.set(x, y + 0.05, z); c.rotation.y = a; scene.add(c); }

  /* benches, lamps, young trees along the path */
  for (const s of [90, 102, 124, 138, 156]) { const [x, y, z] = at(s, 7.4); B.box(0.5, 0.09, 1.9, '#a4774a', x, y + 0.48, z).box(0.09, 0.5, 1.9, '#a4774a', x + 0.28, y + 0.6, z).box(0.45, 0.48, 0.1, '#3a4150', x, y, z - 0.75).box(0.45, 0.48, 0.1, '#3a4150', x, y, z + 0.75); }
  for (let s = 80; s < 180; s += 14) { const [x, y, z] = at(s, 8.6); B.rod([x, y, z], [x, y + 3.6, z], 0.07, '#3a4150', 0.05).box(0.32, 0.36, 0.32, '#fbf3d6', x, y + 3.6, z).box(0.42, 0.08, 0.42, '#3a4150', x, y + 3.96, z); }
  const crowns = [], stems = []; for (const s of [87, 99, 110, 117, 142, 149, 166]) { const [x, y, z] = at(s, 8.7); stems.push([x, y, z]); for (let i = 0; i < 8; i++) crowns.push([x + Math.cos(i * 2.4) * 0.65, y + 2.5 + (i % 4) * 0.42, z + Math.sin(i * 2.4) * 0.65, 0.72 + rand() * 0.25, s % 2 ? '#f4bccd' : '#a3d25c']); }
  inst(new THREE.CylinderGeometry(0.08, 0.13, 2.4, 7), MAT.wood, stems, (o, [x, y, z], c) => { o.position.set(x, y + 1.1, z); c.set('#7a5638'); }); inst(new THREE.IcosahedronGeometry(1, 1), MAT.leaf, crowns, (o, [x, y, z, q, k], c, i) => { o.position.set(x, y, z); o.scale.setScalar(q); c.set(k).offsetHSL(0, 0, ((i * 0.618) % 1) * 0.08 - 0.04); });
  const tulips = []; for (let i = 0; i < few(260); i++) tulips.push([84 + rand() * 80, 3.6 + rand() * 1.2, rand()]); inst(new THREE.IcosahedronGeometry(1, 0), MAT.rock, tulips, (o, [s, off, q], c, i) => { const [x, y, z] = at(s, off); o.position.set(x, y + 0.3 + q * 0.14, z); o.scale.set(0.1, 0.15, 0.1); c.set(['#e5502d', '#ffc23d', '#f4bccd', '#ffffff'][i % 4]); }, { shadow: false, reach: 70, small: true });

  /* the road bridge upstream */
  { const s = 178, y = 6.4, x0 = r.c(s) - 26, x1 = X(s, 20), n = 14, z = -s; B.box(x1 - x0, 0.5, 5, '#8b929e', (x0 + x1) / 2, y, z); for (const q of [-2.4, 2.4]) { const pt = (i, top) => [x0 + ((x1 - x0) * i) / n, y + 0.5 + (top ? 2.6 : 0), z + q]; B.rod(pt(0, 1), pt(n, 1), 0.14, '#3f7f6f').rod(pt(0, 0), pt(n, 0), 0.14, '#3f7f6f'); for (let i = 0; i < n; i++) B.rod(pt(i, i % 2), pt(i + 1, (i + 1) % 2), 0.1, '#3f7f6f'); for (let i = 0; i <= n; i += 2) B.rod(pt(i, 0), pt(i, 1), 0.08, '#3f7f6f'); } for (const q of [-13.5, 13.5]) B.box(1.8, 9, 4.6, '#a9adb6', r.c(s) + q, -2.4, z); }

  /* people going about their day */
  const people = [
    [110.5, 5.9, { skin: '#8a5a3c', hair: '#1a1418', top: '#d0453a', low: '#33405c', style: 'curly' }], [111.4, 6.3, { skin: '#c08a60', hair: '#241a1a', top: '#2f7f5f', low: '#22242c', style: 'long' }],
    [119, 3.4, { skin: '#a8704a', hair: '#1f1820', top: '#ffc23d', low: '#4a5a7a', style: 'long' }], [120.2, 3.8, { skin: '#e6b894', hair: '#8a5a34', top: '#35558a', low: '#c2b08a', legs: 'shorts' }],
    [124.2, 6.4, { skin: '#d8a27a', hair: '#4f6f8f', top: '#7a4a63', low: '#33405c', style: 'scarf' }], [126, 6, { skin: '#6b4430', hair: '#1a1418', top: '#f2efe6', low: '#35558a', stripe: '#2f6fa8' }],
    [130.4, 5.8, { skin: '#b57a50', hair: '#1f1820', top: '#e07a3f', low: '#33405c', style: 'bun', legs: 'skirt' }], [105.4, 6.1, { skin: '#e0ac84', hair: '#d9d2c8', top: '#4f6f8f', low: '#6a6458', cap: '#c9ccd2' }],
    [103.4, 5.7, { skin: '#9a6440', hair: '#241a1a', top: '#5f8a5a', low: '#22242c' }], [95, 6, { skin: '#c89468', hair: '#1f1820', top: '#c0453a', low: '#4a5a7a', style: 'long' }],
    [129, 18.2, { skin: '#a8704a', hair: '#1f1820', top: '#2f6fa8', low: '#c2b08a', style: 'short' }], [137, 6.2, { skin: '#e6b894', hair: '#c98a40', top: '#3f7f7f', low: '#33405c', style: 'long' }],
  ];
  for (const [s, off, look] of people) folk(s, off, { today: true, ...look }, 1.85);
  for (const [s, off, look] of [[127, 18.4, { skin: '#7a4c34', hair: '#1a1418', top: '#ffc23d', low: '#35558a', pack: '#c92a24' }], [131, 18.3, { skin: '#c89468', hair: '#241a1a', top: '#7ab0d8', low: '#33405c', pack: '#5f8a5a', style: 'long' }], [132.4, 18, { skin: '#e6b894', hair: '#b5703a', top: '#e07a9f', low: '#4a5a7a', pack: '#35558a', style: 'bun' }], [112.4, 5.8, { skin: '#a8704a', hair: '#1f1820', top: '#7fbf5a', low: '#33405c', legs: 'shorts' }]]) folk(s, off, { today: true, ...look }, 1.35);

  drift(few(70), { colours: ['#fbd3de', '#ffffff', '#f7e6a0'], size: 0.11, vel: [0.7, -0.35, 0.2], box: [48, 16, 46], sway: 1.8 });
}
