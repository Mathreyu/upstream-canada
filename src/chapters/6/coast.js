/**
 * Three fishing coasts. What the pictures rest on:
 * 1939, the Atlantic coast of Nova Scotia, a June evening: a white lighthouse with a red top on bare granite, as at Peggy's Cove, where the present tower dates from 1915 (Parks Canada heritage record; Wikipedia, "Peggy's Cove"). The St. Louis sailed to Cuba and back to Europe (United States Holocaust Memorial Museum),
 *   so there is no ship on this sea, and nobody on the shore.
 * 1942, Steveston, a rainy March day: the navy took more than a thousand fishing boats from Japanese Canadians and gathered them at Steveston (Canadian War Museum; other counts are about 1,200 and 1,337). About 60 boats stand for them. Houses on posts beside the dyke, a wooden boardwalk, canneries on piles over the water
 *   (Landscapes of Injustice, interview with Wally Paulik; Richmond Archives; Wikipedia, "Steveston"). No source read describes the boats in detail, so they are plain: a white hull and a small cabin. No people are drawn and no sign of who took them. The weather is a choice, not a record.
 * 1948, a Newfoundland harbour, a July morning: stages, the wooden sheds on posts where fish was landed and split, painted with red ochre and fish oil; flakes, platforms of poles where split cod dried; punts and dories; wooden houses of two floors
 *   (Wikipedia, "Fishing stage"; Jarvis and Barrett, "The Historical Use of Ochre Pigments in Newfoundland and Labrador", 2019; Heritage NL and Parks Canada on Tilting). It is not one real village.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, few, gable, hash, smooth } from '../../journey/kit.js';
import { crates, figure, gulls, moor, mow, pane, smallBoat, spire, stand, tools, townHouse, wharf } from './parts.js';

/* ---------- 1939 ---------- */
const b39 = bend(4, 2, 5.1), opens = (s) => 78 * smooth(104, 196, s), c39 = (s) => b39(s) - opens(s);
export const r1939 = {
  len: 216, stop: 84, side: 1, view: { from: [-6, 6, 12.5], look: [8.6, 4.4, -18] }, tall: { from: [-5, 6.2, 13], look: [9.4, 4.4, -16] },
  c: c39, w: (s) => 16 + opens(s), hill: 1.6, seed: 239, trees: 60, ever: 1, lamp: 14, rocks: 320, hills: 0, open: true,
  clear: (x, s) => (s > 40 ? 1 : 0), raise: (dx, s, d) => (dx > 0 ? smooth(1, 12, d) * 2.3 * smooth(214, 176, s) + 2 * Math.exp(-(((s - 141) / 13) ** 2) - ((d - 11) / 8) ** 2) : 0),
  leaf: ['#5a6a4c'], spruce: '#24443f',
  ground: ['#a89c94', '#a49a92', '#8f9078', '#9a928e'], grass: ['#7f8a64', '#94946c'],
  water: ['#14243e', '#36506e', '#e8a08c', '#54606c'], sky: ['#2a3c70', '#7c7ca4', '#f0a68c'], sun: [-0.55, 0.05, '#ffc49a'], disc: 0.03,
  cloud: ['#e0a09c', '#565a86'], cover: 0.66, range: '#4a5478', shafts: 0.05, lift: '#3f4870', light: ['#ffb898', 1.75, [-11, 6, 5]], fill: ['#a0a8d0', '#6a6070', 1.45], fog: '#d89c94',
  build(p) {
    const { r, scene, B, G, drift, inst } = p, { at } = tools(p); mow(r, (x, s) => hash(Math.round(x * 2), Math.round(s * 2)) > 0.25, [MAT.needle, MAT.wood, MAT.rock]);
    /* rounded granite */
    const big = []; for (let i = 0; i < (LITE ? 90 : 170); i++) { const s = 60 + hash(i, 1) * 128, off = hash(i, 2) ** 1.3 * 26 + 0.2; const [x, y, z] = at(s, off); if (Math.hypot(s - 141, off - 10) < 4) continue; big.push([x, y, z, 0.8 + hash(i, 3) ** 2 * 2.5]); }
    inst(new THREE.IcosahedronGeometry(1, 2), MAT.rock, big, (o, [x, y, z, q], c, i) => { o.position.set(x, y - q * 0.12, z); o.scale.set(q * 1.5, q * 0.62, q * 1.15); o.rotation.set(0, i * 1.3, (hash(i, 6) - 0.5) * 0.3); c.set(['#b0a49e', '#a0968f', '#bcaea2', '#8f8a8a'][i % 4]); });
    /* the lighthouse: eight white sides, a red gallery and lantern */
    const [x, y0, z] = at(141, 10), y = y0 - 0.4, red = '#b83a30'; B.rod([x, y, z], [x, y + 0.7, z], 2.5, '#a8a29a', 2.4, 8).rod([x, y + 0.6, z], [x, y + 10, z], 2.1, '#f4f0e8', 1.3, 8).rod([x, y + 10, z], [x, y + 10.4, z], 1.5, '#f4f0e8', 2.2, 8).rod([x, y + 10.4, z], [x, y + 10.6, z], 2.2, red, 2.2, 8).at(new THREE.ConeGeometry(1.45, 1.3, 8), red, x, y + 13.2, z).ball(0.25, red, x, y + 14, z);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.39; B.rod([x + Math.cos(a) * 1.12, y + 10.5, z + Math.sin(a) * 1.12], [x + Math.cos(a) * 1.12, y + 12.6, z + Math.sin(a) * 1.12], 0.07, red, 0.07, 4).rod([x + Math.cos(a) * 2.1, y + 10.6, z + Math.sin(a) * 2.1], [x + Math.cos(a) * 2.1, y + 11.5, z + Math.sin(a) * 2.1], 0.05, red, 0.05, 4); const b = a + Math.PI / 4; B.rod([x + Math.cos(a) * 2.1, y + 11.5, z + Math.sin(a) * 2.1], [x + Math.cos(b) * 2.1, y + 11.5, z + Math.sin(b) * 2.1], 0.05, red, 0.05, 4); } G.rod([x, y + 10.6, z], [x, y + 12.4, z], 0.8, new THREE.Color('#ffdca0').multiplyScalar(1.7), 0.8, 8);
    B.box(0.14, 2, 1, red, x - 2.03, y + 0.7, z + 0.1, { rz: -0.08 }); for (const h of [4, 7]) B.box(0.14, 0.9, 0.55, '#3a4454', x - 2.06 + h * 0.085, y + h, z + 0.05);
    { const l = new THREE.PointLight('#ffd49a', 70, 34, 1.5); l.position.set(x, y + 11.6, z); scene.add(l); r.updates.push((t) => { l.intensity = 40 + 40 * Math.max(0, Math.sin(t * 0.8)); }); }
    /* one grey shed and two boats pulled up for the night */
    { const [X, Y0, Z] = at(105, 6.6); townHouse(B, G, X, Y0 - 0.2, Z, { w: 6.4, d: 5, floors: 1, fh: 2.7, wall: '#8f8a86', cover: '#5a545a', roof: 'across', peak: 2.3, cols: 3, boards: true, chimney: 0, trim: '#c4beb4', door: '#5a4a44' }); }
    for (const [s, o, a, k] of [[97.4, 2, 1.1, '#d0a84c'], [100.6, 2.4, 1.3, '#5f7f74']]) { const m = smallBoat({ colour: k }), [X, Y, Z] = at(s, o); m.position.set(X, Y + 0.2, Z); m.rotation.set(0, a, 0.1); scene.add(m); }
    drift(few(30), { colours: ['#ffe0c8'], size: 0.06, vel: [0.5, 0.02, 0.2], box: [50, 10, 50], sway: 1.5 });
  },
};

