/**
 * Four harbours of chapter 6. What the pictures rest on:
 * 1914, Vancouver harbour, a July evening: the Komagata Maru lay at anchor in Burrard Inlet from 23 May to 23 July 1914 (Wikipedia, "Komagata Maru incident"). She was 329 feet long and 41.5 feet wide,
 *   with two masts (Norway Heritage and ShipIndex, "Stubbenhuk / Sicilia"). One funnel and a dark hull are a choice: no source read confirms them. Her exact place at anchor differs between sources. Forest and mountains stand for the north shore. No police, no navy ship and no crowd are drawn.
 * 1915, Halifax, May: soldiers of the 25th Battalion and of Quebec's 22nd left from Pier 2 on 20 May 1915 on the Saxonia (CTV News and CBC, 2015). She had a long black hull and four masts (Wikipedia, "RMS Saxonia"), and her funnel was still tall before the refit of 1920.
 *   A concrete pier with railway tracks beside it stood ready from 1913 (Canadian Museum of Immigration, "Arriving at Halifax before Pier 21"). Wooden houses on the hill are general to Halifax; no street is copied. No weapons and no flags are drawn.
 * 1916, Pictou, an August evening: the headquarters of No. 2 Construction Battalion was on the Market Wharf for about three months in 1916 (Nova Scotia Legislature, "First Canadian Black Battalion"; Veterans Affairs, memorial record). No source read says how the wharf looked,
 *   so it is a plain wooden wharf with a shed. Sailing ships lay in Pictou harbour (McCord Stewart Museum, "Vessels in harbour, Pictou, about 1915"). Stacked timber stands for the labour the battalion was given. No portraits.
 * 1941, Bedford Basin, early morning, a little snow: "Bedford Basin, ships at anchor", 1941 (Nova Scotia Archives, Bollinger); convoys formed up there (Canadian War Museum on Lismer's painting; Wikipedia, "Bedford Basin"). The ships are not a count. No source read gives their colour;
 *   grey is the usual wartime paint. No warship and no gun is drawn.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { bend, few, gable, hash, smooth } from '../../journey/kit.js';
import { crates, crowd, figure, gulls, lady, lamp, moor, mow, quay, schooner, smallBoat, soldier, spire, stand, steamer, tools, townHouse, wharf } from './parts.js';

const SKINS = ['#e6b894', '#e0ac84', '#d8a27a', '#eac3a2'];

/* ---------- 1914 ---------- */
const c14 = bend(5, 2, 1.1);
export const r1914 = {
  len: 214, stop: 92, side: 1, view: { from: [-6, 6.6, 12.5], look: [11, 4.6, -16] }, tall: { from: [-4.6, 7, 13], look: [6.6, 4.4, -18] },
  c: c14, w: (s) => 14 + 24 * smooth(20, 84, s), hill: 30, seed: 141, trees: 430, ever: 0.93, woods: 1.15, lamp: 6, rocks: 210, hills: 2.1,
  clear: () => 0, leaf: ['#4f7a52', '#6b8a4c', '#3f6a4c'], spruce: '#1c4a46',
  ground: ['#a8967c', '#5f7a4e', '#6f7f56', '#4a5a50'], grass: ['#6f8a54', '#86965c', '#58784c'],
  water: ['#17344e', '#4a6a80', '#f0c8a8', '#6a7468'], sky: ['#4a6a9c', '#9aa6bc', '#f2c6a4'], sun: [-0.34, 0.12, '#ffdcae'], disc: 0.036,
  cloud: ['#f6d6c0', '#8f90ac'], cover: 0.66, range: '#46587a', shafts: 0.1, lift: '#4a587c', light: ['#ffd8b0', 2.3, [-10, 8, 7]], fill: ['#bcc8dc', '#7a7060', 1.5], fog: '#dcc0b0',
  build(p) {
    const { r, scene, B, drift, smoke } = p, { wat } = tools(p); scene.fog.near = LITE ? 62 : 58; scene.fog.far = LITE ? 176 : 190; // clear enough to see the ship
    const ship = steamer({ len: 62, beam: 8.6, free: 5, sheer: 1.7, colour: '#22252c', boot: '#7d3a30', upper: '#d9cdb4', masts: [-0.52, 0.5], mast: 15, funnels: [{ z: 0.02, h: 10.5, r: 1.35, colour: '#2a2b30', top: '#17181c' }], house: [{ z0: -0.17, z1: 0.2, w: 6.4, h: 2.6 }, { z0: -0.16, z1: -0.06, w: 5.6, h: 1.7, y: 2.6 }, { z0: 0.74, z1: 0.88, w: 4.6, h: 1.9 }], holds: [-0.68, -0.36, 0.34, 0.6], boats: 2, ports: 20, vents: 4 });
    moor(p, ship, 168, 18, { turn: 0.9, bob: 0.03 });
    /* people along the rail, small at this distance: turbans and coats of ordinary colours */
    const looks = [['#e8dcc4', '#5a5248', '#e4d8c0'], ['#6a7488', '#3f4450', '#b9503c'], ['#8a7258', '#4a4038', '#e8c890'], ['#4f5a52', '#38383e', '#d8d0c4']].map(([top, low, wrap], i) => figure({ skin: ['#a8704a', '#9a6440', '#b57a50', '#8f5c3a'][i], hair: wrap, top, low, style: 'curly', shoes: '#2a2224' }));
    const list = []; for (let i = 0; i < (LITE ? 26 : 44); i++) { const t = -0.72 + 1.4 * hash(i, 3), q = -0.86 + hash(i, 8) * 0.24; if (t > -0.19 && t < 0.22) continue; const [x, y, z] = ship.userData.deck(t, q), v = new THREE.Vector3(x, y + 0.5, z).applyEuler(ship.rotation).add(ship.position); list.push([v.x, v.y, v.z, i, 1.6]); }
    crowd(p, looks, list, [r.c(86) - 8, -80], 0);
    /* the anchor chain, and one small harbour boat keeping its distance */
    { const a = new THREE.Vector3(0, 5.4, -30.6).applyEuler(ship.rotation).add(ship.position); B.rod(a.toArray(), [a.x - 3.4, -0.3, a.z - 4.2], 0.09, '#3a3638', 0.09, 4); }
    moor(p, smallBoat({ len: 6.4, w: 0.95, h: 0.8, colour: '#e6e0d0', deck: '#a08662', cabin: { z: -0.06, l: 2.4, h: 1.3, colour: '#8a5a3c', roof: '#e6e0d0' } }), 124, 23, { turn: 1.9 });
    /* driftwood on the shore */
    for (let i = 0; i < 16; i++) { const s = 90 + i * 5.4, x = r.c(s) + r.w(s) + 0.9 + hash(i, 1), a = hash(i, 5) * 3; B.rod([x, 0.42, -s], [x + Math.cos(a) * 3.4, 0.6, -s + Math.sin(a) * 3.4], 0.2, i % 2 ? '#b0a08a' : '#94846e', 0.13, 5); }
    gulls(p, few(7, 0.6), 130, 14, 9, 20); smoke(...wat(168, 18).map((v, i) => (i === 1 ? 16.6 : v)), 5, '#8a8288', 1.1);
    drift(few(40), { colours: ['#ffe9c8', '#ffffff'], size: 0.07, vel: [0.3, 0.02, 0.1], box: [50, 12, 50], sway: 1.6 });
  },
};

