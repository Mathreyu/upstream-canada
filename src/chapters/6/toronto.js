/**
 * Toronto harbour in January 1922, late in the afternoon. The work on insulin was done at the university and the hospital, north of the water, so the picture is the city seen from the harbour. What it rests on:
 * - one tower of 20 storeys and 90 m well above the rest: the Royal Bank Building of 1915, at King and Yonge (Wikipedia, "Royal Bank Building (Toronto)"). Its pale stone, columns and heavy top edge are simplified, and the two lower towers beside it are plain shapes;
 * - a ferry with two decks, two ends alike and a paddle wheel on each side, 150 feet long: the island ferries Bluebell (1906) and Trillium (1910) (Wikipedia, "PS Trillium" and "Bluebell (1906 ship)"; City of Toronto, "TTC Ferry Service to Toronto Island"). Her white paint and black funnel, and that she lay at this dock in winter, are choices;
 * - a shore that was being filled with earth behind timber cribs: Wikipedia, "Toronto waterfront"; Toronto Public Library, photograph "Toronto Harbour 1922, looking north west towards York St. bridge" (its text says works were in progress; the picture itself was not seen).
 * Guessed: the weather and the loose ice of that week, the clothes, the motor truck and the wagon (ordinary for the time). No lettering on any wall, boat or truck, and nothing about the medicine or its price.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, gable, hash, smooth } from '../../journey/kit.js';
import { animal } from '../../journey/settle.js';
import { bareTrees, crates, crowd, figure, gulls, lady, lamp, moor, mow, quay, spire, stand, steamer, tools } from './parts.js';

const c22 = bend(3, 1.5, 2.6), W = 18, near = (s) => smooth(112, 96, Math.abs(s - 138));
const LIT = '#ffc46a', PANE = '#4a5a72', TOP = 1.5;

/** A wall with rows of windows, as flat squares: cheap enough for a whole city. It shows its river side and the side towards the traveller. */
function block(B, G, x, y, z, { d, w, h, wall, trim = dark(wall, 1.16), fh = 2.1, gap = 1.7, ww = 0.8, wh = 1.15, foot = 0.9, lit = 0.35, seed = 1, snow = true, tank }) {
  B.box(d, h, w, wall, x, y, z).box(d + 0.24, 0.5, w + 0.24, trim, x, y + h - 0.5, z).box(d + 0.3, 0.5, w + 0.3, dark(wall, 0.8), x, y - 0.1, z); if (snow) B.box(d - 0.3, 0.14, w - 0.3, '#eef2f4', x, y + h, z);
  const f = x - d / 2 - 0.03, e = z + w / 2 + 0.03, floors = Math.max(1, Math.floor((h - foot - 0.7) / fh)), n = Math.max(1, Math.floor((w - 0.8) / gap)), m = Math.max(1, Math.floor((d - 0.8) / gap));
  const put = (on, a, b, c, q) => (on ? G : B).quad(a, b, c, q, on ? LIT : PANE);
  for (let k = 0; k < floors; k++) {
    const y0 = y + foot + k * fh + 0.3, y1 = y0 + wh;
    for (let i = 0; i < n; i++) { const q = z + (i - (n - 1) / 2) * ((w - 0.8) / n); put(hash(i + seed * 3, k * 5 + seed) < lit, [f, y0, q - ww / 2], [f, y0, q + ww / 2], [f, y1, q + ww / 2], [f, y1, q - ww / 2]); }
    for (let i = 0; i < m; i++) { const q = x + (i - (m - 1) / 2) * ((d - 0.8) / m); put(hash(i + seed * 7, k * 3 + seed + 9) < lit, [q - ww / 2, y0, e], [q + ww / 2, y0, e], [q + ww / 2, y1, e], [q - ww / 2, y1, e]); }
    if (k && !LITE) B.box(d + 0.08, 0.1, w + 0.08, trim, x, y + foot + k * fh - 0.05, z);
  }
  if (tank) { const tx = x + d * 0.1, tz = z - w * 0.2; for (const a of [-0.8, 0.8]) for (const b of [-0.8, 0.8]) B.rod([tx + a, y + h, tz + b], [tx + a * 0.8, y + h + 2, tz + b * 0.8], 0.09, '#4a4440', 0.09, 4); B.rod([tx, y + h + 2, tz], [tx, y + h + 4.2, tz], 1.15, '#8a6448', 1.1, 10).at(new THREE.ConeGeometry(1.35, 1, 10), '#e6ebee', tx, y + h + 4.7, tz); }
}

