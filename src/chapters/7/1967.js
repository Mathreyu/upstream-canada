/**
 * October 1967, Vancouver airport on Sea Island, in the mouth of the Fraser River. What the picture rests on:
 * - the airport of before 1968 stood by the river, with hangars and a harbour for floatplanes; its terminal was plain, "like a bus station": Eve Lazarus, "YVR: Fifty Years Ago"; Richmond News, "Memory lane" (search text only); Wikipedia, "Vancouver International Airport";
 * - passengers used stairs that were driven up to the plane: memories of a station attendant of the time, in the same article by Eve Lazarus;
 * - DC-8 jets from 1961 on, and a line between Hong Kong, Tokyo and Vancouver since 1949: Wikipedia, "Canadian Pacific Air Lines".
 * The jet is shorter than a real one and has no company name or mark. No source read shows the terminal from the river, so it is a plain low building with a control tower.
 * People of many backgrounds in ordinary travel clothes of 1967. The picture is not a count of who came that year.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, hull, smooth } from '../../journey/kit.js';
import { car, clearAir, crowd, lamps, noReeds, pane, park, peaks, spot, standAt, strip } from './parts.js';

const c = bend(5, 1.5, 0.5), W = 16, near = (s) => smooth(84, 72, Math.abs(s - 134));
export default {
  len: 220, stop: 106, side: 1, view: { from: [-7, 6.2, 13], look: [13.5, 5, -14] }, tall: { from: [-5, 6.2, 13], look: [17, 4.6, -13] }, open: true, hills: 0.35,
  c, w: () => W, hill: 2, rocks: 90, seed: 67, trees: 300, ever: 0.4, lamp: 0,
  clear: (x, s, side) => (side > 0 && s > 40 && s < 214 ? 1 : 0.75 - 0.75 * smooth(20, 34, Math.abs(x - c(s)) - W)), raise: (dx, s, d) => (dx > 0 ? smooth(0.5, 3.5, d) * 0.7 * near(s) : 0),
  leaf: ['#e0a83c', '#c9b84a', '#d98a3a', '#a8a84a', '#e8c25a'], spruce: '#2a5e52',
  ground: ['#a89a78', '#8fa858', '#b0a860', '#7a8450'], grass: ['#b8a85c', '#9aac58', '#d0ba70', '#8a9850'],
  water: ['#15436a', '#4a90b4', '#ffe4d8', '#8a8468'], sky: ['#3a78c8', '#9ac4e4', '#ffdcc0'], sun: [-0.34, 0.2, '#ffe0b0'], disc: 0.034,
  cloud: ['#fff2e4', '#b8b4d0'], cover: 0.7, range: '#7f94b0', shafts: 0.14, lift: '#50608a', light: ['#ffe8c4', 3.1, [-10, 10, 7]], fill: ['#d4e0f2', '#a09a7c', 1.6], fog: '#ecd8cc',
  build,
};

/** An airliner with four engines, nose towards -z. It stands on the ground; `up` pulls the wheels in. */
function jet({ up } = {}) {
  const b = new Bag(), white = '#f8f8f6', red = '#d0382e', grey = '#c2cad2', R = 1.45, y = 3.1, n = LITE ? 12 : 18, tube = (z0, r0, z1, r1, k, dy0 = 0, dy1 = 0) => b.rod([0, y + dy0, z0], [0, y + dy1, z1], r0, k, r1, n);
  tube(-11, R, 8, R, white); tube(8, R, 15.5, 0.35, white, 0, 0.75); b.ball(R, white, 0, y, -11, [1, 1, 2.1]); b.box(1.9, 0.5, 0.9, '#35506a', 0, y + 0.55, -13.15, { rx: -0.35 });
  for (const q of [-1, 1]) {
    b.box(0.06, 0.34, 20.5, red, q * (R + 0.005), y + 0.02, -1.6); for (let i = 0; i < 22; i++) if (i !== 1 && i !== 20) b.box(0.08, 0.36, 0.3, '#35506a', q * (R - 0.02), y + 0.42, -10.6 + i * 0.86);
    const wing = (x0, z0, z1, x1, z2, z3, h0, h1, t, k) => { const T = [[x0, h0 + t, z0], [x1, h1 + t * 0.4, z2], [x1, h1 + t * 0.4, z3], [x0, h0 + t, z1]], U = T.map(([a, h, d], i) => [a, h - (i === 0 || i === 3 ? t * 2 : t * 0.8), d]); b.quad(...T, k).quad(...U, dark(k, 0.8)).quad(T[0], T[1], U[1], U[0], dark(k, 1.05)).quad(T[1], T[2], U[2], U[1], k).quad(T[2], T[3], U[3], U[2], dark(k, 0.85)); };
    wing(q * 1.1, -4.6, 1.6, q * 13.6, 5.2, 7.2, y - 0.7, y + 0.3, 0.26, grey); wing(q * 0.4, 11, 13.6, q * 5.4, 14.6, 15.9, y + 0.8, y + 1.2, 0.13, white);
    for (const [ex, ez] of [[4.7, -2.6], [8.8, 0.4]]) { const h = y - 1.15 + ex * 0.05; b.rod([q * ex, h, ez], [q * ex, h, ez + 3.6], 0.6, white, 0.42, n).rod([q * ex, h, ez - 0.12], [q * ex, h, ez + 0.05], 0.62, '#5a6470', 0.62, n).box(0.14, 0.7, 2.2, white, q * ex, h + 0.4, ez + 2); }
    if (!up) for (const z of [2, 3.1]) b.at(new THREE.CylinderGeometry(0.5, 0.5, 0.5, 10), '#22242c', q * 2, 0.5, z, { rz: Math.PI / 2 }).rod([q * 2, 0.5, z], [q * 1.7, y - 0.6, 2.5], 0.14, '#8f98a2', 0.14, 5);
  }
  if (!up) b.at(new THREE.CylinderGeometry(0.4, 0.4, 0.6, 10), '#22242c', 0, 0.4, -10, { rz: Math.PI / 2 }).rod([0, 0.4, -10], [0, y - 1, -9.8], 0.13, '#8f98a2', 0.13, 5);
  const F = (x) => [[x, y + 1.2, 9.4], [x, y + 6.8, 14.4], [x, y + 6.8, 16.6], [x, y + 0.9, 14.6]]; b.quad(...F(0.13), red).quad(...F(-0.13), red); { const [A, C] = [F(0.13), F(-0.13)]; b.quad(A[0], A[1], C[1], C[0], dark(red, 1.1)).quad(A[1], A[2], C[2], C[1], red).quad(A[2], A[3], C[3], C[2], dark(red, 0.7)); }
  b.box(0.1, 1.5, 0.9, '#2a3440', -(R - 0.04), y - 0.55, -9.4).box(0.5, 1.5, 0.12, white, -(R + 0.22), y - 0.55, -10);
  return b.mesh(MAT.moving);
}