/* ---------- 1915 ---------- */
const c15 = bend(4, 2, 2.4), slope = (s) => smooth(100, 84, Math.abs(s - 130));
export const r1915 = {
  len: 214, stop: 98, side: 1, view: { from: [-6.5, 6.8, 12.5], look: [13.5, 4.4, -14] }, tall: { from: [-5, 7, 13], look: [11, 4, -13.5] },
  c: c15, w: () => 17, hill: 9, seed: 152, trees: 240, ever: 0.45, lamp: 0, rocks: 60,
  clear: (x, s, side) => (side > 0 ? slope(s) * smooth(78, 70, x - c15(s)) : 0), raise: (dx, s, d) => (dx > 0 ? slope(s) * smooth(24, 58, d) * 15 : 0),
  leaf: ['#9cc45e', '#b4d06c', '#7fb052', '#d8c878'], spruce: '#2c6650',
  ground: ['#b8aa90', '#86a856', '#a3b064', '#7c8a56'], grass: ['#93b456', '#a8c264', '#7da04c'],
  water: ['#0d4266', '#2a7ea4', '#d2e8f0', '#7c8c84'], sky: ['#2566b8', '#7ab4e0', '#e6ecdc'], sun: [-0.2, 0.36, '#fff2cc'], disc: 0.03,
  cloud: ['#ffffff', '#aebfd4'], cover: 0.6, range: '#5a86a0', shafts: 0.1, lift: '#44587c', light: ['#fff0d0', 3, [-10, 12, 8]], fill: ['#cfe0f0', '#9c8c68', 1.55], fog: '#d6e2e2',
  build(p) {
    const { r, scene, B, G, drift, smoke } = p, { at, wat } = tools(p), top = 1.5, x = (s, o) => r.c(s) + 17 + o;
    quay(p, { s0: 58, s1: 206, off1: 25, top, colour: '#b3aea2', slabs: 3 }); mow(r, (px, s) => px > r.c(s) + 13 && s > 56 && s < 208 && px < r.c(s) + 43);
    const ship = steamer({ len: 78, beam: 10.4, free: 6.4, sheer: 1.6, colour: '#1f2229', boot: '#8a3a2e', upper: '#f0ead8', masts: [-0.7, -0.4, 0.38, 0.68], mast: 17, funnels: [{ z: 0.0, h: 15.5, r: 1.8, colour: '#c4472e', top: '#17181c', y: 2 }], house: [{ z0: -0.26, z1: 0.27, w: 8.2, h: 4.3 }, { z0: -0.24, z1: -0.12, w: 6.6, h: 2.2, y: 4.3 }, { z0: 0.56, z1: 0.74, w: 6, h: 2.2 }], holds: [-0.55, -0.33, 0.47], boats: LITE ? 4 : 7, ports: LITE ? 18 : 30, vents: 6 });
    moor(p, ship, 168, 10.2, { bob: 0.02 }); smoke(...wat(168, 10.2).map((v, i) => (i === 1 ? 25 : v)), 7, '#8f8a8c', 1.8);
    /* the gangway, and ropes to the pier */
    { const a = [x(131, -1), top, -131], b = [x(142, -2.6), 6.4, -142]; for (const q of [-0.7, 0.7]) { B.rod([a[0] + q * 0.4, a[1], a[2] - q], [b[0] + q * 0.4, b[1], b[2] - q], 0.1, '#8a6a48', 0.1, 4).rod([a[0] + q * 0.4, a[1] + 1, a[2] - q], [b[0] + q * 0.4, b[1] + 1, b[2] - q], 0.04, '#e8e0cc', 0.04, 4); } B.quad([a[0], a[1] + 0.1, a[2] + 0.7], [b[0], b[1] + 0.1, b[2] + 0.7], [b[0], b[1] + 0.1, b[2] - 0.7], [a[0], a[1] + 0.1, a[2] - 0.7], '#b08a5c').quad([a[0], a[1] + 0.1, a[2] - 0.7], [b[0], b[1] + 0.1, b[2] - 0.7], [b[0], b[1] + 0.1, b[2] + 0.7], [a[0], a[1] + 0.1, a[2] + 0.7], '#8a6a48'); }
    for (const [s, t] of [[122, 129], [126, 131]]) B.rod([x(s, -0.8), top + 0.4, -s], [x(t, -6.4), 6.6, -t], 0.06, '#c9b48a', 0.06, 4); for (let s = 66; s < 200; s += 9) B.rod([x(s, -0.7), top, -s], [x(s, -0.7), top + 0.55, -s], 0.24, '#33363c', 0.2, 7);
    /* two tracks with a passenger train, and the long sheds behind */
    for (const o of [9.6, 11.2]) for (let s = 60; s < 204; s += 4) B.quad([x(s, o), top + 0.05, -s], [x(s, o + 0.14), top + 0.05, -s], [x(s + 4, o + 0.14), top + 0.05, -s - 4], [x(s + 4, o), top + 0.05, -s - 4], '#5a5f68');
    for (const s of [108, 124, 140, 156]) { const o = { ry: -(r.c(s + 6) - r.c(s - 6)) / 12 }, X = x(s, 10.4), z = -s; B.box(2.7, 2.2, 14.6, '#6b2f2a', X, top + 0.85, z, o).box(2.9, 0.18, 14.8, '#4a4a50', X, top + 3.05, z, o).box(1.7, 0.4, 14, '#55555c', X, top + 3.2, z, o).box(2.72, 0.12, 14.62, '#d8b45a', X, top + 1.55, z, o).box(2.3, 0.5, 13, '#26282e', X, top + 0.35, z, o); for (let i = 0; i < 9; i++) B.box(2.76, 0.8, 0.95, i % 4 ? '#2f3f50' : '#8a9cab', X, top + 1.85, z - 6 + i * 1.5, o); for (const q of [-5, -3.4, 3.4, 5]) B.at(new THREE.CylinderGeometry(0.45, 0.45, 2.3, 10), '#2a2c32', X, top + 0.45, z + q, { rz: Math.PI / 2 }); }
    for (const [s, l] of [[100, 34], [142, 40], [186, 38]]) { const X = x(s, 19), z = -s; B.box(9, 4.2, l, '#b9a184', X, top, z).at(gable(10, 2.6, l + 0.8), '#6a6e78', X, top + 4.2, z).box(9.1, 0.3, l + 0.1, '#8a7258', X, top + 3.2, z); for (let i = 0; i < l / 5; i++) B.box(0.14, 3, 2.7, i % 3 === 1 ? '#3a3230' : '#7a4a38', X - 4.55, top, z - l / 2 + 2.8 + i * 5).box(0.16, 0.16, 3, '#e8dcc4', X - 4.58, top + 3, z - l / 2 + 2.8 + i * 5); }
    /* wooden houses on the hill, a church, and young green trees */
    const walls = ['#d9c9a0', '#b8604a', '#e8e2d2', '#7f98a8', '#c98a5a', '#a8b08c', '#e0d0b0', '#8f6a5a'], roofs = ['#4f535e', '#6b4a44', '#5a6458'];
    for (let row = 0; row < 4; row++) for (let i = 0; i < (LITE ? 10 : 13); i++) { const s = 78 + i * 10.6 + (row % 2) * 5 + hash(i, row) * 2, off = 30 + row * 9.5; if (hash(row, i * 3) > 0.9 || (row === 1 && Math.abs(s - 158) < 8)) continue; const [X, Y0, z] = at(s, off); townHouse(B, G, X, Y0 - 0.5, z, { w: 6 + hash(i, row) * 2.4, d: 7, floors: 2 + (hash(row, i) > 0.7), wall: walls[(i * 3 + row) % 8], cover: roofs[(i + row) % 3], roof: (i + row) % 3 ? 'across' : 'along', peak: 2.4, boards: !LITE && row < 2, seed: i + row * 20, chimney: 1, cols: 3, trim: '#f2ecdc' }); }
    { const [X, Y0, z] = at(158, 40); B.box(9, 6, 8, '#e8e2d2', X + 4, Y0 - 0.5, z).at(gable(8.8, 4, 9.4), '#4f535e', X + 4, Y0 + 5.5, z, { ry: Math.PI / 2 }); spire(B, X - 2, Y0 - 0.5, z, { w: 3.4, h: 10, point: 9, wall: '#f2ecdc', cover: '#4f535e' }); }
    /* soldiers and the people who came to see them off */
    const looks = [soldier(SKINS[0]), soldier(SKINS[1], { up: true }), soldier(SKINS[2], { bag: '#6a5c3c' }), lady({ skin: SKINS[0], hair: '#6b4430', top: '#3f5a78', hat: '#2c3040' }), lady({ skin: SKINS[1], hair: '#3a2620', top: '#8a3f3c', hat: '#5a2c2c' }), lady({ skin: SKINS[3], hair: '#8a5a34', top: '#e4dac4', hat: '#c9a45c' }), figure({ skin: SKINS[2], hair: '#4a4440', top: '#3a3e48', low: '#2f3238', cap: '#2a2c34', coat: '#3a3e48', shoes: '#1f1c1e' }), soldier(SKINS[3]), lady({ skin: SKINS[2], hair: '#2a1e1a', top: '#4f6a4c', hat: '#38443a', pose: 1 })];
    const kids = [figure({ skin: SKINS[0], hair: '#b5803a', top: '#e8e2d2', low: '#3f4a5a', legs: 'shorts', shoes: '#3a281a', up: true }), figure({ skin: SKINS[1], hair: '#5a3a26', top: '#c25a48', low: '#c25a48', legs: 'skirt', style: 'long', shoes: '#3a281a' })];
    const list = [], small = []; for (let i = 0; i < (LITE ? 34 : 62); i++) { const s = 99 + hash(i, 1) * 34, o = 0.4 + hash(i, 2) * 7.6; if (Math.abs(s - 131) < 2.4 && o < 2) continue; list.push([x(s, o), top, -s, i, 1.8]); if (i % 4 === 0) small.push([x(s, o) - 0.7, top, -s + 0.6, i >> 2, 1.2]); }
    for (let i = 0; i < (LITE ? 12 : 26); i++) { const t = -0.2 + (i / 26) * 0.86, [a, b, d] = ship.userData.deck(t, 0.96, 0.4), v = new THREE.Vector3(a, b, d).applyEuler(ship.rotation).add(ship.position); if (t < -0.28 || t > 0.29) list.push([v.x, v.y, v.z, [0, 1, 7, 2][i % 4], 1.6]); }
    const eye = [r.c(98) - 8, -86]; crowd(p, looks, list, eye); crowd(p, kids, small, eye, 0.14);
    [[103, 1.6], [111, 3.2], [119, 2]].forEach(([s, o], i) => { for (let k = 0; k < 4; k++) B.ball(0.32, ['#6a5c3c', '#7a6a48'][k % 2], x(s, o) + (k % 2) * 0.6, top + 0.26 + (k > 2 ? 0.4 : 0), -s + (k >> 1) * 0.5 + i * 0.1, [1, 0.8, 1.5]); }); crates(B, [x(96, 5), top, -96], 7, 4);
    for (let s = 70; s < 200; s += 18) lamp(B, G, [x(s, 8.4), top, -s]);
    /* a harbour tug */
    const tug = steamer({ len: 15, beam: 4, free: 1.7, sheer: 1, colour: '#2f4a3c', upper: '#e8dcc0', house: [{ z0: -0.4, z1: 0.25, w: 2.3, h: 2.1, colour: '#a5532f' }], funnels: [{ z: 0, h: 5.2, r: 0.6, colour: '#d8b04a' }], rails: false }); moor(p, tug, 178, -9, { turn: 0.15 }); smoke(...wat(178, -9).map((v, i) => (i === 1 ? 7 : v)), 4, '#a8a2a2');
    gulls(p, few(9, 0.6), 124, 6, 11); drift(few(40), { colours: ['#ffffff', '#fff2c8'], size: 0.07, vel: [0.6, 0.02, 0.2], box: [46, 14, 46], sway: 2 });
  },
};