/* ---------- 1942 ---------- */
const c42 = bend(3, 1.5, 2.9), WF = 27;
/** The same plain fishing boat many times: bow at -z, a cabin towards the bow, a low mast and a net roller at the stern. */
function gillnetter() {
  const m = smallBoat({ len: 7.6, w: 1.12, h: 0.95, lift: 0.5, colour: '#ffffff', trim: '#cfc8ba', deck: '#a8a094', cabin: { z: -0.12, l: 2.1, h: 1.25, colour: '#f4f0e6', roof: '#8f9698' }, mast: { z: 0.06, h: 3.4 }, n: LITE ? 6 : 9 }), b = new Bag();
  b.rod([-0.62, 1.35, 2.5], [0.62, 1.35, 2.5], 0.26, '#a48a66', 0.26, 7); for (const q of [-0.66, 0.66]) b.box(0.1, 0.75, 0.3, '#8a8a88', q, 0.85, 2.5); b.box(1.1, 0.2, 1.3, '#7f7668', 0, 0.86, 1.05); const g = m.geometry; const all = new THREE.BufferGeometry(), extra = b.mesh().geometry; for (const k of ['position', 'normal', 'color']) { const u = g.attributes[k].array, v = extra.attributes[k].array, w = new Float32Array(u.length + v.length); w.set(u); w.set(v, u.length); all.setAttribute(k, new THREE.BufferAttribute(w, 3)); } return all;
}
export const r1942 = {
  len: 216, stop: 92, side: 1, view: { from: [-5, 7.4, 12.5], look: [12.4, 1.7, -13.5] }, tall: { from: [-2.6, 7.8, 13], look: [12, 0.9, -11.5] }, open: true, hills: 0.35,
  c: c42, w: () => WF, hill: 1.2, seed: 242, trees: 170, ever: 0.25, lamp: 6, rocks: 40,
  clear: (x, s, side) => { const o = Math.abs(x - c42(s)) - WF; return side > 0 && s > 54 && s < 214 && o < 30 ? 1 : o > 9 && hash(Math.floor(s / 9), side) > 0.45 ? 1 : 0; }, raise: (dx, s, d) => (dx > 0 ? smooth(1.5, 4.5, d) * 0.9 : 0),
  leaf: ['#8a8474', '#94907c', '#7a7868'], spruce: '#34504a',
  ground: ['#8a8070', '#94906c', '#a09874', '#7f7c68'], grass: ['#a89c70', '#94905f', '#b8ac84'],
  water: ['#2c3a40', '#5a6a6c', '#c0c6c4', '#6c6c5c'], sky: ['#8a96a0', '#a8b0b4', '#c8ccc8'], sun: [0.3, 0.42, '#e4e6e0'], disc: 0.0001,
  cloud: ['#c4c8c8', '#8f979c'], cover: 0.4, range: '#7c888c', shafts: 0, lift: '#566068', light: ['#e0e4e4', 1.35, [-6, 14, 6]], fill: ['#c8d0d4', '#8a867c', 1.85], fog: '#bcc2c2',
  build(p) {
    const { r, scene, B, G, drift } = p, x = (s, o) => r.c(s) + WF + o, top = 1.9; mow(r, (px, s) => { const o = px - r.c(s) - WF; return s > 60 && s < 210 && o > -2 && o < 3.4; }, [MAT.leaf, MAT.needle, MAT.wood]);
    /* the boats, side by side in long rows, tied to each other */
    const list = [], step = 2.55; for (const [lat, n, from] of [[8.6, 27, 101], [17.4, 31, 98]]) for (let i = 0; i < n; i++) if (hash(i, lat) > 0.05) list.push([from + i * step, lat + (hash(i, 7) - 0.5) * 0.9, i]); const geo = gillnetter();
    const m = new THREE.InstancedMesh(geo, MAT.moving, list.length), o = new THREE.Object3D(), c = new THREE.Color(); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); list.forEach((e, i) => m.setColorAt(i, c.set(['#f0ece2', '#dfe4e0', '#e8e0cc', '#c8d4d0', '#f4f0e8', '#d8dcd8', '#b8c8c4'][Math.floor(hash(i, 5) * 7)])));
    const sway = (t) => { list.forEach(([s, lat, i], k) => { o.position.set(r.c(s) + lat, 0.06 + Math.sin(t * 0.9 + k * 0.7) * 0.05, -s); o.rotation.set(Math.sin(t * 0.7 + k) * 0.01, Math.PI / 2 + (hash(i, lat) - 0.5) * 0.08, Math.sin(t * 0.8 + k * 0.6) * 0.03, 'YXZ'); o.updateMatrix(); m.setMatrixAt(k, o.matrix); }); m.instanceMatrix.needsUpdate = true; }; sway(0); r.updates.push(sway);
    for (const [lat, a, b] of [[12.6, 99, 170], [21.6, 96, 176]]) for (let s = a; s < b; s += 10) { const X = r.c(s) + lat; B.rod([X, -1.6, -s], [X, 2.7, -s], 0.2, '#5a5248', 0.17, 6).rod([X, 1.1, -s], [r.c(Math.min(b, s + 10)) + lat, 1.1, -Math.min(b, s + 10)], 0.05, '#a89c80', 0.05, 3); }
    /* a wooden walk on posts, and houses on posts behind it */
    for (let s = 72; s < 204; s += 6) wharf(B, x(s + 3, -1.6), x(s + 3, 1.4), -(s + 6.05), -s, top, { colour: '#8f887c', post: '#5f584e', posts: 2.7 });
    const wall = ['#8f8a80', '#a09a8c', '#7f8480', '#b0a490', '#8a7a6c'];
    for (let i = 0; i < (LITE ? 12 : 14); i++) { const s = 76 + i * 9, X = x(s, 7.4 + (i % 2) * 0.8), Y = top + 0.15; townHouse(B, G, X, Y, -s, { w: 6.4, d: 6.6, floors: i % 3 === 1 ? 2 : 1, fh: 2.6, wall: wall[i % 5], cover: ['#5f6266', '#6a5f58'][i % 2], roof: i % 2 ? 'across' : 'along', peak: 2.2, cols: 3, boards: true, chimney: 1, trim: '#c8c2b4', door: ['#54504a', '#5f4a40', '#48545a'][i % 3], base: '#7a7468', seed: i, win: { glass: '#2c343c' } }); for (const q of [-2.8, 0, 2.8]) for (const e of [-3, 0, 3]) B.rod([X + e, 0, -s + q], [X + e, Y, -s + q], 0.13, '#5f584e', 0.13, 5); for (let k = 0; k < 3; k++) B.box(0.34, 0.12, 1.3, '#8f887c', X - 3.6 - k * 0.36, Y - 0.05 - k * 0.05, -s + 0.2); }
    for (let i = 0; i < 5; i++) { const s = 90 + i * 25, X = x(s, 19 + (i % 2) * 3); townHouse(B, G, X, 1.9, -s, { w: 7, d: 6.6, floors: 2, fh: 2.5, wall: wall[(i + 2) % 5], cover: '#5f6266', roof: i % 2 ? 'along' : 'across', peak: 2.4, cols: 3, boards: true, trim: '#c8c2b4', seed: i + 30, win: { glass: '#2c343c' } }); }
    /* empty net racks, and a cannery on piles farther on */
    for (const s0 of [84.5, 111, 138]) for (let i = 0; i < 4; i++) { const s = s0 + i * 1.6, X = x(s, 2.6); B.rod([X, 1, -s], [X, 3.3, -s], 0.08, '#6a6256', 0.07, 4); if (i) for (const h of [2.2, 3.1]) B.rod([X, h, -s], [x(s - 1.6, 2.6), h, -s + 1.6], 0.06, '#7a7264', 0.06, 4); }
    { const s = 192, X = x(s, -2); B.box(18, 6.4, 24, '#8a8478', X, 1.8, -s).at(gable(19, 4.6, 25), '#6a6c6e', X, 8.2, -s).box(18.2, 0.3, 24.2, '#b8b2a4', X, 5.2, -s); for (let i = 0; i < 9; i++) for (const h of [2.8, 6]) B.box(0.14, 1.1, 1, '#343c42', X - 9.02, h, -s - 10 + i * 2.5); for (let a = -8; a <= 8; a += 4) for (let b = -11; b <= 11; b += 5.5) B.rod([X + a, -1.6, -s + b], [X + a, 1.8, -s + b], 0.24, '#5a5248', 0.22, 5); B.rod([X + 5, 8, -s + 6], [X + 5, 19, -s + 6], 0.7, '#8a7a70', 0.55, 8); }
    drift(few(700, 0.45), { colours: ['#e4eaec', '#c8d0d4'], size: 0.05, vel: [0.9, -13, 0.3], box: [46, 22, 40], sway: 0.1 });
  },
};