/** The tall bank tower: columns at the foot, a long plain shaft, a deep top edge. */
function bank(B, G, x, y, z) {
  const st = '#e2d6c0', w = 10, d = 9, pale = '#f0e8d8'; block(B, G, x, y + 5.4, z, { d, w, h: 24, wall: st, fh: 1.75, gap: 1.5, ww: 0.72, wh: 1.05, foot: 0.4, lit: 0.42, seed: 5, snow: false });
  B.box(d + 0.8, 5.4, w + 0.8, dark(st, 0.96), x, y, z).box(d + 1.4, 0.6, w + 1.4, pale, x, y + 5.1, z); for (let i = 0; i < 6; i++) B.rod([x - d / 2 - 0.55, y, z - w / 2 + 0.6 + i * 1.76], [x - d / 2 - 0.55, y + 5, z - w / 2 + 0.6 + i * 1.76], 0.32, pale, 0.28, 7);
  B.box(d + 0.5, 0.35, w + 0.5, pale, x, y + 23.2, z).box(d + 1.7, 0.5, w + 1.7, pale, x, y + 29.2, z).box(d + 1.1, 0.5, w + 1.1, dark(st, 0.86), x, y + 28.7, z).box(d - 0.6, 1.7, w - 0.6, dark(st, 0.94), x, y + 29.6, z).box(d - 0.3, 0.3, w - 0.3, '#eef2f4', x, y + 31.3, z);
}

/** The island ferry: both ends alike, two decks with posts, a wheel in a white round-topped box on each side, one thin funnel. Laid up, so no smoke. */
function ferry() {
  const g = steamer({ len: 31, beam: 6.2, free: 1.7, sheer: 0.35, colour: '#f1ece0', boot: '#7a2f2a', line: '#35655a', deck: '#a08662', rails: false }), b = new Bag(), G = new Bag(), white = '#f6f1e6', green = '#35655a';
  const deck = (y, l, w, h, open) => {
    b.box(w, 0.18, l, '#cfc6b4', 0, y - 0.18, 0).box(w * 0.62, h, l * 0.74, white, 0, y, 0); const n = LITE ? 9 : 15;
    for (const q of [-1, 1]) {
      for (let i = 0; i <= n; i++) b.box(0.12, h, 0.12, white, q * (w / 2 - 0.1), y, (i / n - 0.5) * (l - 0.3));
      b.box(0.07, 0.08, l, green, q * (w / 2 - 0.1), y + 0.85, 0).box(0.06, open ? 0.06 : 0.62, l, open ? white : dark(white, 0.93), q * (w / 2 - 0.1), y + (open ? 0.45 : 0.12), 0);
      for (let i = 0; i < 11; i++) { const lit = !open && i === 8; (lit ? G : b).box(0.08, 0.8, 1, lit ? LIT : '#43566a', q * (w * 0.31 + 0.02), y + 0.75, (i - 5) * l * 0.066, { boost: lit ? 1.6 : 1 }); }
    }
    for (const e of [-1, 1]) b.box(w - 0.2, 0.08, 0.07, green, 0, y + 0.85, e * (l / 2 - 0.1)).box(w - 0.2, 0.06, 0.06, white, 0, y + 0.45, e * (l / 2 - 0.1));
  };
  deck(1.45, 27.5, 6, 2.15, false); deck(3.75, 25, 6.2, 1.95, true); b.box(6.8, 0.2, 26.4, '#e9eef0', 0, 5.7, 0).box(6.9, 0.16, 26.5, green, 0, 5.56, 0);
  for (const q of [-1, 1]) {
    const x = q * 3.65, n = LITE ? 12 : 20, P = (i, k) => { const a = (i / n) * Math.PI; return [x + k * 0.65, 1.35 + Math.sin(a) * 2.7, Math.cos(a) * 2.7]; };
    for (let i = 0; i < n; i++) { b.quad(P(i, -1), P(i, 1), P(i + 1, 1), P(i + 1, -1), white); if (q > 0) b.quad([x + 0.65, 1.35, 0], P(i, 1), P(i + 1, 1), [x + 0.65, 1.35, 0], white); else b.quad([x - 0.65, 1.35, 0], P(i + 1, -1), P(i, -1), [x - 0.65, 1.35, 0], white); }
    b.box(1.3, 1.5, 5.4, white, x, -0.1, 0).box(1.5, 0.2, 5.9, green, x, 1.25, 0);
    for (let i = 0; i < 9; i++) { const a = ((i + 0.5) / 9) * Math.PI; b.rod([x + q * 0.68, 1.55 + Math.sin(a) * 0.7, Math.cos(a) * 0.7], [x + q * 0.68, 1.45 + Math.sin(a) * 2.35, Math.cos(a) * 2.35], 0.11, green, 0.16, 4); } b.ball(0.45, '#e0b04a', x + q * 0.66, 1.75, 0, [0.4, 1, 1]);
  }
  b.rod([0, 5.7, 0.4], [0, 11.6, 0.4], 0.62, '#2a2b30', 0.6, 12).rod([0, 11.6, 0.4], [0, 12, 0.4], 0.72, '#17181c', 0.72, 12).rod([0, 8.6, 0.4], [0, 9.2, 0.4], 0.66, '#b0392e', 0.66, 12); for (const q of [-1, 1]) for (const e of [-2.2, 3]) b.rod([0, 11, 0.4], [q * 2.6, 5.8, e], 0.03, '#4a4650', 0.03, 3);
  for (const e of [-1, 1]) {
    const z = e * 9.4; b.box(2.4, 2, 2.2, white, 0, 5.85, z).box(2.44, 0.75, 2.24, '#43566a', 0, 6.75, z).box(3, 0.16, 2.8, green, 0, 7.85, z).box(2.9, 0.1, 2.7, '#eef2f4', 0, 8, z); for (const x of [-1.2, -0.4, 0.4, 1.2]) for (const w of [-1.12, 1.12]) b.box(0.1, 0.8, 0.1, white, x, 6.74, z + w);
    b.rod([0, 5.8, e * 12.2], [0, 11, e * 12.4], 0.1, '#b8925a', 0.05, 5); for (const q of [-2, 2]) b.ball(0.42, '#fbf8f0', q, 6.3, e * 5, [0.9, 0.8, 3]).rod([q, 5.8, e * 5 - 1], [q, 6.2, e * 5 - 1], 0.05, green, 0.05, 4);
  }
  g.add(b.mesh(MAT.moving), G.mesh(MAT.glow)); return g;
}