/* ---------- 1916 ---------- */
const c16 = bend(5, 2, 0.3), yard = (s) => smooth(96, 82, Math.abs(s - 128));
export const r1916 = {
  len: 214, stop: 98, side: 1, view: { from: [-6.5, 6, 12], look: [13, 3.7, -13.5] }, tall: { from: [-5, 6.2, 12.5], look: [11, 1.2, -13] },
  c: c16, w: () => 16, hill: 8, seed: 163, trees: 330, ever: 0.35, lamp: 8, rocks: 150,
  clear: (x, s, side) => (side > 0 ? yard(s) * smooth(62, 52, x - c16(s)) : 0), raise: (dx, s, d) => (dx > 0 ? yard(s) * smooth(9, 40, d) * 6.5 : 0),
  leaf: ['#5f8a42', '#7f9c48', '#4a7640', '#94a04c'], spruce: '#24584a',
  ground: ['#b09a78', '#84914e', '#a29852', '#6f7646'], grass: ['#94a04e', '#a8a856', '#748a46'],
  water: ['#2a3354', '#5a6484', '#ffb890', '#7f7462'], sky: ['#344a8c', '#8f8fb8', '#ffb07c'], sun: [-0.3, 0.13, '#ffce88'], disc: 0.046,
  cloud: ['#ffc8a0', '#7f719c'], cover: 0.58, range: '#5f608c', shafts: 0.2, lift: '#58507c', light: ['#ffc48c', 2.9, [-10, 6, 7]], fill: ['#b8bce0', '#94704c', 1.5], fog: '#f2b898',
  build(p) {
    const { r, B, G, drift, smoke } = p, { at } = tools(p), top = 1.55, x = (s, o) => r.c(s) + 16 + o;
    mow(r, (px, s) => { const o = px - r.c(s) - 16; return (s > 104 && s < 156 && o > -9 && o < 6) || (o > 6 && o < 13 && s > 50 && s < 206); });
    /* the wharf, a plank shed on it, and the way to the street */
    const cx = r.c(128) + 16; wharf(B, cx - 7.5, cx + 7, -153, -106, top); wharf(B, cx + 3, cx + 9, -122, -114, top + 0.02);
    townHouse(B, G, cx + 3, top, -143, { w: 15, d: 6.4, floors: 1, fh: 3.4, wall: '#a87f5a', cover: '#5a5450', peak: 2.6, cols: 5, boards: true, trim: '#e2d2ae', door: '#4a3428', chimney: 0, base: '#6f5844', lit: 0.4, seed: 3 });
    /* the street: stone houses with steep roofs, some wooden ones */
    for (let s = 56; s < 204; s += 4) { const a = at(s, 7), b = at(s + 4, 7), y = (i) => i + 0.06; B.quad([a[0], y(at(s, 7)[1]), -s], [a[0] + 5, y(at(s, 12)[1]), -s], [b[0] + 5, y(at(s + 4, 12)[1]), -s - 4], [b[0], y(b[1]), -s - 4], '#b09c7c'); }
    const stone = ['#a89a88', '#958a80', '#b8a68e', '#8f8278'], wood = ['#d8c8a0', '#e8e0cc', '#9a5a48', '#8f9c94'];
    for (let i = 0; i < (LITE ? 12 : 14); i++) { const s = 64 + i * 10, isStone = i % 3 !== 1, [X, Y0, z] = at(s, 17 + (i % 2)); townHouse(B, G, X, Y0 - 0.4, z, { w: 7.6 + hash(i, 1) * 1.4, d: 7.6, floors: 2, wall: isStone ? stone[i % 4] : wood[i % 4], quoin: isStone && !LITE ? '#cbbda4' : undefined, boards: !isStone, cover: i % 2 ? '#4c4e5a' : '#5e4a48', peak: 3, dormers: isStone ? 2 : 0, chimney: 2, cols: 3, lit: 0.42, seed: i + 5, trim: '#f0e6d0' }); if (i % 3 === 0) smoke(X + 0.4, Y0 + 9.4, z + 2.4, 4, '#d8c4bc'); }
    for (let i = 0; i < 7; i++) { const s = 72 + i * 18, [X, Y0, z] = at(s, 33 + (i % 2) * 3); townHouse(B, G, X, Y0 - 0.5, z, { w: 7, d: 7, floors: 2, wall: wood[(i * 3) % 4], cover: '#54505c', roof: i % 2 ? 'across' : 'along', chimney: 1, cols: 3, lit: 0.4, seed: i + 40 }); }
    { const [X, Y0, z] = at(146, 31); B.box(8, 6, 8, '#a89a88', X + 3, Y0 - 0.5, z).at(gable(8.8, 4.4, 8.4), '#4c4e5a', X + 3, Y0 + 5.5, z, { ry: Math.PI / 2 }); spire(B, X - 2, Y0 - 0.5, z, { w: 3.2, h: 9.5, point: 8, wall: '#a89a88', cover: '#4c4e5a' }); }
    /* two schooners along the wharf, one more out in the harbour */
    moor(p, schooner({ len: 25, colour: '#2f4238' }), 141, 4.4, { bob: 0.05 }); moor(p, schooner({ len: 22, beam: 4.6, colour: '#5a3430' }), 172, 6.2, { turn: 0.25 }); if (!LITE) moor(p, schooner({ len: 20, beam: 4.4, colour: '#33405a' }), 196, -9, { turn: 0.9 });
    /* sawn timber and logs */
    for (const [o, z, n] of [[4, -128.4, 5], [0.4, -134.6, 3], [4.6, -134.2, 6]]) for (let j = 0; j < n; j++) for (let i = 0; i < 5; i++) B.box(0.5, 0.24, 4.6, ['#d4ac74', '#c49a62', '#deba84'][(i + j) % 3], cx + o + (i - 2) * 0.56, top + j * 0.27, z + hash(i, j) * 0.3); crates(B, [cx + 4.8, top, -109], 5, 8);
    for (const z of [-109, -124, -139, -152]) lamp(B, G, [cx - 6.8, top, z], { h: 3, lit: true });
    /* the men of the battalion, Black volunteers from Canada, the United States and the West Indies, in the same uniform as everyone else */
    const skin = ['#5a3828', '#6b4430', '#4a2e22', '#7a4c34', '#8a5a3c'], man = (i, more) => soldier(skin[i % 5], { hair: '#17110f', ...more }), shirt = (i, more) => figure({ skin: skin[i % 5], hair: '#17110f', top: '#c4b48c', low: '#7d683e', shoes: '#3a281a', stripe: '#6b4a34', ...more });
    [[-5.4, -108.4, man(0)], [-4.2, -109.2, man(1)], [-5.6, -110.4, man(2, { bag: '#6a5c3c' })], [0.6, -110.4, shirt(3)], [-0.6, -109.4, shirt(0)], [-1.4, -115.6, man(4)], [-0.2, -116.4, man(3)], [-1, -117.6, man(2)], [-5.8, -117.4, man(1)], [-4.6, -118.2, man(4)], [3, -124.6, shirt(1)], [1.4, -125.4, shirt(4)], [2.6, -117.4, man(0)], [3.8, -117.8, man(3)], [-5, -125, man(2)], [-5.9, -126.4, man(0)], [-2.6, -130, shirt(2)], [1.8, -108.4, man(4)]].slice(0, LITE ? 15 : 18).forEach(([o, z, look], i) => stand(p, [cx + o, top, z], look, 1.8 + (i % 3) * 0.05));
    const fam = [[7.6, -100, lady({ skin: '#6b4430', hair: '#17110f', top: '#4f6a86', hat: '#2c3040' })], [8.4, -101, lady({ skin: '#7a4c34', hair: '#17110f', top: '#a8604a', hat: '#c9a45c' })], [9.4, -132, lady({ skin: '#e0ac84', hair: '#5a3a26', top: '#e0d4ba', hat: '#6b4a3a' })], [9, -146, figure({ skin: '#e0ac84', hair: '#4a3a30', top: '#4a4a52', low: '#3a3a42', cap: '#3a3630', shoes: '#241c1c' })]];
    for (const [o, z, look] of fam) { const X = r.c(-z) + 16 + o; stand(p, [X, p.Y(X, -z), z], look, 1.8); }
    gulls(p, few(5, 0.6), 130, 2, 11, 12); drift(few(60), { colours: ['#ffe0a0', '#ffc888'], size: 0.08, vel: [0.4, 0.03, 0.1], box: [46, 10, 46], sway: 1.8 });
  },
};

