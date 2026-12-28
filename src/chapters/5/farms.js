/**
 * 1911, a new farm town by a prairie river, a hot day in late August. What the picture rests on:
 * - sod houses with thick sloping walls and a wooden roof, about 40 square metres; shacks were more common: The Canadian Encyclopedia, "Sod Houses" (the Addison house, built 1909 to 1911); a shack covered with tar paper: The Canadian Encyclopedia, "Homesteading";
 * - grain elevators in a row beside the track, 24 metres high or more, painted red, each with a drive shed and an office: The Canadian Encyclopedia, "Grain Elevators". They are drawn lower than that;
 * - branch lines and elevators all over the prairies in these years: Encyclopedia of Saskatchewan, "Agriculture and Food".
 * One town, not a count. Wheat, stooks and a plain shack beside a sod house. The catch on the card says who gave up and whose land it had been.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, hash, noise } from '../../journey/kit.js';
import { animal, grain, railFence } from '../../journey/settle.js';
import { building, car, clearAir, elevator, railway, runTrain } from './parts.js';

const c = bend(6, 2, 2.9), W = 13, FLAT = 1.16, TRACK = 30;
export default {
  len: 214, stop: 104, side: 1, view: { from: [-6.5, 6.8, 13], look: [14, 5.6, -15] }, tall: { from: [-5.4, 6.8, 13], look: [15, 4.8, -13] }, open: true, hills: 0.1,
  c, w: () => W, hill: 2, rocks: 18, seed: 113, trees: 120, ever: 0, lamp: 0,
  clear: (x, s, side) => { const off = Math.abs(x - c(s)) - W; return off < 9 && noise(s * 0.05, side * 4 + 6) > 0.56 && !(side > 0 && Math.abs(s - 122) < 52) ? 0 : 1; },
  leaf: ['#7f9a44', '#94a84c', '#6b8a40', '#a8b058'], spruce: '#2a6a4e',
  ground: ['#b89c6a', '#b0a04c', '#cdaf56', '#96884a'], grass: ['#cdb558', '#b5a84c', '#dcc268', '#a09a48'],
  water: ['#1c4a6a', '#4a8aa6', '#e4eee6', '#a3906a'], sky: ['#1a5cb8', '#5ea6dc', '#e6e8cc'], sun: [-0.26, 0.36, '#fff0bc'], disc: 0.034,
  cloud: ['#ffffff', '#b4bcc8'], cover: 0.68, range: '#a8a884', shafts: 0.1, lift: '#54587a', light: ['#ffeab8', 3.3, [-9, 12, 8]], fill: ['#d0e0ee', '#a88f50', 1.55], fog: '#e2e2c8',
  build,
};

function build(p) {
  const { r, scene, rand, B, X, Y, folk, smoke, inst, drift } = p, at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; }, home = { scene, X, Y, smoke }; clearAir(scene);

  /* the line, the elevators beside it and a harvest train */
  railway({ X, B, inst }, { off: TRACK, y: FLAT + 0.5, from: 44, to: 200 }); elevator(home, 152, 22.4); elevator(home, 166, 22.4, { wall: '#9a4232', high: 14.5 }); if (!LITE) elevator(home, 180.5, 22.4, { wall: '#87382c', high: 12.4 });
  runTrain(p, { off: TRACK, y: FLAT + 0.5, wood: false, cab: '#33343c', speed: 3, head: (t) => 58 + ((t * 3 + 74) % 150), seen: [42, 200], cars: ['#7d3f33', '#8a4a38', '#6f3a34', '#7d3f33'].slice(0, LITE ? 3 : 4).map((k) => car('box', k)) });
  building(home, 138, 24, { len: 9, deep: 5, wall: '#a5503c', roof: '#5a4a44', bays: 4, chimneys: [0.2], base: '#8a7356' });
  building(home, 196, 20, { floors: 2, len: 7, deep: 8, across: true, wall: '#e6dfc8', roof: '#6f6258', bays: 3 });

  /* a sod house: thick walls that lean in, a board roof, small deep windows */
  { const [x, y, z] = at(116, 10.4), b = new Bag(), n = 13; for (let i = 0; i < n; i++) { const k = i / n, w = 5.4 - k * 0.8 + (i % 2) * 0.08, l = 8 - k * 0.8 + (i % 2) * 0.08; b.box(w, 0.2, l, ['#7d6a48', '#6f5c3e', '#877650'][i % 3], 0, i * 0.19, 0); } for (let i = 0; i < 70; i++) { const k = Math.floor(rand() * n), q = rand() * 7.2 - 3.6, w = 5.4 - (k / n) * 0.8; b.box(0.1, 0.17, 0.62, rand() < 0.5 ? '#8f8450' : '#64533a', -w / 2 - 0.02, k * 0.19 + 0.02, q); if (i % 2) b.box(0.62, 0.17, 0.1, '#8f8450', q * 0.62, k * 0.19 + 0.02, 4 - (k / n) * 0.4 + 0.03); }
    for (const q of [-1, 1]) for (let i = 0; i < 6; i++) { const f = (t, u) => [q * 2.9 * (1 - t), 2.42 + t * 1.5 + u]; const [ax, ay] = f(i / 6 - 0.03, 0.09), [cx, cy] = f((i + 1) / 6, 0); b.quad(...(q < 0 ? [[ax, ay, 4.2], [cx, cy, 4.2], [cx, cy, -4.2], [ax, ay, -4.2]] : [[ax, ay, -4.2], [cx, cy, -4.2], [cx, cy, 4.2], [ax, ay, 4.2]]), i % 2 ? '#8f7a5e' : '#7f6b50'); } for (const e of [-3.75, 3.75]) b.at(new THREE.CylinderGeometry(2.55, 2.55, 0.3, 3), '#75634a', 0, 2.72, e, { rx: Math.PI / 2, s: [1, 1, 0.42] });
    b.box(0.7, 1.95, 1.1, '#3a2e28', -2.35, 0, 0.4).box(0.12, 1.85, 0.95, '#8a5f3c', -2.7, 0, 0.4); for (const q of [-2.2, 2.6]) b.box(0.6, 0.85, 1.05, '#4a3c30', -2.3, 0.95, q).box(0.1, 0.7, 0.85, '#3b4a5c', -2.62, 1.02, q).box(0.13, 0.7, 0.06, '#e6dcc4', -2.63, 1.02, q); b.rod([0.3, 3.4, -2], [0.3, 4.7, -2], 0.13, '#3a3840', 0.13, 7);
    const m = b.mesh(MAT.moving); m.position.set(x, y - 0.1, z); m.rotation.y = 0.06; scene.add(m); smoke(x + 0.3, y + 4.8, z - 2, LITE ? 3 : 5); }

  /* a shack: one room, one slope of roof, tar paper held by strips of wood */
  { const [x, y, z] = at(129, 11.6), b = new Bag(), w = 3.8, l = 5, tar = '#4c4844'; b.box(w, 2.3, l, tar, 0, 0.1, 0); b.quad([-w / 2, 2.4, l / 2], [w / 2, 2.4, l / 2], [w / 2, 3.3, l / 2], [-w / 2, 2.4, l / 2], tar); b.quad([w / 2, 2.4, -l / 2], [-w / 2, 2.4, -l / 2], [w / 2, 3.3, -l / 2], [w / 2, 3.3, -l / 2], tar); b.box(0.06, 0.95, l, tar, w / 2, 2.35, 0); b.at(new THREE.BoxGeometry(w + 0.9, 0.12, l + 0.6), '#75685a', 0, 2.92, 0, { rz: 0.232 });
    for (let q = -2.4; q <= 2.41; q += 0.8) b.box(0.05, 2.3, 0.1, '#b59a70', -w / 2 - 0.02, 0.1, q); for (let q = -1.8; q <= 1.81; q += 0.72) b.box(0.1, 2.4, 0.05, '#b59a70', q, 0.1, l / 2 + 0.02); b.box(0.12, 1.9, 0.9, '#b08a58', -w / 2 - 0.05, 0.12, -0.9).box(0.12, 0.8, 0.8, '#e6dcc4', -w / 2 - 0.04, 1.05, 1.1).box(0.14, 0.66, 0.66, '#3b4a5c', -w / 2 - 0.05, 1.12, 1.1).box(0.8, 0.8, 0.12, '#e6dcc4', 0.2, 1.05, l / 2 + 0.04).box(0.66, 0.66, 0.14, '#3b4a5c', 0.2, 1.12, l / 2 + 0.05).rod([0.7, 2.9, 1.2], [0.7, 4.3, 1.2], 0.11, '#3a3840', 0.11, 6);
    const m = b.mesh(MAT.moving); m.position.set(x, y - 0.05, z); m.rotation.y = -0.05; scene.add(m); }

  /* wheat: standing on some plots, cut and stacked in stooks on others */
  const wheat = [], stooks = [], stub = [], gap = LITE ? 1.05 : 0.72, plot = (list, s0, s1, o0, o1, w = 1) => { for (let s = s0; s < s1; s += gap * w) for (let o = o0; o < o1; o += gap * w) list.push([s + (rand() - 0.5) * 0.3, o + (rand() - 0.5) * 0.3, rand()]); };
  plot(wheat, 133.5, 146, 6, 18.5); plot(wheat, 66, 88, 8, 26, 1.3); plot(wheat, 147, 182, 5.5, 13, 1.1); plot(wheat, 100, 140, 34, 50, LITE ? 1.7 : 1.45); plot(stub, 104, 130, 17, 27, 1.5);
  for (let s = 105; s < 131; s += 3.4) for (let o = 18; o < 27.5; o += 3) stooks.push([s + rand(), o + rand() * 0.6, rand()]); for (let s = 143; s < 180; s += 4.2) for (const o of [36, 40, 45]) stooks.push([s, o, rand()]);
  const put = (hues, h, w = 1.25) => (o, [s, off, q], k, i) => { const [x, y, z] = at(s, off); o.position.set(x, y, z); o.scale.set(w, h * (0.86 + q * 0.28), w); k.set(hues[i % hues.length]); };
  inst(grain(), MAT.crop, wheat, put(['#e2b341', '#d8a636', '#ecc65a', '#cf9b30'], 1), { shadow: false, reach: 104 }); inst(grain(), MAT.crop, stub, put(['#d8bd72', '#c9ae66'], 0.24, 1), { shadow: false, reach: 80, small: true });
  { const b = new Bag(); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; b.rod([Math.cos(a) * 0.55, 0, Math.sin(a) * 0.55], [Math.cos(a) * 0.12, 1.05, Math.sin(a) * 0.12], 0.17, i % 2 ? '#d8a63c' : '#e2b850', 0.13, 5).rod([Math.cos(a) * 0.12, 1.0, Math.sin(a) * 0.12], [Math.cos(a) * 0.3, 1.5, Math.sin(a) * 0.3], 0.14, '#ecc65a', 0.22, 5); } inst(b.mesh().geometry, MAT.moving, stooks, (o, [s, off, q]) => { const [x, y, z] = at(s, off); o.position.set(x, y - 0.03, z); o.scale.setScalar(0.95 + q * 0.2); }, { reach: 110 }); }
  const tall = []; for (let i = 0; i < few(1500, 0.4); i++) { const s = 56 + rand() * 134, off = 1.4 + rand() * 6; if (hash(Math.round(s), Math.round(off)) > 0.45) tall.push([s, off, rand()]); }
  inst(grain(), MAT.crop, tall, put(['#cdb45a', '#b7a850', '#dcc46e', '#a39a48'], 0.6, 1.4), { shadow: false, reach: 90, small: true });

  /* a wagon of grain on its way to the elevator, a team of horses, a cow */
  const wagon = () => { const b = new Bag(), k = '#4f7a4a'; b.box(1.5, 0.95, 3.6, k, 0, 0.95, 0).box(1.3, 0.12, 3.4, '#e2b850', 0, 1.8, 0).box(1.55, 0.1, 3.65, dark(k, 0.75), 0, 1.4, 0).rod([0, 0.8, -1.6], [0, 0.95, -4.4], 0.06, '#7a5a3e', 0.05, 5).box(1.2, 0.12, 0.5, '#7a5a3e', 0, 2.15, -1.5); for (const [z, R] of [[-1.2, 0.5], [1.2, 0.62]]) for (const q of [-0.92, 0.92]) { b.at(new THREE.TorusGeometry(R, 0.06, 5, 14), '#8a3a2c', q, R, z, { ry: Math.PI / 2 }); for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI; b.rod([q, R + Math.sin(a) * R, z + Math.cos(a) * R], [q, R - Math.sin(a) * R, z - Math.cos(a) * R], 0.035, '#b5583f', 0.035, 4); } } const g = new THREE.Group(); g.add(b.mesh(MAT.moving)); for (const q of [-0.5, 0.5]) animal(r, g, 'horse', q, 0, -3.4, 0, { colour: q < 0 ? '#5a3a28' : '#7a4f34', still: true }); return g; };
  const w1 = wagon(); scene.add(w1); r.updates.push((t) => { const s = 98 + ((t * 0.9 + 32) % 60), x = X(s, 4.6), x2 = X(s + 2, 4.6); w1.position.set(x, Y(x, s), -s); w1.rotation.y = -Math.atan2(x2 - x, 2); });
  for (let s = 66; s < 186; s += 2) { const o = 3.5, a = X(s, o), d = X(s + 2, o); B.quad([a, Y(a, s) + 0.06, -s], [a + 2.2, Y(a + 2.2, s) + 0.06, -s], [d + 2.2, Y(d + 2.2, s + 2) + 0.06, -s - 2], [d, Y(d, s + 2) + 0.06, -s - 2], '#b5986a'); }
  railFence({ X, Y, B }, [[121.4, 9], [125, 9], [125, 15], [121.4, 15], [121.4, 9]], '#94795a'); animal(r, scene, 'cow', ...at(123, 11), 1.5, { patch: '#e8d9c0' }); animal(r, scene, 'cow', ...at(123.8, 13.4), -0.8, { colour: '#8a5530' });

  /* people at work: settlers from several countries, in plain farm clothes */
  [[113.4, 6.8, { skin: '#e0ac84', hair: '#b5803a', top: '#a8553f', low: '#a8553f', long: true }], [119, 6.6, { skin: '#d8a27a', hair: '#5a3a26', top: '#d9ccb0', low: '#35507a', hat: '#c9a45c' }], [127.6, 8, { skin: '#e2b48c', hair: '#8a5a34', top: '#4f6f8f', low: '#4a4238', hat: '#8a7350' }], [130, 7.8, { skin: '#e0ac84', hair: '#efe6d4', top: '#6f7f5a', low: '#6f7f5a', long: true }], [117.4, 19.6, { skin: '#8a5a3c', hair: '#1a1418', top: '#d9ccb0', low: '#4a4a5a', hat: '#c9a45c' }], [121, 21, { skin: '#e0ac84', hair: '#5a3a26', top: '#7a4a34', low: '#3f3a40', hat: '#c9a45c' }], [134, 21, { skin: '#d8a27a', hair: '#3a2a20', top: '#33405c', low: '#33303a', hat: '#2a2428' }]].forEach(([s, off, o]) => folk(s, off, { trim: '#e8dcc0', ...o }, 1.85));
  for (const [s, off, top] of [[114.6, 6.4, '#c98a4a'], [117.6, 6.8, '#7f9a6a']]) folk(s, off, { skin: '#e2b48c', hair: '#c98a40', top, low: '#5a4a3c', trim: '#f0e4c8' }, 1.25);
  drift(few(60), { colours: ['#fff0b8', '#ffe08a'], size: 0.09, vel: [0.7, 0.03, 0.12], box: [48, 12, 48], sway: 2 });
}