/** A motor truck of the time: a tall cab, a flat bed with stakes, wheels with spokes. It faces -z. */
function truck() {
  const b = new Bag(), k = '#24262b', w = '#8a6444';
  b.box(1.5, 0.22, 4.9, '#33353b', 0, 0.62, 0.2).box(1.1, 0.72, 1.3, k, 0, 0.82, -1.75).box(1.14, 0.6, 0.1, '#b8a070', 0, 0.86, -2.42).box(1.5, 0.75, 1.1, k, 0, 0.82, -0.55).box(1.5, 0.12, 1.5, k, 0, 2.28, -0.55).box(1.3, 0.62, 0.06, '#7c92a2', 0, 1.6, -1.12); for (const x of [-0.7, 0.7]) for (const z of [-1.1, 0.02]) b.box(0.08, 0.8, 0.08, k, x, 1.5, z);
  b.box(1.9, 0.14, 2.7, w, 0, 0.86, 1.4); for (const x of [-0.92, 0.92]) for (let i = 0; i < 4; i++) b.box(0.08, 0.8, 0.12, w, x, 0.95, 0.2 + i * 0.8); for (const y of [1.2, 1.55]) for (const x of [-0.92, 0.92]) b.box(0.05, 0.14, 2.6, dark(w, 1.15), x, y, 1.4); for (const [x, z] of [[-0.4, 0.7], [0.4, 0.9], [-0.3, 1.9], [0.4, 2.1]]) b.box(0.72, 0.8, 0.8, x < 0 ? '#c4a070' : '#a8855a', x, 1, z); for (const x of [-0.55, 0.55]) b.ball(0.16, '#ffe9b8', x, 1.3, -2.45);
  for (const z of [-1.7, 1.6]) for (const x of [-0.85, 0.85]) { b.at(new THREE.TorusGeometry(0.43, 0.09, 5, LITE ? 12 : 16), '#1b1c20', x, 0.5, z, { ry: Math.PI / 2 }); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; b.rod([x, 0.5, z], [x, 0.5 + Math.sin(a) * 0.4, z + Math.cos(a) * 0.4], 0.035, '#a08058', 0.03, 3); } }
  return b.mesh(MAT.moving);
}