function build(p) {
  clearAir(p);
  const { r, scene, B, X, Y, drift } = p, at = spot(p), flat = Y(X(130, 20), 130);
  noReeds(r); peaks(p, { tall: (a) => 25 + 12 * smooth(0.7, -0.3, a) + 4 * Math.sin(a * 5 + 1), snow: 25, rock: '#5a7496', ice: '#fff4ee', base: '#e8d6d0', haze: 0.26, sun: -1, seed: 8 });

  /* the apron, painted lines, a low fence by the water */
  strip(p, 7.5, 46, '#a9aaa8', { s0: 60, s1: 206, y: flat }); strip(p, 7.4, 0.5, '#e6e2d4', { s0: 60, s1: 206, y: flat, up: 0.1 }); strip(p, 29, 0.35, '#e8c23a', { s0: 60, s1: 206, y: flat, up: 0.1 }); for (let s = 64; s < 204; s += 7) { const [x, , z] = at(s, 30); B.box(46, 0.02, 0.12, '#93959a', x, flat + 0.07, z); }

  /* the jet, its stairs, and people coming down them */
  const g = new THREE.Group(), a = 1.04; g.add(jet()); const st = new Bag(), n = 11; for (let i = 0; i < n; i++) st.box(0.36, 0.12, 1.5, '#dfe3e6', -1.75 - i * 0.36, 2.45 - i * 0.22, -9.4); for (const q of [-0.8, 0.8]) st.rod([-1.6, 3.5, -9.4 + q], [-5.6, 1.1, -9.4 + q], 0.05, '#d0382e', 0.05, 4).rod([-1.6, 2.4, -9.4 + q], [-5.6, 0.05, -9.4 + q], 0.08, '#8f98a2', 0.08, 4).rod([-1.7, 0, -9.4 + q], [-1.7, 3.5, -9.4 + q], 0.07, '#8f98a2', 0.07, 4).rod([-3.6, 1.2, -9.4 + q], [-3.6, 2.35, -9.4 + q], 0.04, '#d0382e', 0.04, 4);
  g.add(st.mesh(MAT.moving)); const [gx, , gz] = at(136, 28); g.position.set(gx, flat + 0.07, gz); g.rotation.y = a; scene.add(g); g.updateMatrixWorld();
  const onStairs = (k, look) => { const v = new THREE.Vector3(-1.75 - k * 0.36, 2.57 - k * 0.22, -9.4).applyMatrix4(g.matrixWorld); standAt(p, v.x, v.y, v.z, look); };
  onStairs(0.6, { skin: '#6b4430', hair: '#1a1418', top: '#e8b83a', low: '#e8b83a', legs: 'skirt', style: 'curly' }); onStairs(4, { skin: '#d8b08a', hair: '#1a1620', top: '#4a5a72', low: '#3a4456', bag: '#7a4a2e' }); onStairs(8, { skin: '#8a5a3c', hair: '#1a1418', top: '#8a3f5a', low: '#8a3f5a', legs: 'skirt', style: 'long' });

  /* a second jet that has just taken off, small in the sky */
  const air = jet({ up: true }); air.scale.setScalar(0.8); scene.add(air); r.updates.push((t, cam) => { const k = ((t * 0.022 + 0.32) % 1); air.position.set(cam.x - 110 + k * 210, 34 + k * 26, cam.z - 118 - k * 30); air.rotation.set(0.14, -Math.PI / 2 - 0.2, 0, 'YXZ'); });

  /* the terminal: low and plain, with a control tower */
  { const [x, , z] = at(175, 27), w = '#eee9dc', y = flat; B.box(12, 4.4, 34, w, x + 6, y, z).box(12.8, 0.4, 34.8, '#4f7f86', x + 6, y + 4.4, z); for (let i = 0; i < 12; i++) pane(B, 'x', x, y + 1, z + (i - 5.5) * 2.75, 2.3, 2.3, { trim: '#c8ccc8', glass: '#4f7f9c' }); for (let i = 0; i < 4; i++) pane(B, 'z', x + 1.8 + i * 2.8, y + 1, z + 17, 2.3, 2.3, { trim: '#c8ccc8', glass: '#4f7f9c' }); B.box(3, 0.24, 12, '#4f7f86', x - 1.6, y + 3.5, z); for (const q of [-5, 0, 5]) B.box(0.18, 3.5, 0.18, '#c8ccc8', x - 2.8, y, z + q);
    B.box(4, 9, 4, w, x + 5, y + 4.4, z + 6).box(5.4, 2, 5.4, '#4f7f9c', x + 5, y + 13.4, z + 6).box(6, 0.4, 6, w, x + 5, y + 13.1, z + 6).box(6.2, 0.45, 6.2, w, x + 5, y + 15.4, z + 6).rod([x + 5, y + 15.8, z + 6], [x + 5, y + 19, z + 6], 0.07, '#8f98a2', 0.04, 4); for (const q of [-1, 1]) for (const k of [-1, 1]) B.box(0.2, 2, 0.2, w, x + 5 + q * 2.7, y + 13.5, z + 6 + k * 2.7); for (let i = 0; i < 3; i++) pane(B, 'z', x + 5, y + 5.6 + i * 2.4, z + 8, 1.3, 1.2, { trim: '#c8ccc8' }); }
  /* a hangar further on */
  { const [x, , z] = at(200, 24); B.box(16, 6, 20, '#b8bcb8', x + 8, flat, z); for (let i = 0; i < 10; i++) { const A = (q) => [x + 8 - Math.cos(q) * 8.3, flat + 6 + Math.sin(q) * 4.2], [ax, ay] = A((i / 10) * Math.PI), [bx, by] = A(((i + 1) / 10) * Math.PI); B.quad([ax, ay, z + 10.2], [bx, by, z + 10.2], [bx, by, z - 10.2], [ax, ay, z - 10.2], i % 2 ? '#9aa4a8' : '#8f999e').quad([ax, ay, z + 10], [x + 8, flat + 6, z + 10], [x + 8, flat + 6, z + 10], [bx, by, z + 10], '#b8bcb8'); } B.box(13, 6.4, 0.3, '#6a7a80', x + 8, flat, z + 10); }

  /* carts with suitcases, a small tractor */
  { const colours = ['#7a4a2e', '#4a5f7a', '#a8743f', '#5a3a34', '#3f5f4a', '#b8453c']; for (const [s, o] of [[122.5, 15.4], [126, 15.8]]) { const [x, , z] = at(s, o), y = flat + 0.06; B.box(1.7, 0.16, 2.6, '#5a7a86', x, y + 0.5, z); for (const q of [-0.7, 0.7]) for (const k of [-0.9, 0.9]) B.at(new THREE.CylinderGeometry(0.28, 0.28, 0.16, 9), '#22242c', x + q, y + 0.28, z + k, { rz: Math.PI / 2 }); for (let i = 0; i < 9; i++) B.box(0.5, 0.42, 0.74, colours[(i * 5 + (s | 0)) % 6], x - 0.55 + (i % 3) * 0.54, y + 0.66 + (i > 5 ? 0.44 : 0), z - 0.6 + (((i / 3) | 0) % 2) * 0.95); } const [x, , z] = at(129.4, 15.8); B.box(1.3, 0.7, 2.2, '#e8b83a', x, flat + 0.4, z).box(1.1, 0.5, 0.2, '#35506a', x, flat + 1.1, z - 0.1); for (const q of [-0.6, 0.6]) for (const k of [-0.7, 0.7]) B.at(new THREE.CylinderGeometry(0.34, 0.34, 0.2, 9), '#22242c', x + q, flat + 0.34, z + k, { rz: Math.PI / 2 }); }

  /* a dock and a yellow floatplane */
  { const [x, , z] = at(119, 0.2); for (let i = 0; i < 10; i++) B.box(0.62, 0.12, 2.2, i % 2 ? '#a89478' : '#93805f', x + 2.6 - i * 0.66, 0.62, z); for (const q of [2.2, -0.6, -3.4]) for (const e of [-1, 1]) B.rod([x + q, -1.2, z + e], [x + q, 1.15, z + e], 0.11, '#5f4a38');
    const b = new Bag(), y = '#f2b92e'; b.rod([0, 1.75, -2.2], [0, 1.75, 0.8], 0.62, y, 0.62, 10).rod([0, 1.75, 0.8], [0, 1.95, 4.2], 0.62, y, 0.14, 10).rod([0, 1.75, -2.75], [0, 1.75, -2.2], 0.5, '#5a6470', 0.62, 10).box(1.02, 0.6, 1.9, '#35506a', 0, 1.95, -0.9).box(9.6, 0.16, 1.5, y, 0, 2.62, -0.8).box(3.4, 0.1, 0.9, y, 0, 1.95, 3.9).box(0.1, 1.5, 1, y, 0, 1.95, 3.9).box(0.12, 0.3, 4.2, '#2f4f7f', 0.6, 1.62, 0).box(0.12, 0.3, 4.2, '#2f4f7f', -0.6, 1.62, 0).box(2.3, 0.14, 0.08, '#3a3438', 0, 1.7, -2.84);
    for (const q of [-1, 1]) { hull(b, { len: 5.6, w: 0.34, h: 0.42, lift: 0.14, n: 10, colour: '#dfe3e6', inside: '#c2cad2', x0: q * 1.15 }); b.box(0.5, 0.06, 4.4, '#dfe3e6', q * 1.15, 0.36, 0); for (const k of [-1.2, 0.9]) b.rod([q * 1.15, 0.4, k], [q * 0.45, 1.3, k * 0.8], 0.06, '#8f98a2', 0.06, 4); b.rod([q * 0.55, 1.5, -0.8], [q * 3, 2.64, -0.8], 0.06, y, 0.06, 4); }
    const m = b.mesh(MAT.moving); m.position.set(x - 5.6, -0.05, z - 0.6); m.rotation.y = 0.5; scene.add(m); r.updates.push((t) => { m.position.y = -0.05 + Math.sin(t * 1.4) * 0.04; m.rotation.z = Math.sin(t * 1.1) * 0.015; }); }
  lamps(p, [[92, 9], [150, 9], [172, 9]], null, 6); park(p, car('fin', '#5f8f9f', '#eef0ec'), 152, 14); park(p, car('box', '#a8453a'), 158, 14); park(p, car('bug', '#e8e0c4'), 146.5, 14);

  /* newcomers with suitcases, and the people who wait for them */
  crowd(p, [
    [117, 10.4, { skin: '#8a5a3c', hair: '#1a1418', top: '#3f4f6a', low: '#33384a', hat: '#4a4038', bag: '#8a5a34' }], [116.3, 9.8, { skin: '#8a5a3c', hair: '#1a1418', top: '#d8623a', low: '#d8623a', legs: 'skirt', style: 'long', coat: '#e8d8b8' }], [115.6, 10.6, { skin: '#8a5a3c', hair: '#1a1418', top: '#f0c84a', low: '#35558a', legs: 'shorts' }, 1.2],
    [113, 9.4, { skin: '#d8b08a', hair: '#1a1620', top: '#c8a878', low: '#c8a878', legs: 'skirt', coat: true, style: 'bun', bag: '#4a5f7a' }], [112.2, 9.9, { skin: '#d8b08a', hair: '#1a1620', top: '#c0453a', low: '#3a4456' }, 1.3], [110.4, 8.8, { skin: '#d8b08a', hair: '#1a1620', top: '#5a6a5a', low: '#3f444a', coat: '#e0dac8', bag: '#a8743f' }],
    [119.6, 11.4, { skin: '#5f3c2a', hair: '#1a1418', top: '#2f7f6f', low: '#2f7f6f', legs: 'skirt', style: 'curly', coat: true, bag: '#b8453c' }], [120.6, 10.8, { skin: '#6b4430', hair: '#1a1418', top: '#e8e4da', low: '#4a4a58' }], [122, 10.4, { skin: '#c89468', hair: '#2a1e1a', top: '#6a4a7a', low: '#6a4a7a', legs: 'skirt', style: 'scarf', bag: '#5a3a34' }], [123, 11, { skin: '#c89468', hair: '#2a1e1a', top: '#5a5248', low: '#3f3a38', hat: '#3f3a34', bag: '#7a4a2e' }],
    [107.8, 8.6, { skin: '#e6b894', hair: '#b5703a', top: '#5f9fc0', low: '#5f9fc0', legs: 'skirt', coat: true }], [108.6, 9.4, { skin: '#e0ac84', hair: '#4a3426', top: '#8a7250', low: '#4a4a52', bag: '#3f5f4a' }], [105.4, 9.8, { skin: '#a8704a', hair: '#1f1820', top: '#b8483f', low: '#3a4456', style: 'long' }], [125.6, 12.4, { skin: '#e0ac84', hair: '#5a3a26', top: '#4a6a9a', low: '#33405c', cap: '#33405c' }], [130, 13.4, { skin: '#c08a60', hair: '#1f1820', top: '#4a6a9a', low: '#33405c', cap: '#33405c', box: '#a8743f' }],
  ]);
  drift(few(40), { colours: ['#fff4e4', '#ffe2c0'], size: 0.08, vel: [0.6, 0.02, 0.1], box: [46, 12, 46], sway: 1.6 });
}
