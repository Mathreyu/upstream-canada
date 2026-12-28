/**
 * Two river towns under a cliff. What the pictures rest on:
 * 1917, Quebec City, a December evening: the federal election was on 17 December 1917 and was mostly about forced service; women who were relatives of soldiers overseas, and military nurses, could vote (The Canadian Encyclopedia, "Election of 1917"; search summary on the Wartime Elections Act).
 *   The Château Frontenac stood above the lower town since 1893, of brick on grey stone with steep copper roofs and round towers; its high central tower came only in 1924, so it is missing here (Wikipedia, "Château Frontenac"). Lower town, port and terrace: McCord Stewart Museum photographs, about 1915 to 1918.
 *   No source read says where people voted in the lower town or what the weather was. The hall and the line of people are an ordinary polling day, with no names or posters. The riots of 1918 are not drawn.
 * 1931, the Ottawa River, late autumn: the round library of 1876 with 16 sides and flying buttresses stands on the cliff above the river, with the rebuilt Centre Block and the Peace Tower (finished 1927, sandstone, copper roof, four clocks) behind it
 *   (canada.ca pages on the Library of Parliament; Wikipedia, "Peace Tower"). Log booms lay on this river, and the E. B. Eddy pulp mill stood on the other bank (ottawariver.org, "Cultural Heritage"; McCord Stewart Museum, photograph of logs at E. B. Eddy, about 1930).
 *   No source was found for a relief line in Ottawa in 1931, so none is drawn: only a few people on the shore path.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { bend, dark, few, gable, hash, smooth } from '../../journey/kit.js';
import { animal } from '../../journey/settle.js';
import { crowd, figure, lady, lamp, moor, mow, pane, quay, smallBoat, soldier, spire, stand, tools, townHouse } from './parts.js';

/* ---------- 1917 ---------- */
const c17 = bend(4, 2, 1.7), old = (s) => smooth(104, 90, Math.abs(s - 132));
/** The hotel on the cliff as it was in 1917: long wings, round towers with cone roofs, rows of dormers. */
function hotel(B, G, x, y, z) {
  const brick = '#a8644c', stone = '#a8a298', roof = '#5f8574', white = '#dfe8f2', trim = '#d8cdb8';
  const wing = (dx, dz, d, w, h, peak, turn) => { B.box(d, h, w, brick, x + dx, y, z + dz).box(d + 0.3, 2, w + 0.3, stone, x + dx, y, z + dz).box(d + 0.3, 0.3, w + 0.3, trim, x + dx, y + h, z + dz); B.at(turn ? gable(w + 0.6, peak, d + 0.4) : gable(d + 0.6, peak, w + 0.4), roof, x + dx, y + h + 0.2, z + dz, turn ? { ry: Math.PI / 2 } : {}); if (!turn) B.at(gable(d * 0.32, peak * 0.3, w + 0.5), white, x + dx, y + h + 0.25 + peak * 0.72, z + dz); };
  const rows = (fx, dz, w, h, n) => { for (let k = 0; k < Math.floor((h - 1) / 2.2); k++) for (let i = 0; i < n; i++) { const lit = hash(i + dz, k * 7 + fx) < 0.5; (lit ? G : B).box(0.12, 1.15, 0.7, lit ? '#ffbe66' : '#39404e', x + fx - 0.02, y + 1.3 + k * 2.2, z + dz - w / 2 + ((i + 0.5) * w) / n, { boost: lit ? 1.8 : 1 }); } };
  const tower = (dx, dz, r, h, cone) => { const N = LITE ? 10 : 16; B.rod([x + dx, y - 1, z + dz], [x + dx, y + h, z + dz], r, brick, r, N).rod([x + dx, y - 1, z + dz], [x + dx, y + 2, z + dz], r + 0.15, stone, r + 0.15, N).rod([x + dx, y + h, z + dz], [x + dx, y + h + 0.5, z + dz], r + 0.35, trim, r + 0.35, N).at(new THREE.ConeGeometry(r + 0.4, cone, N), roof, x + dx, y + h + 0.5 + cone / 2, z + dz).at(new THREE.ConeGeometry((r + 0.4) * 0.34, cone * 0.34, N), white, x + dx, y + h + 0.54 + cone * 0.83, z + dz);
    for (let k = 0; k < Math.floor(h / 2.4); k++) for (const a of [-0.8, -0.25, 0.3, 0.85]) { const lit = hash(k, a * 9 + dz) < 0.5; (lit ? G : B).box(0.16, 1.1, 0.6, lit ? '#ffbe66' : '#39404e', x + dx - Math.cos(a) * r, y + 1.2 + k * 2.4, z + dz + Math.sin(a) * r, { ry: a, boost: lit ? 1.8 : 1 }); } };
  wing(0, 0, 8, 26, 9, 5.4); rows(-4, 0, 26, 9, 13); wing(1, -17, 9, 12, 7.4, 5.8, true); rows(-3.5, -17, 11, 7.4, 5); wing(1, 17.5, 10, 11, 10.6, 6, true); rows(-4, 17.5, 10, 10.6, 5); tower(-3, 11.6, 3.1, 11.6, 6.6); tower(-3, -11.4, 2.5, 9.6, 5.8); tower(-2.6, 23, 1.9, 9, 5); tower(-2.6, -23, 1.8, 7, 4.4);
  for (let i = 0; i < 9; i++) { const q = z - 9 + i * 2.25; B.box(1.4, 1.5, 1.1, trim, x - 3.1, y + 9.3, q).at(gable(1.5, 1, 1.9), roof, x - 3.1, y + 10.8, q, { ry: Math.PI / 2 }); const lit = i % 3 !== 1; (lit ? G : B).box(0.1, 0.9, 0.6, lit ? '#ffbe66' : '#39404e', x - 3.84, y + 9.6, q, { boost: lit ? 1.8 : 1 }); }
  for (const [dx, dz] of [[1, -6], [1, 5], [2, -18], [2, 18]]) B.box(1.2, 4.2, 2.2, brick, x + dx, y + 12, z + dz).box(1.4, 0.3, 2.4, white, x + dx, y + 16.2, z + dz);
}
export const r1917 = {
  len: 214, stop: 98, side: 1, snow: true, view: { from: [-7, 6.4, 13], look: [12.4, 7, -15] }, tall: { from: [-6, 6.6, 13.5], look: [12.6, 6.2, -15.5] },
  c: c17, w: () => 16, hill: 8, seed: 174, trees: 260, ever: 0.4, lamp: 18, rocks: 60,
  clear: (x, s, side) => (side > 0 ? old(s) * smooth(84, 76, x - c17(s)) : 0), raise: (dx, s, d) => (dx > 0 ? old(s) * (smooth(20.5, 26, d) * 9 + smooth(26, 60, d) * 2) : 0),
  leaf: ['#c4d2e6', '#aebfd8'], spruce: '#3c5a70',
  ground: ['#98a8c6', '#dde7f5', '#c6d3e8', '#6f7890'], grass: ['#8c8a86', '#a89f8c', '#cddbea'],
  water: ['#101f3c', '#2a4468', '#b48aa0', '#4a5c80'], sky: ['#17244e', '#4c5a92', '#d8929c'], sun: [-0.36, 0.26, '#eef0ff'], disc: 0.024,
  cloud: ['#b08fae', '#3c4474'], cover: 0.6, range: '#38426c', shafts: 0.05, lift: '#3c4874', light: ['#b4c0ee', 1.55, [-8, 13, 7]], fill: ['#8c98cc', '#4c5070', 1.55], fog: '#8c7494',
  build(p) {
    const { r, scene, B, G, drift, smoke } = p, { at } = tools(p), top = 1.5, x = (s, o) => r.c(s) + 16 + o;
    quay(p, { s0: 40, s1: 220, off1: 9, top, colour: '#dfe8f4', face: '#5f5650', edge: '#eef4fb', slabs: 3 }); mow(r, (px, s) => px > r.c(s) + 12 && px < r.c(s) + 42 && s > 38 && s < 222, []);
    /* the lower town at the foot of the cliff: stone and brick, steep roofs with dormers */
    const walls = ['#9c948a', '#a06a54', '#b8ac9a', '#8c7f78', '#ab7a5c', '#a49c94'];
    for (let i = 0; i < 17; i++) { const s = 52 + i * 9.4, hall = i === 7, X = x(s, 13.4 + (i % 3) * 0.5); if (hall) continue; townHouse(B, G, X, top - 0.3, -s, { w: 8.6, d: 7.6, floors: [3, 2, 3, 2, 2, 3][i % 6] - (i > 7 && i < 11 ? 1 : 0) || 2, fh: 2.5, wall: walls[i % 6], cover: '#54586a', peak: 3.2, snow: true, dormers: 2, chimney: 2, cols: 4, lit: 0.55, seed: i + 3, trim: '#d8d2c6', door: ['#4a3a34', '#2f4a4a', '#5a2f2c'][i % 3] }); if (i % 2) smoke(X + 0.4, top + 11.6, -s + 2.7, 4, '#b8b4cc'); }
    /* the hall where people vote: wide door, tall lit windows */
    const hs = 117.8, hx = x(hs, 13); B.box(9, 6, 11, '#b4a894', hx, top - 0.2, -hs).at(gable(11.8, 3.6, 9.6), '#e6eef8', hx, top + 5.8, -hs, { ry: Math.PI / 2 }).at(gable(10.6, 3.1, 9.7), '#b4a894', hx, top + 5.8, -hs, { ry: Math.PI / 2 }).box(9.3, 0.3, 11.3, '#e8e0d0', hx, top + 5.6, -hs);
    for (const q of [-4, -2.5, 2.5, 4]) pane(B, G, hx - 4.5, top + 1.3, -hs + q, { w: 0.95, h: 2.7, trim: '#e8e0d0', lit: true }); G.box(0.12, 2.7, 1.7, '#ffcf86', hx - 4.52, top, -hs, { boost: 2 }); for (const q of [-1.05, 1.05]) B.box(0.5, 3, 0.3, '#e8e0d0', hx - 4.6, top, -hs + q); B.box(0.9, 0.3, 2.8, '#eef4fb', hx - 4.8, top + 2.95, -hs).box(1.4, 0.24, 3, '#b8b2a8', hx - 5.1, top - 0.02, -hs); pane(B, G, hx - 4.5, top + 6.4, -hs, { w: 1.1, h: 1.3, trim: '#e8e0d0', lit: true });
    { const l = new THREE.PointLight('#ffb765', 60, 20, 1.6); l.position.set(hx - 7, top + 2.6, -hs); scene.add(l); }
    /* the church of the lower town, and the hotel on the cliff */
    spire(B, x(166, 18), top, -166, { w: 3.6, h: 12, point: 8, wall: '#a49c90', cover: '#e2eaf5', n: 8 }); hotel(B, G, x(156, 36), p.Y(x(156, 36), 156) - 0.6, -156);
    for (let s = 74; s < 212; s += 2.2) B.rod([x(s, 24.8), p.Y(x(s, 25.6), s) - 0.2, -s], [x(s, 24.8), p.Y(x(s, 25.6), s) + 1.1, -s], 0.05, '#3a4458', 0.05, 3); for (let s = 74; s < 212; s += 8.8) { const X = x(s, 25.4); lamp(B, G, [X, p.Y(X, s), -s], { h: 2.6, lit: true, post: '#3a4458' }); }
    /* people waiting to vote: most are men; some are women with a husband, son or brother in the army, and a nurse */
    const coat = (i) => figure({ skin: ['#e0ac84', '#e6b894', '#d8a27a'][i % 3], hair: ['#3a2a20', '#6b4a34', '#8f8a86'][i % 3], top: ['#33363f', '#4a3c34', '#3a4450', '#54483a'][i % 4], low: '#2a2a30', coat: ['#33363f', '#4a3c34', '#3a4450', '#54483a'][i % 4], cap: ['#26262c', '#4a3428', '#6b5a48'][i % 3], shoes: '#1c1a1e' });
    const dame = (i) => lady({ skin: ['#e6b894', '#e0ac84', '#eac3a2'][i % 3], hair: ['#5a3a26', '#8a5a34', '#2a1e1a'][i % 3], top: ['#6a3c4a', '#35506a', '#5a5f48'][i % 3], hat: ['#3a2a34', '#26303e', '#3a3c30'][i % 3], trim: '#cfc4b4' });
    const queue = [coat(0), coat(1), dame(0), coat(2), dame(1), coat(3), soldier('#e0ac84', { coat: '#7d683e' }), coat(4), lady({ skin: '#e6b894', hair: '#f4f2ec', top: '#3a4a74', trim: '#f4f2ec' }), coat(5), dame(2), coat(6)].slice(0, LITE ? 10 : 12);
    queue.forEach((look, i) => { const s = hs - 1.4 - i * 1.22, o = 7.3 - Math.min(1.6, i * 0.35) + (i % 2) * 0.2; stand(p, [x(s, o), top, -s], look, 1.8 + (i % 3) * 0.05); });
    [[121.6, 5.2, coat(7)], [122.8, 5.6, coat(8)], [124.4, 6.8, dame(1)], [94.8, 3.4, coat(2)], [130.6, 4, coat(0)]].forEach(([s, o, look]) => stand(p, [x(s, o), top, -s], look, 1.82));
    for (let s = 62; s < 200; s += 15) lamp(B, G, [x(s, 1.4), top, -s], { lit: true, post: '#2c3444' });
    /* a horse and sleigh */
    { const s = 131, X = x(s, 3), g = new THREE.Group(); g.position.set(X, top, -s); g.rotation.y = 0.14; scene.add(g); animal(r, g, 'horse', 0, 0, -2.6, 0, { colour: '#5a3a2c' }); const K = new THREE.Group(); g.add(K); for (const q of [-0.5, 0.5]) { B.rod([X + q, top + 0.12, -s - 1.2], [X + q, top + 0.12, -s + 1.5], 0.06, '#2c2a30', 0.06, 4).rod([X + q, top + 0.12, -s - 1.2], [X + q, top + 0.6, -s - 1.6], 0.06, '#2c2a30', 0.06, 4).rod([X + q, top + 0.8, -s - 0.8], [X + q * 0.8, top + 0.9, -s - 3.4], 0.04, '#6a4a34', 0.04, 4); } B.box(1.2, 0.5, 2, '#7a2f2c', X, top + 0.4, -s + 0.2).box(1.2, 0.7, 0.3, '#7a2f2c', X, top + 0.9, -s + 1.1).box(1, 0.2, 0.7, '#c9b48a', X, top + 0.9, -s + 0.6); }
    /* ice on the river */
    const ice = []; for (let i = 0; i < (LITE ? 70 : 130); i++) { const s = 60 + hash(i, 1) * 150, lat = -15 + hash(i, 2) * 30; if (s < 124 && Math.abs(lat + 0.6) < 3.4) continue; ice.push([s, lat, 0.7 + hash(i, 3) ** 2 * 2.6]); }
    p.inst(new THREE.CylinderGeometry(1, 0.94, 0.3, 7), MAT.rock, ice, (o, [s, lat, q], c, i) => { o.position.set(r.c(s) + lat, 0.06, -s); o.scale.set(q * 1.2, 1, q * 0.8); c.set(i % 3 ? '#e4edf8' : '#c4d2e8'); }, { shadow: false });
    drift(few(420, 0.5), { colours: ['#ffffff', '#dfe8fa'], size: 0.11, vel: [0.35, -0.85, 0.2], box: [54, 24, 50], sway: 1 });
  },
};