/** A wagon with red wheels, sacks on it and a horse in front. */
function wagon(p, x, y, z) {
  const g = new THREE.Group(), b = new Bag(); g.position.set(x, y, z); g.rotation.y = 0.12; p.scene.add(g); animal(p.r, g, 'horse', 0, 0, -2.5, 0, { colour: '#6a4a38' });
  b.box(1.5, 0.16, 2.9, '#8a6444', 0, 0.86, 0.5).box(0.08, 0.6, 2.9, '#4f7a68', -0.74, 1, 0.5).box(0.08, 0.6, 2.9, '#4f7a68', 0.74, 1, 0.5).box(1.3, 0.1, 0.5, '#6a4a34', 0, 1.5, -0.7); for (const q of [-0.42, 0.42]) b.rod([q, 0.95, -0.8], [q, 0.95, -3.2], 0.045, '#8a6444', 0.04, 4);
  for (const w of [-0.4, 1.4]) for (const q of [-0.86, 0.86]) { b.at(new THREE.TorusGeometry(0.5, 0.05, 5, LITE ? 12 : 18), '#8f3a30', q, 0.55, w, { ry: Math.PI / 2 }); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; b.rod([q, 0.55, w], [q, 0.55 + Math.sin(a) * 0.48, w + Math.cos(a) * 0.48], 0.028, '#8f3a30', 0.028, 3); } }
  for (let i = 0; i < 6; i++) b.ball(0.32, i % 2 ? '#c8ac7c' : '#b89a6c', ((i % 2) - 0.5) * 0.7, 1.2, -0.1 + (i >> 1) * 0.6, [1, 0.8, 1.2]); g.add(b.mesh(MAT.moving));
}

/** A floating crane with a steam boiler and a bucket on a rope. */
function crane() {
  const g = new THREE.Group(), b = new Bag(), tip = [6.4, 9.8, -5.6], wood = '#7a5a40', rope = '#3a3640';
  b.box(6.4, 1.3, 13, '#4f463e', 0, -0.3, 0).box(6.7, 0.2, 13.3, '#8a7050', 0, 0.95, 0).box(3.4, 2.4, 4.4, '#8a4a3a', 0.6, 1.1, 3.6).box(3.8, 0.2, 4.9, '#e6ebee', 0.6, 3.5, 3.6).rod([0.8, 3.4, 4.4], [0.8, 6.6, 4.4], 0.34, '#24262b', 0.32, 9); for (const q of [-1.9, 1.9]) b.rod([q, 1, -2.6], [0, 9.2, -1.4], 0.17, wood, 0.14, 5);
  b.rod([0, 9.2, -1.4], [0.4, 3.4, 3], 0.05, rope, 0.05, 3).rod([0, 1.6, -2.6], tip, 0.2, wood, 0.12, 5).rod([0, 9.2, -1.4], tip, 0.04, rope, 0.04, 3).rod(tip, [6.4, 5, -5.6], 0.05, rope, 0.05, 3).box(1.6, 1.3, 1.4, '#3f434a', 6.4, 3.7, -5.6).box(1, 0.5, 1.2, '#6a4a34', 6.4, 4.9, -5.6);
  g.add(b.mesh(MAT.moving)); return g;
}

