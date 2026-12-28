/**
 * 1848, the harbour of Montreal on a bright day in March. What the picture rests on:
 * - the parliament: St. Anne's Market, a long, symmetrical two-storey building of grey stone with a central part and two wings, used by parliament from 1844 to 1849: Pointe-à-Callière museum, "Building Sainte-Anne Market" and "Parliament beneath your feet";
 * - wharves and piers built from 1830 to 1849, ramps, a street of stone warehouses along the water: Pointe-à-Callière, "The Port of Montreal";
 * - Bonsecours Market, built 1844 to 1847 with a dome, at the edge of the port: The Canadian Encyclopedia; the two towers of Notre-Dame, finished in 1841 and 1843: Parks Canada register;
 * - ice: river steamers first reached Montreal around 19 April in an average year (Maritime History of the Great Lakes), so in March the harbour is still icy. Sleighs near Montreal in 1848: Krieghoff's print "Sledge Race near Montreal", Toronto Public Library;
 * - Black Montrealers in the mid-1800s lived all over the city, many near the port: MEM, Montreal.
 * Real streets are pulled together: the parliament stood a little back from the water. The open channel is there so that the canoe can pass. No crowd and no fire: that was in April 1849, and the card tells it.
 */
import { MAT, THREE, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, gable, smooth } from '../../journey/kit.js';
import { animal } from '../../journey/settle.js';
import { bareTrees, clearGrass, cone, daylight, front, side, sleigh, stand, steepHouse } from './parts.js';

const W = 14, c = bend(4, 2, 2.9), city = (s) => smooth(88, 76, Math.abs(s - 126)), QUAY = 1.75;
export default {
  len: 226, stop: 106, side: 1, view: { from: [-5.5, 7.2, 12.5], look: [13.5, 7, -13.5] }, tall: { from: [-5.5, 7.4, 12.5], look: [14.4, 7.2, -11.5] },
  c, w: () => W, hill: 9, seed: 48, trees: 130, ever: 1, woods: 1.2, lamp: 0, snow: true, rocks: 60,
  clear: (x, s, sd) => (sd > 0 ? city(s) : 0),
  raise: (dx, s, d) => (dx > 0 ? city(s) * (smooth(0, 0.9, d) * 0.9 - Math.min(d, 5) * 0.16 + smooth(0, 1, d) * 0.55 + smooth(26, 46, d) * 3) : 0),
  leaf: ['#d5dfea', '#c3d0de', '#e4ecf4'], spruce: '#3c6a66',
  ground: ['#b9c2cc', '#f4f8fd', '#e2ebf5', '#aab4c2'], grass: ['#e6edf5', '#dbe5ef', '#f2f6fb'],
  water: ['#08457c', '#2183b8', '#cfeaf6', '#7fa8bc'], sky: ['#1258ba', '#58a8e6', '#dcf0f8'], sun: [-0.26, 0.3, '#fffae4'], disc: 0.032,
  cloud: ['#ffffff', '#a9c4e2'], cover: 0.63, range: '#6f9ac0', shafts: 0.12, lift: '#3f5c90', light: ['#fff4dc', 2.7, [-9, 12, 7]], fill: ['#cfe2fa', '#a8a4a0', 1.45], fog: '#cfe4f2',
  build,
};