/* ---------- 1948 ---------- */
const c48 = bend(5, 2, 3.3), cove = (s) => smooth(96, 78, Math.abs(s - 132));
export const r1948 = {
  len: 214, stop: 96, side: 1, view: { from: [-6.4, 6.4, 12.5], look: [13, 4.2, -14] }, tall: { from: [-5, 6.6, 13], look: [13, 4, -13] }, open: true, hills: 0.8,
  c: c48, w: () => 17, hill: 9, seed: 248, trees: 90, ever: 1, woods: 1.1, lamp: 0, rocks: 260,
  clear: (x, s, side) => (side > 0 ? cove(s) * smooth(66, 54, x - c48(s)) : 0), raise: (dx, s, d) => (dx > 0 ? cove(s) * (smooth(6, 40, d) * 8.5) : 0),
  leaf: ['#6f9a48', '#8aac54'], spruce: '#2a5c48',
  ground: ['#a8a298', '#8aa85a', '#a4ac6c', '#8f8c80'], grass: ['#94b45c', '#b0bc6c', '#7a9c50'],
  water: ['#0c3f66', '#2482a8', '#d0ecf4', '#6f8c88'], sky: ['#1c62b8', '#62b0e6', '#d8eef2'], sun: [0.3, 0.34, '#fff4d0'], disc: 0.03,
  cloud: ['#ffffff', '#b4cce0'], cover: 0.63, range: '#5a86a0', shafts: 0.1, lift: '#3c5c88', light: ['#fff2d4', 3, [-8, 13, 8]], fill: ['#cfe6f6', '#94a070', 1.6], fog: '#cfe4ec',
  build(p) {
    const { r, scene, B, G, drift, inst, smoke } = p, { at } = tools(p), x = (s, o) => r.c(s) + 17 + o, ochre = ['#9a3a2c', '#8a3228', '#a8452f', '#7f3a30'];
    mow(r, (px, s) => { const o = px - r.c(s) - 17; return s > 90 && s < 190 && o > -8 && o < 4.6; }, [MAT.rock]);
    /* stages: a shed at the end of a deck of poles, over the water */
    const stage = (s, k, w = 6.4, o0 = -7) => { const cx = x(s, o0 + 2.6), Y = 1.7; wharf(B, x(s, o0 - 2.4), x(s, 2.4), -s - w / 2 - 0.5, -s + w / 2 + 0.5, Y, { colour: '#a89a84', post: '#6f6250', gap: 0.42, posts: 2.2 }); const z = -s; B.box(6.2, 2.7, w - 0.6, k, cx + 1.4, Y, z).at(gable(w + 0.2, 2.2, 6.8), '#6a625c', cx + 1.4, Y + 2.7, z, { ry: Math.PI / 2 }).at(gable(w - 0.7, 1.8, 6.84), k, cx + 1.4, Y + 2.7, z, { ry: Math.PI / 2 }); for (let i = 1; i < 6; i++) B.box(6.24, 0.05, w - 0.56, '#6f2a22', cx + 1.4, Y + i * 0.46, z); B.box(0.1, 2.1, 1.3, '#2c2224', cx - 1.74, Y, z + 0.6).box(0.12, 2.1, 0.7, '#e8e0cc', cx - 1.8, Y, z - 0.6); pane(B, G, cx - 1.7, Y + 1.1, z - w * 0.32, { w: 0.7, h: 0.8, trim: '#f2ecdc' }); };
    stage(114, ochre[0]); stage(127, ochre[1], 7); stage(140.5, ochre[2], 6); stage(153, ochre[3], 6.6); stage(168, ochre[0], 6.4); if (!LITE) stage(181, ochre[1]);
    /* flakes: platforms of poles with split cod laid out to dry */
    const fish = []; for (const [s, o, w, d] of [[106, 5, 8, 6], [120.5, 5.4, 9, 6], [134, 5.4, 8, 6.4], [147, 5.6, 8, 6]]) { const [X, , z] = at(s, o + d / 2), Y = Math.max(p.Y(x(s, o), s), p.Y(x(s, o + d), s)) + 0.75; for (let i = 0; i <= w / 0.36; i++) B.rod([X - d / 2, Y, z - w / 2 + i * 0.36], [X + d / 2, Y + 0.12, z - w / 2 + i * 0.36], 0.055, i % 2 ? '#a89474' : '#94826a', 0.05, 3); for (const a of [-1, 0, 1]) { B.rod([X + a * d * 0.45, Y - 0.1, z - w / 2], [X + a * d * 0.45, Y - 0.1, z + w / 2], 0.08, '#84725c', 0.08, 4); for (const b of [-1, -0.33, 0.33, 1]) B.rod([X + a * d * 0.45, 0.4, z + (b * w) / 2], [X + a * d * 0.45, Y, z + (b * w) / 2], 0.08, '#84725c', 0.08, 4); } for (let a = 0.5; a < d; a += 0.72) for (let b = 0.4; b < w; b += 0.62) if (hash(a * 9, b * 7 + s) > 0.12) fish.push([X - d / 2 + a, Y + 0.12 + a * 0.02, z - w / 2 + b]); }
    const cod = new THREE.BufferGeometry(); cod.setAttribute('position', new THREE.Float32BufferAttribute([-0.3, 0, 0, 0.1, 0, 0.2, 0.1, 0, -0.2, 0.1, 0, 0.2, 0.36, 0, 0, 0.1, 0, -0.2], 3)); cod.setAttribute('normal', new THREE.Float32BufferAttribute(Array(6).fill([0, 1, 0]).flat(), 3)); inst(cod, MAT.crop, fish, (o, [X, Y, z], c, i) => { o.position.set(X, Y, z); o.rotation.set(0, (i % 2) * Math.PI + hash(i, 3) * 0.4, 0); o.scale.setScalar(1.05); c.set(['#f4ecd8', '#e8dcc0', '#fbf6e8'][i % 3]); }, { shadow: false, reach: 110 });
    /* houses on the rocks, all of wood, and a white church */
    const paints = ['#f2efe6', '#d8b45a', '#f2efe6', '#7fa8a0', '#e8e2d0', '#c4604a', '#f2efe6', '#8fae7c'], trims = ['#2f6a4c', '#8a3228', '#2f4f7a', '#f7f3e8', '#8a3228', '#f7f3e8', '#b8862c', '#f7f3e8'];
    [[84, 13], [97, 17], [109, 20], [122, 17.5], [133, 21], [146, 17.5], [158, 21], [171, 17], [184, 21], [104, 32], [119, 33.5], [163, 34], [178, 33]].forEach(([s, o], i) => { const [X, Y0, z] = at(s, o), low = p.Y(X - 3.5, s); townHouse(B, G, X, Y0 - 0.2, z, { w: 7, d: 6, floors: 2, fh: 2.4, wall: paints[i % 8], trim: trims[i % 8], cover: ['#54504e', '#4a5258'][i % 2], roof: i % 3 === 2 ? 'flat' : i % 3 ? 'across' : 'along', peak: 2, cols: 3, boards: true, chimney: 1, door: ['#8a3228', '#2f6a4c', '#2f4f7a'][i % 3], seed: i + 4, base: '#a8a298' }); for (const q of [-3, -1, 1, 3]) B.rod([X - 2.9, low - 0.4, z + q], [X - 2.9, Y0, z + q], 0.14, '#8a7a64', 0.14, 4); if (i % 3 === 0) smoke(X + 0.4, Y0 + 8.6, z + 2.2, 4, '#f0f0f0'); });
    { const [X, Y0, z] = at(143, 37); B.box(10, 5, 7.4, '#f4f1e8', X + 3, Y0 - 0.4, z).at(gable(8.2, 4, 10.4), '#54504e', X + 3, Y0 + 4.6, z, { ry: Math.PI / 2 }); for (const q of [-2.4, 2.4]) pane(B, G, X - 2, Y0 + 1, z + q, { w: 0.8, h: 2, trim: '#2f6a4c' }); spire(B, X - 2.4, Y0 - 0.4, z, { w: 2.8, h: 9, point: 6, wall: '#f4f1e8', cover: '#54504e' }); }
    { const pts = [[88, 8.4], [100, 12], [112, 14], [126, 13], [140, 14.6], [156, 13.6], [172, 12]]; for (let i = 1; i < pts.length; i++) for (let k = 0; k < 5; k++) { const [a, m] = pts[i - 1], [b, n] = pts[i], s = a + ((b - a) * k) / 5, o = m + ((n - m) * k) / 5, s2 = a + ((b - a) * (k + 1)) / 5, o2 = m + ((n - m) * (k + 1)) / 5, A = at(s, o), C = at(s2, o2); for (const h of [0.45, 0.95]) B.rod([A[0], A[1] + h, A[2]], [C[0], C[1] + h, C[2]], 0.045, '#d8d0bc', 0.045, 3); B.rod([A[0], A[1] - 0.2, A[2]], [A[0], A[1] + 1.1, A[2]], 0.07, '#d8d0bc', 0.06, 4); } }
    /* dories and punts */
    [[103, 9.8, 0.5, '#e0b03c', '#3f7a54'], [107.4, 7, -0.3, '#4f8a6a', '#f2efe6'], [120.6, 7.4, 0.25, '#e0b03c', '#3f7a54'], [133.8, 6.2, 0.4, '#f2efe6', '#2f4f7a'], [146.6, 7.8, -0.2, '#c4604a', '#f2efe6'], [160, 5, 0.7, '#e0b03c', '#3f7a54'], [174, 3, 0.2, '#f2efe6', '#8a3228']].forEach(([s, lat, turn, colour, trim]) => moor(p, smallBoat({ len: 4.8, w: 0.82, h: 0.68, lift: 0.42, colour, trim, oars: true }), s, lat, { turn, bob: 0.06 }));
    for (const [s, o, a, k] of [[95.4, 1.6, 1.2, '#5f8fb0'], [98.8, 1.9, 1.35, '#e0b03c']]) { const m = smallBoat({ len: 4.8, colour: k }), [X, Y, z] = at(s, o); m.position.set(X, Y + 0.22, z); m.rotation.set(0, a, 0.12); scene.add(m); }
    const pots = []; for (let i = 0; i < 9; i++) pots.push([x(121, -8 + (i % 3) * 0.9), 1.7 + Math.floor(i / 6) * 0.5, -121 - (Math.floor(i / 3) % 2) * 0.8]); for (const [X, Y, z] of pots.slice(0, 5)) B.at(new THREE.CylinderGeometry(0.34, 0.3, 0.8, 9), '#a8845c', X + 1, Y + 0.4, z + 2); crates(B, [x(140.5, 1), 1.7, -136.6], 4, 3);
    /* people at work */
    const skin = ['#e0ac84', '#e6b894', '#d8a27a']; [[111.4, -8.6, 1.7, figure({ skin: skin[2], hair: '#4a3428', top: '#4f6a86', low: '#d8a83c', cap: '#5a4a3c', shoes: '#241e1e' })], [117, -8.4, 1.7, figure({ skin: skin[0], hair: '#6b4430', top: '#c4b48c', low: '#d8a83c', cap: '#33404e', shoes: '#241e1e' })], [123.4, -8.8, 1.7, figure({ skin: skin[1], hair: '#8f8a86', top: '#7a4a3c', low: '#3f4450', cap: '#33404e', shoes: '#241e1e' })], [131, -7.4, 1.7, figure({ skin: skin[2], hair: '#4a3428', top: '#5a7a5c', low: '#d8a83c', shoes: '#241e1e', cap: '#8a7350' })],
      [101.6, 5.4, null, figure({ skin: skin[1], hair: '#6b4430', top: '#6f94b8', low: '#6f94b8', legs: 'skirt', style: 'bun', apron: '#f4efe2', shoes: '#4a3428' })], [112.4, 7.6, null, figure({ skin: skin[0], hair: '#8a5a34', top: '#c4705c', low: '#54606c', legs: 'skirt', style: 'long', apron: '#f4efe2', shoes: '#4a3428' })], [127.4, 7.4, null, figure({ skin: skin[1], hair: '#c49a50', top: '#e0c87c', low: '#7a5a6c', legs: 'skirt', style: 'bun', shoes: '#4a3428' })]].forEach(([s, o, Y, look], i) => stand(p, [x(s, o), Y ?? p.Y(x(s, o), s), -s], look, 1.8 + (i % 2) * 0.05));
    [[100.4, 4.4, '#c4504a'], [113.6, 8.2, '#7fa8c4']].forEach(([s, o, top], i) => stand(p, [x(s, o), p.Y(x(s, o), s), -s], figure({ skin: skin[i], hair: '#b5803a', top, low: '#4a4a54', legs: 'shorts', up: i === 0, shoes: '#4a3428' }), 1.2));
    gulls(p, few(12, 0.6), 124, 7, 7, 13); drift(few(40), { colours: ['#ffffff', '#fff6d0'], size: 0.07, vel: [0.7, 0.03, 0.2], box: [46, 12, 46], sway: 2 });
  },
};