/* ---------- 1931 ---------- */
const c31 = bend(4, 2, 0.4), hillTop = (s) => smooth(98, 78, Math.abs(s - 150));
function parliament(B, G, x, y, z) {
  const st = '#a08a62', dk = '#75654e', cu = '#4a8470', win = '#3a4048', cream = '#d8caa8';
  /* the library: two round drums, a cone roof, buttresses with pinnacles all around */
  const lx = x - 9, N = 16; B.rod([lx, y - 2, z], [lx, y + 5, z], 6.2, st, 6.2, N).rod([lx, y + 5, z], [lx, y + 5.4, z], 6.5, cream, 6.5, N).at(new THREE.CylinderGeometry(4.3, 6.5, 1.8, N), cu, lx, y + 6.3, z).rod([lx, y + 6.8, z], [lx, y + 10, z], 4.2, st, 4.2, N).rod([lx, y + 10, z], [lx, y + 10.4, z], 4.6, cream, 4.6, N).at(new THREE.CylinderGeometry(0.8, 4.7, 5, N), cu, lx, y + 12.9, z).rod([lx, y + 15.3, z], [lx, y + 17, z], 0.85, cream, 0.85, 8).at(new THREE.ConeGeometry(1.1, 2.6, 8), cu, lx, y + 18.3, z);
  for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2 + 0.2, u = Math.cos(a), v = Math.sin(a); B.rod([lx + u * 7.2, y - 2, z + v * 7.2], [lx + u * 7.2, y + 6.4, z + v * 7.2], 0.42, dk, 0.36, 4).at(new THREE.ConeGeometry(0.5, 1.7, 4), dk, lx + u * 7.2, y + 7.2, z + v * 7.2).rod([lx + u * 7.1, y + 6, z + v * 7.1], [lx + u * 4.3, y + 8.8, z + v * 4.3], 0.22, dk, 0.2, 4); const b = a + Math.PI / N; for (const [q, h, r, k] of [[1.2, 2.6, 6.22, 0.9], [7.6, 1.7, 4.22, 0.7]]) B.box(0.16, h, k, win, lx + Math.cos(b) * r, y + q, z + Math.sin(b) * r, { ry: -b }); }
  /* the Centre Block behind it */
  const bx = x + 9, L = 52; B.box(10, 9, L, st, bx, y - 1, z).box(10.3, 0.35, L + 0.3, cream, bx, y + 7.9, z).at(gable(10.6, 3.4, L + 0.4), cu, bx, y + 8.2, z); for (const q of [-24, -9.5, 9.5, 24]) B.box(11.4, 11, 5, st, bx - 0.4, y - 1, z + q).at(new THREE.ConeGeometry(4.2, 4.6, 4), cu, bx - 0.4, y + 12.3, z + q, { ry: Math.PI / 4 });
  for (let k = 0; k < 3; k++) for (let i = 0; i < 24; i++) { const q = z - 24 + i * 2.09; if ([-24, -9.5, 9.5, 24].some((e) => Math.abs(q - z - e) < 2.6)) { B.box(0.14, 1.5, 0.8, win, bx - 6.12, y + 0.5 + k * 2.7, q); continue; } B.box(0.14, 1.5, 0.8, win, bx - 5.02, y + 0.5 + k * 2.7, q).box(0.12, 0.2, 1.1, cream, bx - 5.04, y + 2.05 + k * 2.7, q); }
  for (let i = 0; i < 12; i++) B.box(1.1, 1.2, 0.9, st, bx - 4.2, y + 8.6, z - 22 + i * 4).at(gable(1.1, 0.8, 1.5), cu, bx - 4.2, y + 9.8, z - 22 + i * 4, { ry: Math.PI / 2 });
  /* the Peace Tower on the far side of the block */
  const tx = bx + 9, w = 5; B.box(w, 25.4, w, st, tx, y - 1, z); for (const a of [-1, 1]) for (const b of [-1, 1]) B.box(1.15, 26.8, 1.15, dark(st, 0.92), tx + (a * w) / 2, y - 1, z + (b * w) / 2).at(new THREE.ConeGeometry(0.8, 2.6, 4), dk, tx + (a * w) / 2, y + 27, z + (b * w) / 2, { ry: Math.PI / 4 });
  for (const q of [-0.95, 0.95]) B.box(0.2, 6.4, 1.1, win, tx - w / 2 - 0.04, y + 11.5, z + q); B.box(w + 0.8, 0.4, w + 0.8, cream, tx, y + 19.4, z).box(w + 0.9, 0.45, w + 0.9, cream, tx, y + 25.8, z).at(new THREE.CylinderGeometry(1.75, 1.75, 0.3, 20), '#f4efe0', tx - w / 2 - 0.1, y + 22.8, z, { rz: Math.PI / 2 }).at(new THREE.CylinderGeometry(1.95, 1.95, 0.16, 20), dk, tx - w / 2 - 0.05, y + 22.8, z, { rz: Math.PI / 2 }).box(0.1, 1.2, 0.18, '#22242c', tx - w / 2 - 0.3, y + 22.8, z).box(0.1, 0.18, 0.95, '#22242c', tx - w / 2 - 0.3, y + 22.72, z - 0.45);
  B.at(new THREE.ConeGeometry(3.4, 7.4, 4), cu, tx, y + 28.2, z, { ry: Math.PI / 4 }).rod([tx, y + 31.6, z], [tx, y + 34, z], 0.09, '#d8caa8', 0.05, 4);
}
export const r1931 = {
  len: 214, stop: 98, side: 1, view: { from: [-7, 6.6, 13], look: [12.2, 7.2, -18] }, tall: { from: [-6.4, 6.8, 13.5], look: [14.5, 6.4, -17] },
  c: c31, w: () => 17, hill: 9, seed: 13, trees: 340, ever: 0.34, woods: 1.3, lamp: 0, rocks: 210, hills: 0.7,
  clear: (x, s, side) => { const o = x - c31(s) - 17; return side > 0 && s > 96 && s < 214 && o < 72 && (o > 18 || (s > 104 && s < 178 && hash(Math.floor(s / 5), Math.floor(o / 4)) > 0.12) || hash(Math.floor(s / 7), Math.floor(o / 6)) > 0.3) ? 1 : 0; }, raise: (dx, s, d) => (dx > 0 ? hillTop(s) * smooth(4, 21, d) * (9 - smooth(4, 58, d) * 7) : 0),
  leaf: ['#b0743c', '#8f6a44', '#c08a48', '#7a6450', '#a05a34'], spruce: '#2c5248',
  ground: ['#a89880', '#968a5c', '#a88a58', '#84786a'], grass: ['#b49a5c', '#a08a54', '#c4ac6c'],
  water: ['#1a3244', '#46667a', '#f0dcb8', '#6f7468'], sky: ['#5a86b4', '#a8bccc', '#f4dcae'], sun: [-0.42, 0.2, '#fff0c4'], disc: 0.03,
  cloud: ['#f8ead0', '#9aa4b4'], cover: 0.57, range: '#6a7484', shafts: 0.12, lift: '#50607c', light: ['#ffe2b0', 2.7, [-11, 8, 7]], fill: ['#c4d0e0', '#94805c', 1.5], fog: '#e8d6b6',
  build(p) {
    const { r, scene, B, G, drift, inst } = p, { at } = tools(p), x = (s, o) => r.c(s) + 17 + o; scene.fog.near = LITE ? 66 : 58; scene.fog.far = LITE ? 180 : 190; // clear enough to see Parliament
    parliament(B, G, x(165, 36), p.Y(x(165, 29), 165) - 0.3, -165);
    /* grey rock where the cliff is steep */
    const rock = []; for (let i = 0; i < (LITE ? 60 : 120); i++) { const s = 84 + hash(i, 1) * 104, o = 7 + hash(i, 2) * 13; rock.push([...at(s, o), 0.6 + hash(i, 3) * 1.3]); } inst(new THREE.IcosahedronGeometry(1, 1), MAT.rock, rock, (o, [X, Y, z, q], c, i) => { o.position.set(X + 0.5, Y - q * 0.3, z); o.scale.set(q * 1.5, q * 1.05, q * 2); o.rotation.set(0.2, i * 2, (i % 5) * 0.1 - 0.2); c.set(['#9a9284', '#8a857c', '#a89c88'][i % 3]); });
    /* logs that wait for the mill, held together by a ring of chained timbers */
    const logs = []; for (let i = 0; i < (LITE ? 130 : 250); i++) { const s = 99 + hash(i, 1) * 52, lat = 6.2 + hash(i, 2) * 8.8; logs.push([s, lat, 2.4 + hash(i, 3) * 1.8, (hash(i, 4) - 0.5) * 0.7]); }
    inst(new THREE.CylinderGeometry(0.24, 0.27, 1, 7), MAT.wood, logs, (o, [s, lat, l, a], c, i) => { o.position.set(r.c(s) + lat, 0.04 + (i % 4) * 0.03, -s); o.rotation.set(Math.PI / 2, a - 0.05, 0, 'YXZ'); o.scale.set(1, l, 1); c.set(['#b08a62', '#9a7450', '#c49c70', '#84684c'][i % 4]); });
    const ring = [[97, 15.6], [97.4, 11], [98.4, 6.6], [102, 4.9], [108, 4.7], [114, 4.8], [120, 4.8], [126, 4.8], [132, 4.9], [138, 5.1], [144, 5.4], [150, 6.4], [154, 9.6], [155.4, 15.4]]; for (let i = 1; i < ring.length; i++) { const [a, m] = ring[i - 1], [b, n] = ring[i]; B.rod([r.c(a) + m, 0.12, -a], [r.c(b) + n, 0.12, -b], 0.3, '#7a5a40', 0.3, 7); }
    moor(p, smallBoat({ len: 6.2, w: 0.9, h: 0.65, colour: '#5a6a5a', inside: '#a08a68', oars: true }), 95.4, 12.4, { turn: 1.2 });
    /* the path along the shore, and a few people in winter coats */
    for (let s = 76; s < 176; s += 2) { const a = at(s, 3.4), b = at(s + 2, 3.4), a2 = at(s, 5), b2 = at(s + 2, 5); B.quad([a[0], a[1] + 0.07, a[2]], [a2[0], a2[1] + 0.07, a2[2]], [b2[0], b2[1] + 0.07, b2[2]], [b[0], b[1] + 0.07, b[2]], '#b8a684'); }
    const man = (k, cap, i) => figure({ skin: ['#e0ac84', '#d8a27a', '#e6b894'][i % 3], hair: ['#3a2a20', '#6b5a50'][i % 2], top: k, low: '#33333a', coat: k, cap, shoes: '#241e1e' });
    [[104, 4.2, man('#4a4640', '#3a3430', 0)], [105.4, 4.6, man('#5f5444', '#4a4238', 1)], [113, 4, man('#3c4450', '#2c2c34', 2)], [121.4, 4.4, figure({ skin: '#e6b894', hair: '#5a3a26', top: '#7a4a44', low: '#7a4a44', coat: '#7a4a44', legs: 'skirt', style: 'bun', shoes: '#2c2226' })], [122.4, 4.2, man('#54483c', '#3a3430', 3)], [133, 4.4, man('#4a4c44', '#5a5040', 4)], [96.6, 4.2, man('#5a4a3c', '#2c2c34', 5)]].forEach(([s, o, look], i) => stand(p, at(s, o), look, 1.8 + (i % 2) * 0.06));
    for (const s of [101, 117, 128]) { const [X, Y, z] = at(s, 6); B.box(0.5, 0.08, 1.8, '#7a5a40', X, Y + 0.45, z).box(0.4, 0.45, 0.12, '#3a3a40', X, Y, z - 0.7).box(0.4, 0.45, 0.12, '#3a3a40', X, Y, z + 0.7); }
    drift(few(60), { colours: ['#c08a48', '#a05a34', '#d8a858'], size: 0.11, vel: [0.8, -0.4, 0.25], box: [50, 16, 46], sway: 2 });
  },
};