function build(p) {
  const { r, scene, B, G, inst, rand, smoke } = p, { wat } = tools(p), x = (s, o) => r.c(s) + W + o; [scene.fog.near, scene.fog.far] = LITE ? [62, 176] : [64, 204];

  /* the dock: a wall of heavy timbers, planks and packed snow on top */
  quay(p, { s0: 52, s1: 150, off0: -1.4, off1: 17, top: TOP, colour: '#b4ada2', face: '#6a5442', edge: '#8a6a4c', slabs: 3 }); mow(r, (px, s) => px > r.c(s) + W - 5 && px < r.c(s) + W + 60 && s > 46 && s < 232);
  for (let s = 54; s < 150; s += 3) B.rod([x(s, -1.55), -1.5, -s], [x(s, -1.55), TOP + 0.45, -s], 0.19, '#54402f', 0.17, 6); for (let s = 60; s < 150; s += 9) B.rod([x(s, -0.5), TOP, -s], [x(s, -0.5), TOP + 0.55, -s], 0.2, '#2c2e34', 0.24, 7);
  const drift = []; for (let i = 0; i < few(130, 0.6); i++) drift.push([54 + rand() * 94, rand() < 0.5 ? 6 + rand() * 10 : rand() * 5 - 0.6, 0.5 + rand() * 1.5]);
  inst(new THREE.IcosahedronGeometry(1, 1), MAT.rock, drift, (o, [s, off, q], c) => { o.position.set(x(s, off), TOP, -s); o.scale.set(q, 0.1 + q * 0.05, q * 1.3); c.set('#eef2f6'); }, { shadow: false });

  /* the ferry, tied up for the winter with thick ropes */
  moor(p, ferry(), 129, W - 5.6, { bob: 0.03 });
  for (const [s, l] of [[115, 117.5], [120, 118.5], [138, 140.5], [143.5, 141]]) { const a = wat(l, W - 2.8), b = [x(s, -0.5), TOP + 0.4, -s], m = [(a[0] + b[0]) / 2, 1.5, (a[2] + b[2]) / 2]; a[1] = 2.2; B.rod(a, m, 0.06, '#c8b48c', 0.06, 4).rod(m, b, 0.06, '#c8b48c', 0.06, 4); }

  /* the ferry house on the dock: long, wooden, with lit windows */
  { const s = 129, X0 = x(s, 8.6), w = '#c9b184'; B.box(6, 3.6, 24, w, X0, TOP, -s).at(gable(7.4, 2.4, 25), '#4f6f62', X0, TOP + 3.5, -s).at(gable(4.4, 1.35, 25.1), '#e9eef0', X0, TOP + 4.62, -s).box(6.2, 0.4, 24.2, '#7a6a54', X0, TOP - 0.05, -s); for (let i = 0; i < 9; i++) { const z = -s - 10.4 + i * 2.6; G.box(0.1, 1.2, 1.3, LIT, X0 - 3.02, TOP + 1.2, z, { boost: 1.5 }); B.box(0.14, 0.12, 1.6, '#f2ead8', X0 - 3.04, TOP + 2.45, z).box(0.14, 0.12, 1.6, '#f2ead8', X0 - 3.04, TOP + 1.05, z); } for (const q of [-1.4, 1.4]) G.box(0.9, 1.2, 0.1, LIT, X0 + q, TOP + 1.2, -s + 12.03, { boost: 1.5 }); }

  /* brick warehouses along the front, then streets of taller blocks, and the tall towers */
  const brick = ['#a4604a', '#8f5644', '#b8785a', '#9c6c58', '#a8846a', '#7f5248'], y = TOP - 0.3;
  [[66, 25, 9, 12, 7.4], [80, 24, 8, 12, 9.6], [93.5, 25, 9, 11.4, 6.4], [106, 24.6, 8, 11, 10.8], [118.6, 26, 9, 11.4, 8.6], [132, 25, 8, 13, 11], [146.5, 26, 9, 12.4, 8], [160.6, 25, 9, 12, 10.2], [175, 26, 9, 13, 7.6], [190, 25, 8, 14, 9.6], [206, 26, 9, 13, 8]].forEach(([s, o, d, w, h], i) => { block(B, G, x(s, o), y, -s, { d, w, h, wall: brick[i % 6], seed: i + 2, tank: i === 3 || i === 7, lit: 0.42 }); B.box(1, 2, 1, dark(brick[(i + 1) % 6], 0.9), x(s, o) + 1, TOP + h - 0.3, -s + 2); if (i % 2 === 0 || !LITE) smoke(x(s, o) + 1, TOP + h + 1.8, -s + 2, LITE ? 3 : 4, '#e8d4c4', 1.1); });
  [[84, 40, 10, 13, 14], [102, 41, 10, 12, 16.5], [118, 43, 11, 12, 13], [136, 41, 10, 12, 17.5], [178, 40, 10, 14, 16], [196, 42, 10, 14, 13], [214, 41, 10, 14, 17]].forEach(([s, o, d, w, h], i) => block(B, G, x(s, o), y, -s, { d, w, h, wall: ['#b09078', '#a87258', '#c0a88c', '#96685a'][i % 4], seed: i + 20, lit: 0.4, gap: 1.9 }));
  bank(B, G, x(160, 46), y, -160); block(B, G, x(143, 57), y, -143, { d: 9, w: 9, h: 20, wall: '#c4b29a', seed: 41, lit: 0.4, fh: 1.9, gap: 1.6 }); block(B, G, x(178, 60), y, -178, { d: 9, w: 10, h: 21, wall: '#d4c8b4', seed: 43, lit: 0.4, fh: 1.9, gap: 1.6 });
  spire(B, x(196, 62), TOP, -196, { w: 5, h: 18, point: 11, wall: '#b49a80', cover: '#6a8a84', n: 4 }); spire(B, x(110, 62), TOP, -110, { w: 4.4, h: 16, point: 13, wall: '#a88a74', cover: '#5a6a74', n: 8 });

  /* further on, the new shore: a timber crib full of earth, heaps, and a floating crane that brings more */
  for (let s = 153; s < 214; s += 6.2) for (let k = 0; k < 4; k++) B.box(0.42, 0.42, 6, dark('#8a6a4c', 0.86 + (k % 2) * 0.16), x(s + 3, -2.4), -0.2 + k * 0.46, -s - 3).box(3.2, 0.34, 0.4, '#6f5440', x(s, -0.9), k * 0.46, -s);
  const heap = []; for (let i = 0; i < 26; i++) heap.push([155 + hash(i, 4) * 56, 0.6 + hash(i, 6) * 13, 1.2 + hash(i, 8) * 2.2]);
  inst(new THREE.ConeGeometry(1, 1, LITE ? 8 : 11), MAT.rock, heap, (o, [s, off, q], c, i) => { o.position.set(x(s, off), TOP - 0.4 + q * 0.42, -s); o.scale.set(q * 1.35, q * 1.05, q * 1.35); c.set(['#8a6a50', '#77604c', '#9a7a5c'][i % 3]); });
  moor(p, crane(), 171, W - 7.6, { bob: 0.04 }); smoke(r.c(171) + W - 6.8, 7, -166.6, LITE ? 4 : 6, '#8a8480', 1.2);

  /* on the dock: a truck, a horse and wagon, freight, lamps, people going home */
  { const m = truck(); m.position.set(x(103.4, 4.8), TOP, -103.4); m.rotation.y = 0.5; scene.add(m); } wagon(p, x(112.4, 3), TOP, -112.4);
  crates(B, [x(98.4, 5.6), TOP, -98.4], 8, 4); crates(B, [x(109, 7), TOP, -109], 7, 9); for (let i = 0; i < 5; i++) { const o = 3.4 + (i % 3) * 0.8, z = -95.4 + (i > 2 ? 0.8 : 0); B.rod([x(95.4, o), TOP, z], [x(95.4, o), TOP + 1, z], 0.34, i % 2 ? '#8a5a3c' : '#a06a46', 0.34, 9); }
  for (const [s, o, n] of [[57, 5.4, 9], [66.5, 3.2, 6], [74.6, 5.6, 9], [86.4, 4.6, 8]]) crates(B, [x(s, o), TOP, -s], n, s);
  for (const [s, o] of [[62, 6.2], [80.6, 6.4]]) for (let k = 0; k < 4; k++) for (let j = 0; j < 4 - (k > 2 ? 1 : 0); j++) B.box(0.62, 0.3, 5.2, dark('#c49a68', 0.86 + hash(j, k + s) * 0.2), x(s, o) + (j - 1.5) * 0.68, TOP + k * 0.34, -s);
  for (let s = 62; s < 150; s += 11) lamp(B, G, [x(s, 0.6), TOP, -s], { lit: true, h: 4, post: '#2a343a' });
  const skins = ['#e0ac84', '#e6b894', '#d8a27a', '#c89468'], coats = ['#33363f', '#4a3c34', '#3a4450', '#54483a', '#2f3a34'];
  const man = (i, more) => figure({ skin: skins[i % 4], hair: ['#3a2a20', '#6b4a34', '#8f8a86'][i % 3], top: coats[i % 5], coat: coats[i % 5], low: '#2a2a30', cap: ['#5a4a3a', '#33363f', '#6b5a48'][i % 3], shoes: '#1c1a1e', ...more }), dame = (i) => lady({ skin: skins[(i + 1) % 4], hair: ['#5a3a26', '#8a5a34', '#2a1e1a'][i % 3], top: ['#6a3c4a', '#35506a', '#6a5a38'][i % 3], hat: ['#8a4a4a', '#26303e', '#a08a5a'][i % 3], trim: '#c8b8a0' });
  [[107.6, 1.2, man(0)], [108.6, 1.7, man(1, { bag: '#7a5236' })], [101.2, 2.2, man(2, { up: true })], [99.6, 2.7, dame(0)], [105.4, 2.2, dame(1)], [106.3, 2.5, man(3, { top: '#8a3f34', coat: '#8a3f34', cap: '#8a3f34' }), 1.25], [114.8, 1.7, man(3)], [117, 2.4, man(4)], [94, 1.6, man(5)], [92.6, 2, dame(2)]].forEach(([s, o, look, size]) => stand(p, [x(s, o), TOP, -s], look, size ?? 1.82));
  crowd(p, [man(6), dame(0), man(7), man(4)], [[56, 2.4, 1], [60.4, 2.6, 3], [61.3, 2.9, 0], [69.6, 2.2, 2], [122, 3.2, 0], [123.2, 3.6, 1], [126, 3.4, 2], [134, 3.8, 3], [137.6, 3.4, 0], [142, 3.6, 2], [88, 3.2, 3], [84, 3.8, 1], [78, 3.4, 0], [72, 3.8, 2]].map(([s, o, k]) => [x(s, o), TOP, -s, k]), [r.c(100), -100], 0);

  /* loose ice by the dock and a little on the far side */
  const ice = []; for (let i = 0; i < few(110, 0.6); i++) ice.push([58 + rand() * 150, 9.4 + rand() * (W - 11), 0.25 + rand() ** 2 * 1.1]); for (let i = 0; i < few(40, 0.6); i++) ice.push([20 + rand() * 190, -(9 + rand() * 7), 0.2 + rand() ** 2 * 0.9]);
  inst(new THREE.CylinderGeometry(1, 1.06, 0.16, 7), MAT.rock, ice, (o, [s, lat, q], c, i) => { o.position.set(r.c(s) + lat, 0.05, -s); o.scale.set(q * 1.15, 1, q * 0.85); c.set(i % 3 ? '#e8f0f4' : '#c4dae2'); }, { shadow: false });

  /* the far side is the low sandy island: bare willows and a few boathouses, shut for the winter */
  { const list = []; for (let i = 0; i < few(64, 0.7); i++) { const s = -10 + i * (250 / few(64, 0.7)) + rand() * 3, o = 3 + rand() ** 1.6 * 34, X = r.c(s) - W - o; list.push([X, p.Y(X, s), -s, 5.4 + rand() * 3.6]); } bareTrees(p, list, { colour: '#7a6250' }); }
  for (const [s, o, k] of [[66, 6, '#8aa49c'], [84, 7, '#d8c8a0'], [118, 6, '#a8685a'], [150, 7, '#e2dccc'], [176, 6, '#8aa49c']]) { const X = r.c(s) - W - o, Y0 = p.Y(X, s); B.box(5, 2.4, 6, k, X, Y0 - 0.2, -s).at(gable(6, 1.9, 6.8), '#e6ebee', X, Y0 + 2.2, -s).at(gable(5, 1.5, 6.05), k, X, Y0 + 2.2, -s).box(0.1, 1.7, 2.2, dark(k, 0.62), X + 2.52, Y0 + 0.1, -s); }
  gulls(p, LITE ? 5 : 8, 126, W - 4, 11, 13);
}