/* ---------- 1941 ---------- */
const c41 = bend(4, 2, 3.6);
export const r1941 = {
  len: 226, stop: 92, side: 1, view: { from: [-6.5, 7.2, 12.5], look: [9.5, 4, -17] }, tall: { from: [-5, 7.4, 13], look: [9.5, 3.8, -15] },
  c: c41, w: (s) => 16 + 40 * smooth(100, 150, s), hill: 11, seed: 141, trees: 330, ever: 0.72, woods: 1.2, lamp: 10, rocks: 190, hills: 0.7,
  clear: (x, s, side) => (side > 0 && Math.abs(s - 102) < 17 && x - c41(s) < 36 ? 1 : 0),
  leaf: ['#8a8078', '#9c9284', '#7a7270'], spruce: '#2c5058',
  ground: ['#8f8a86', '#dce4ec', '#b6b3a4', '#8a949a'], grass: ['#a89c80', '#c4b896', '#8f8870'],
  water: ['#16303e', '#3a5a68', '#e8c8b4', '#5a666a'], sky: ['#6f88a8', '#b0b8c4', '#f0cdb0'], sun: [0.02, 0.09, '#ffd9ae'], disc: 0.04,
  cloud: ['#e8d6cc', '#8f99ac'], cover: 0.54, range: '#56687c', shafts: 0.16, lift: '#4a5c78', light: ['#ffdcb8', 2.1, [-7, 7, -5]], fill: ['#c4d0e0', '#8a8a88', 1.75], fog: '#dcccc4',
  build(p) {
    const { r, scene, B, G, drift, smoke } = p, { wat } = tools(p), W = 16, top = 1.5;
    /* cargo ships at anchor, all turned the same way by the wind */
    const grey = (k, o) => steamer({ len: 40, beam: 6.4, free: 3.6, sheer: 1.3, colour: k, boot: '#6a4038', upper: '#a4a8a8', deck: '#77706a', masts: [-0.56, 0.5], mast: 10, funnels: [{ z: 0.06, h: 6.4, r: 0.95, colour: '#6f7678', top: '#3a3e42' }], house: [{ z0: -0.14, z1: 0.18, w: 4.8, h: 2.5 }, { z0: -0.14, z1: -0.04, w: 4.4, h: 2, y: 2.5 }, { z0: 0.72, z1: 0.88, w: 3.8, h: 1.6 }], holds: [-0.72, -0.36, 0.33, 0.6], boats: 2, ports: 0, vents: 2, ...o });
    const kinds = [grey('#7c8488'), grey('#6a7276', { len: 46, beam: 7, house: [{ z0: -0.3, z1: -0.08, w: 5, h: 3.4 }, { z0: 0.3, z1: 0.72, w: 5, h: 2.4 }], funnels: [{ z: 0.52, h: 6.6, r: 1, colour: '#5f6668', top: '#33373a' }], masts: [-0.62, 0.12], holds: [-0.5, 0.0], y: 0 }), grey('#8a9092', { len: 35, mast: 9 })];
    const at = [[139, -4, 0], [150, 24, 1], [166, -26, 2], [172, 2, 0], [178, 36, 2], [190, -12, 1], [196, 20, 0], [212, -34, 2], [216, 2, 2], [220, 38, 1], [156, -44, 0], [236, 18, 0], [240, -16, 1]];
    at.slice(0, LITE ? 9 : 13).forEach(([s, lat, k], i) => { const m = kinds[k].clone(); moor(p, m, s, lat, { turn: 1.02 + (hash(i, 4) - 0.5) * 0.22, bob: 0.04 }); if (i % 3 === 0) smoke(m.position.x, 13, m.position.z, 4, '#9a9698', 1.1); });
    /* a small jetty with crates, and sailors waiting for a boat */
    mow(r, (x, s) => s > 88 && s < 116 && x > r.c(s) + 6 && x < r.c(s) + 34); const cx = r.c(102) + W; wharf(B, cx - 6.5, cx + 3.4, -108, -101.5, top, { colour: '#8a8078' }); wharf(B, cx + 1, cx + 5, -112, -96, top + 0.02, { colour: '#8a8078' });
    townHouse(B, G, cx + 9.5, 1.0, -104, { w: 11, d: 6, floors: 1, fh: 3, wall: '#7f8a88', cover: '#e2e8ee', peak: 2, cols: 5, boards: true, trim: '#dcdcd4', door: '#3f4f5a', chimney: 1, lit: 0.8, seed: 6 }); smoke(cx + 9.9, 7.4, -100.4, 5, '#d8d4d4');
    crates(B, [cx - 0.6, top, -103.4], 8, 2, ['#a8885c', '#8f724c', '#6a7468']); crates(B, [cx + 2.6, top, -110], 6, 9); for (const [o, z] of [[-6, -108], [-6, -101.8], [2, -112]]) lamp(B, G, [cx + o, top, z], { h: 2.8, lit: true });
    const navy = (i, o) => figure({ skin: ['#e6b894', '#d8a27a', '#eac3a2', '#c08a60', '#e0ac84'][i % 5], hair: ['#5a3a26', '#2a1e1a', '#b5803a'][i % 3], top: '#1f2c4c', low: '#1b2742', shoes: '#14161c', sailor: true, ...o }), oil = (i) => figure({ skin: ['#e0ac84', '#a8704a', '#e6b894'][i % 3], hair: '#2a1e1a', top: ['#5a5f58', '#8a6a48', '#4a5a6a'][i % 3], low: '#3a3c42', cap: ['#3a3630', '#5a4a3c', '#2c3444'][i % 3], coat: ['#5a5f58', '#8a6a48', '#4a5a6a'][i % 3], shoes: '#1f1c1e' });
    [[-4.8, -103, navy(0, { bag: '#d8d0bc' })], [-3.8, -104, navy(1)], [-5, -105.6, navy(2)], [-3, -106.6, navy(3, { bag: '#d8d0bc' })], [-2.4, -102.8, navy(4)], [1.4, -105.8, oil(0)], [2.4, -99.8, oil(1)], [3.6, -106.8, oil(2)], [1.8, -98, navy(1, { up: true })]].forEach(([o, z, look], i) => stand(p, [cx + o, top, z], look, 1.8 + (i % 2) * 0.05));
    moor(p, smallBoat({ len: 7, w: 1.05, h: 0.8, colour: '#6f787c', inside: '#a08a68', cabin: { z: -0.12, l: 1.8, h: 1.2, colour: '#8a9290', roof: '#5a6266' } }), 104.6, 7.4, { turn: 0.1 }); moor(p, smallBoat({ len: 7.6, w: 1.1, h: 0.85, colour: '#7f8a88', inside: '#a08a68' }), 126, 9, { turn: -0.6 });
    gulls(p, few(8, 0.6), 126, 10, 9, 18); drift(few(110, 0.6), { colours: ['#ffffff', '#e8eef6'], size: 0.09, vel: [0.4, -0.45, 0.2], box: [54, 20, 50], sway: 1.2 });
  },
};