/** The parliament: a long building with a taller middle and an end block on each side. */
function parliament(p, s, off) {
  const b = new Bag(), L = 33, D = 9, H = 6.8, f = -D / 2, wall = '#b0b0ac', pale = '#dedbd2', roof = '#e9f0f8', n = LITE ? 6 : 7;
  b.box(D, H, L, wall, 0, 0, 0).at(gable(D + 0.8, 2.6, L), roof, 0, H, 0).box(D + 0.24, 0.3, L + 0.2, pale, 0, H - 0.15, 0).box(D + 0.16, 0.22, L + 0.1, pale, 0, 3.45, 0).box(D + 0.2, 0.6, L + 0.1, '#8f8f8c', 0, 0, 0);
  const block = (z, w, h, out) => { const x = f - out / 2 + 1; b.box(D + out - 2 + 2, h, w, wall, -out / 2, 0, z).box(D + out + 0.3, 0.34, w + 0.3, pale, -out / 2, h, z).at(gable(w + 0.7, 2.5, D + out + 0.6), roof, -out / 2, h + 0.3, z, { ry: Math.PI / 2 }).at(gable(w - 0.5, 1.85, D + out + 0.68), pale, -out / 2, h + 0.4, z, { ry: Math.PI / 2 }).box(0.24, 0.22, w + 0.2, pale, x - 1 - 0.02, 3.45, z); return f - out; };
  const m = block(0, 9, 7.8, 1.7); for (const q of [-1, 1]) { const e = block(q * (L / 2 - 2.6), 5.2, 7.2, 0.9); for (const k of [-1.1, 1.1]) for (const y of [1, 4.25]) front(b, e, y, q * (L / 2 - 2.6) + k, 1, 1.9, pale); for (const x of [-3, 0, 3]) for (const y of [1, 4.25]) side(b, x, y, q * L / 2, q, 1, 1.9, pale); }
  for (let i = 0; i < 4; i++) { const z = (i - 1.5) * 2.35; b.box(0.34, 7, 0.55, pale, m - 0.12, 0.7, z * 1.12); } for (const z of [-2.35, 0, 2.35]) front(b, m, 4.5, z, 1.15, 2.2, pale); for (const z of [-2.35, 2.35]) front(b, m, 1.1, z, 1.1, 1.9, pale); b.box(0.2, 2.9, 1.7, pale, m - 0.05, 0.4, 0).box(0.24, 2.5, 1.25, '#5a3c34', m - 0.08, 0.4, 0); for (let i = 0; i < 3; i++) b.box(0.6, 0.2 * (3 - i), 4.4, '#c4c4c0', m - 0.4 - i * 0.55, 0, 0); b.at(new THREE.CylinderGeometry(0.7, 0.7, 0.2, 12), '#8f9aa4', m - 0.24, 9, 0, { rz: Math.PI / 2 });
  for (const q of [-1, 1]) for (let i = 0; i < n; i++) { const z = q * (5.6 + i * (6.2 / n)); if (i % 2 === 0) { front(b, f, 4.25, z, 1, 1.9, pale); front(b, f, 1, z, 1, 1.9, pale); } } for (const z of [-11, -6, 6, 11]) b.box(0.8, 1.9, 0.8, '#a2a29e', 1.4, H + 1, z).box(0.95, 0.14, 0.95, '#ffffff', 1.4, H + 2.9, z);
  return stand(p, b, s, off, { sink: 0.1 });
}
/** A plain stone warehouse, three or four floors, with its gable to the street or along it. */
function warehouse(p, s, off, { w = 8, floors = 3, wall = '#a9a59c', gableFront } = {}) {
  const b = new Bag(), D = 8, H = floors * 2.7 + 0.4, f = -D / 2, trim = '#d9d4c8'; b.box(D, H, w, wall, 0, 0, 0).box(D + 0.2, 0.3, w + 0.1, trim, 0, H - 0.1, 0); if (gableFront) b.at(gable(w + 0.5, 3, D + 0.6), '#eaf1f8', 0, H + 0.1, 0, { ry: Math.PI / 2 }).at(gable(w - 0.3, 2.7, D + 0.68), wall, 0, H + 0.1, 0, { ry: Math.PI / 2 }); else b.at(gable(D + 0.6, 2.7, w + 0.1), '#eaf1f8', 0, H + 0.1, 0).at(gable(D, 2.4, w + 0.3), wall, 0, H + 0.1, 0);
  const n = Math.floor(w / 2.2); for (let k = 0; k < floors; k++) for (let i = 0; i < n; i++) { const z = (i - (n - 1) / 2) * 2.2; if (k === 0) b.box(0.14, 2.2, 1.4, i % 2 ? '#4a5a4e' : '#5a4438', f - 0.03, 0.1, z).box(0.18, 0.24, 1.7, trim, f - 0.03, 2.3, z); else front(b, f, 0.9 + k * 2.7, z, 0.95, 1.4, trim); } if (gableFront) front(b, f - 0.3, H + 0.8, 0, 0.8, 1, trim); for (const q of [-1, 1]) for (let k = 1; k < floors; k++) side(b, -1.6, 0.9 + k * 2.7, q * w / 2, q, 0.9, 1.4, trim); for (const z of [-w * 0.3, w * 0.36]) b.box(0.8, 1.9, 0.8, '#9a968e', 1.6, H + 1.7, z).box(0.9, 0.14, 0.9, '#ffffff', 1.6, H + 3.6, z); return stand(p, b, s, off, { sink: 0.1 });
}
/** The front of the big church above the roofs: two square towers with a gap between them. */
function notreDame(p, s, off) {
  const b = new Bag(), wall = '#a7a8a6', pale = '#c6c6c2', blind = '#4a5460', W2 = 6.6, T = 19.5; b.box(26, 13, 13, wall, 15, 0, 0).at(gable(13.6, 5, 26), '#eaf1f8', 15, 13, 0, { ry: Math.PI / 2 }).box(3.4, 14.5, 8.4, wall, 1.4, 0, 0).box(3.7, 0.5, 8.4, pale, 1.4, 14.4, 0); for (let i = 0; i < 5; i++) b.box(0.6, 1, 0.9, pale, -0.1, 14.8, (i - 2) * 1.7); for (const z of [-2.5, 0, 2.5]) b.box(0.3, 5.4, 1.5, blind, -0.4, 0.4, z).box(0.3, 3, 1.1, blind, -0.4, 9.4, z);
  for (const q of [-1, 1]) { const z = q * W2; b.box(5, T, 5, wall, 1.6, 0, z); for (const y of [6.6, 12.4, T - 0.4]) b.box(5.4, 0.5, 5.4, pale, 1.6, y, z); for (const e of [-1, 1]) for (const g of [-1, 1]) b.box(0.9, T + 1.8, 0.9, pale, 1.6 + e * 2.4, 0, z + g * 2.4).at(cone(0.7, 1.5, 4), pale, 1.6 + e * 2.4, T + 2.5, z + g * 2.4, { ry: Math.PI / 4 }); for (const [y, h] of [[7.8, 3.4], [13.4, 4]]) { b.box(0.3, h, 1.7, blind, -1, y, z).at(gable(1.7, 1, 0.3), blind, -1, y + h, z, { ry: Math.PI / 2 }); for (const g of [-1, 1]) b.box(1.7, h, 0.3, blind, 1.6, y, z + g * 2.45); } for (let i = 0; i < 3; i++) for (const e of [-2.5, 2.5]) b.box(0.4, 0.9, 0.7, pale, 1.6 + e, T, z + (i - 1) * 1.4).box(0.7, 0.9, 0.4, pale, 1.6 + (i - 1) * 1.4, T, z + e); }
  return stand(p, b, s, off);
}
/** The new market hall with its dome, passed on the way in. */
function bonsecours(p, s, off) {
  const b = new Bag(), L = 32, D = 9, H = 7.6, f = -D / 2, wall = '#b9b7b0', pale = '#e2dfd6'; b.box(D, H, L, wall, 0, 0, 0).box(D + 0.3, 0.35, L + 0.3, pale, 0, H, 0).at(gable(D + 0.5, 1.6, L), '#eaf1f8', 0, H + 0.3, 0).box(D + 2.4, H + 0.9, 8, wall, -0.6, 0, 0).at(gable(8.6, 2, D + 2.8), pale, -0.6, H + 0.9, 0, { ry: Math.PI / 2 });
  b.at(new THREE.CylinderGeometry(3, 3.2, 3.6, 12), pale, 0, H + 4, 0).at(new THREE.CylinderGeometry(3.4, 3.4, 0.35, 12), wall, 0, H + 5.8, 0).at(new THREE.SphereGeometry(3.2, 14, 7, 0, 6.3, 0, 1.6), '#c2ccd6', 0, H + 5.9, 0, { s: [1, 1.15, 1] }).at(new THREE.CylinderGeometry(0.6, 0.7, 1.4, 8), pale, 0, H + 10, 0).at(cone(0.8, 0.9, 8), '#c2ccd6', 0, H + 11.1, 0);
  for (let i = 0; i < 6; i++) b.rod([f - 2.5, 0.4, (i - 2.5) * 1.4], [f - 2.5, H + 0.7, (i - 2.5) * 1.4], 0.26, pale, 0.22, 7); for (const y of [0.9, 4.4]) for (const q of [-1, 1]) for (let i = 0; i < 5; i++) front(b, f, y, q * (5.6 + i * 2.2), 1, 2, pale); return stand(p, b, s, off, { sink: 0.1 });
}