export const r1922 = {
  len: 218, stop: 100, side: 1, view: { from: [-7.5, 6.4, 13], look: [11, 7.4, -15] }, tall: { from: [-5, 7, 13], look: [17.5, 8, -17] }, open: true,
  c: c22, w: () => W, hill: 2, hills: 0.3, seed: 122, trees: 26, ever: 0.9, lamp: 6, rocks: 60,
  clear: (x, s, side) => (side > 0 ? near(s) : 0),
  leaf: ['#8a7566', '#9a8470', '#766458'], spruce: '#31564f',
  ground: ['#8c857c', '#c9cdd2', '#a39b90', '#7c766e'], grass: ['#b09c74', '#9a8a68', '#c4b48c'],
  water: ['#0f3a4c', '#2f7484', '#ffd0a0', '#6c7c80'], sky: ['#1f6a94', '#8cc4cc', '#ffcf94'], sun: [-0.5, 0.1, '#ffd79a'], disc: 0.05,
  cloud: ['#ffd8b4', '#7c9cb0'], cover: 0.4, range: '#5c8494', shafts: 0.16, lift: '#3c5c74', light: ['#ffc68c', 3.1, [-11, 6, 8]], fill: ['#a4cce0', '#7c7470', 1.5], fog: '#e8ceb0',
  build,
};