function build(p) {
  const { r, scene, B, X, Y, folk, inst, drift, rand } = p, at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; }; daylight(scene); clearGrass(r, (x, s) => x < c(s) || city(s) < 0.5);
  bonsecours(p, 66, 16); parliament(p, 131, 16.5); if (!LITE) notreDame(p, 166, 46); // in the light version the fog is nearer and turns it into a blank block
  [[90, 15.5, { w: 9, floors: 3 }], [100, 15.5, { w: 8, floors: 4, wall: '#9c9a94', gableFront: true }], [153.5, 15.5, { w: 9, floors: 3, wall: '#b3ada0' }], [163.5, 15.5, { w: 9, floors: 4, wall: '#a5a097' }], [173, 15.5, { w: 8, floors: 3, gableFront: true, wall: '#b3ada0' }], [183, 15.5, { w: 9, floors: 3 }], [193, 15.5, { w: 8, floors: 4, wall: '#9c9a94' }]].forEach(([s, off, o]) => warehouse(p, s, off, o));
  for (const [s, off, k] of [[84, 34, 0], [97, 32, 1], [107, 33, 0], [119, 34, 1], [170, 33, 1], [184, 34, 0]]) steepHouse(p, s, off, { snow: true, floors: 2, wall: ['#aaa69d', '#b9b2a4'][k], smokes: k === 1, len: 8.4 });

  /* the stone quay with mooring posts and two ramps down to the ice */
  for (let s = 52; s < 204; s += 1.5) { const x = X(s, 0.15), x2 = X(s + 1.5, 0.15), z = -s - 0.75, k = Math.round(s / 1.5), a = -Math.atan2(x2 - x, 1.5); B.box(1.3, QUAY + 1.2, 1.6, ['#9d9b94', '#aaa7a0', '#918f8a'][k % 3], (x + x2) / 2 + 0.2, -1.2, z, { ry: a }).box(1.5, 0.2, 1.62, k % 4 ? '#f1f5fa' : '#c4c2bb', (x + x2) / 2 + 0.2, QUAY, z, { ry: a }); if (k % 6 === 0) B.rod([x + 0.3, QUAY, z], [x + 0.3, QUAY + 0.75, z], 0.17, '#4a3c36', 0.2, 6); }

  /* ice: a shelf along each bank and loose pieces in the open channel */
  const shelf = [], loose = []; for (let s = -14; s < 232; s += 1.7) for (const q of [-1, 1]) for (let k = 0; k < 3; k++) shelf.push([s + rand() * 1.4, q * (W - 0.8 - k * 1.9 - rand() * 0.6), rand()]); for (let i = 0; i < few(150, 0.6); i++) { const s = rand() * 230, lat = (rand() - 0.5) * 17; if (Math.abs(lat + 1.5) > 2.4) loose.push([s, lat, rand()]); }
  inst(new THREE.CylinderGeometry(1, 1.06, 0.24, 7), MAT.rock, shelf, (o, [s, lat, q], k, i) => { o.position.set(c(s) + lat, 0.05 + q * 0.06, -s); o.scale.set(1.25 + q * 0.5, 0.7 + q, 1.35 + q * 0.4); o.rotation.set(0, i * 1.3, 0); k.set(['#f6fbff', '#e4eff8', '#d2e4f0'][i % 3]); }, { shadow: false, reach: 120 });
  inst(new THREE.CylinderGeometry(1, 1.06, 0.2, 6), MAT.rock, loose, (o, [s, lat, q], k, i) => { o.position.set(c(s) + lat, 0.05, -s); o.scale.set(0.3 + q * 0.7, 0.8, 0.3 + q * 0.6); o.rotation.set(0, i, 0); k.set(i % 2 ? '#f2f9ff' : '#d8e8f2'); }, { shadow: false, reach: 90 });

  /* sleighs: two on the move along the street, others standing */
  const road = (s) => { const x = X(s, 6.4); return [x, Y(x, s) + 0.02, -s]; };
  const run = [['#b0372e', 0, 0, '#6a4530'], ['#2f5f8a', 0, 41, '#3f302c']].map(([k, load, t0, h]) => { const g = new THREE.Group(); g.add(sleigh(k, load)); const horse = animal(r, g, 'horse', 0, 0, -3, 0, { colour: h, still: true }); scene.add(g); return { g, horse, t0 }; });
  r.updates.push((t) => { for (const { g, horse, t0 } of run) { const s = 74 + ((t * 2.6 + t0) % 118), [x, y, z] = road(s), [x2] = road(s + 1.5); g.position.set(x, y, z); g.rotation.y = -Math.atan2(x2 - x, 1.5); horse.position.y = Math.abs(Math.sin(t * 4.4 + t0)) * 0.07; } });
  for (const [s, off, a, k, load, h] of [[121.4, 4.2, 0.5, '#7a5a40', 1, '#8a5f3e'], [153, 4.4, -0.4, '#3f6f5a', 0, '#4a362e'], [101, 4.4, 0.2, '#7a5a40', 1, '#5a3a28']]) { const [x, y, z] = at(s, off), m = sleigh(k, load); const g = new THREE.Group(); g.add(m); g.position.set(x, y + 0.02, z); g.rotation.y = a; scene.add(g); animal(r, g, 'horse', 0, 0, -3, 0, { colour: h }); }

  /* barrels and crates waiting for the first boats */
  for (const [s, off, k] of [[113, 2.6, 0], [113.8, 3.2, 0], [113.2, 3.8, 0], [115.2, 2.8, 1], [116.2, 3.2, 1], [131, 2.4, 0], [131.8, 2.9, 0], [132.6, 2.4, 0], [145.4, 2.8, 1], [146.4, 2.6, 0], [147.1, 3.2, 0]]) { const [x, , z] = at(s, off), y = QUAY - 0.05; if (k) B.box(1, 0.9, 1, '#b08d60', x, y, z, { ry: s }).box(1.02, 0.1, 1.02, '#f6fafd', x, y + 0.9, z, { ry: s }); else B.at(new THREE.CylinderGeometry(0.38, 0.38, 1, 9), '#9a7650', x, y + 0.5, z).at(new THREE.CylinderGeometry(0.42, 0.42, 0.14, 9), '#5b4c40', x, y + 0.5, z).at(new THREE.CylinderGeometry(0.36, 0.36, 0.08, 9), '#f6fafd', x, y + 1.02, z); }

  /* people of the town in coats, shawls and wool caps */
  const o = (skin, hair, top, low, more) => ({ skin, hair, top, low, trim: '#e8dcc8', ...more });
  [[123.8, 3.2, o('#e0ac84', '#5a3a26', '#35507a', '#4a4450', { hat: '#1f1d24' })], [124.8, 3.6, o('#6b4430', '#1a1418', '#8a3f34', '#3f3a44', { hat: '#3a3440' })], [126.2, 3.2, o('#e6b894', '#8a5a34', '#5a6f52', '#5a6f52', { long: true, hair: '#c9b48c' })], [136, 8.4, o('#e0ac84', '#3a2a20', '#2c2f3c', '#2c2f3c', { hat: '#16151a' })], [137.2, 8.8, o('#d8a27a', '#4a3428', '#6a4a3a', '#3a3440', { hat: '#16151a' })], [140.8, 8.2, o('#e6b894', '#5a3a26', '#7a4a63', '#7a4a63', { long: true })], [142, 8.8, o('#e0ac84', '#d9d2c8', '#3f5a4e', '#33303a', { hat: '#2a2428' })], [118.8, 3, o('#e0ac84', '#3a2a20', '#8a8d94', '#4a4644', { hat: '#a8342c' })], [129, 4, o('#a8704a', '#1f1820', '#4a5f7a', '#54483f', { hat: '#7a3a34' })], [150, 3.4, o('#e6b894', '#7a4a30', '#a86a3a', '#4a4450', { hat: '#35507a' })], [108.4, 3.2, o('#6b4430', '#1a1418', '#c09a5a', '#c09a5a', { long: true })], [109.4, 3.6, o('#7a4c34', '#1a1418', '#3f5f7f', '#3a3440', { hat: '#4a3428' })]].forEach(([s, off, look]) => folk(s, off, look, 1.85));
  for (const [s, off, top] of [[127, 3.6, '#c0453a'], [107.6, 3.8, '#4f8a6a']]) folk(s, off, o(s > 110 ? '#e6b894' : '#7a4c34', '#4a3428', top, '#4a4450'), 1.3);
  bareTrees(p, 190, (s, off) => off < 0 || city(s) < 0.3, { o0: 4, o1: 58, hues: ['#7d7068', '#8f827a', '#6a5e5a'] });
  drift(few(60), { colours: ['#ffffff', '#eef6ff'], size: 0.08, vel: [0.5, -0.12, 0.15], box: [48, 14, 46], sway: 1.4 });
}
