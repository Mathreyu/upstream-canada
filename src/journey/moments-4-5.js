/**
 * One thing to notice on each stretch of chapters 4 and 5. The hard stops get something small and quiet. What each one rests on:
 * - 1837, a red fox trots along the snowy bank: active all winter: Hinterland Who's Who, "Red Fox". Not recorded at Saint-Denis that day;
 * - 1840, two York boats come down the river under oars: a brigade of them left Fort Garry early in June every year: Wikipedia, "Portage La Loche Brigade" and "York boat" (a crew of six to eight, a pointed bow and stern);
 * - 1847, a white whale: a passenger wrote that near St. Anne, below Quebec, "occasionally a huge snow-white porpoise rose above the surface": "The Ocean Plague" (Boston, 1848), July 1847;
 * - 1848, people cut ice on the river: photographs of about 1870 and a print of 1859, "Sawing and Ploughing the Ice on the St. Lawrence": McCord Stewart Museum (read as search text). Later than 1848;
 * - 1867, a paddle steamer: steamers ran between Ottawa and Grenville from the 1850s on: Maritime History of the Great Lakes (search text). It is no boat in particular;
 * - 1870, a sturgeon jumps: they were an important food at Red River: Manitoba Historical Society; they are known to jump clear of the water: Pimachiowin Aki; US National Park Service (search text);
 * - 1876, horses come down to drink: horses at the Cree camp: Alexander Morris, "The Treaties of Canada" (see chapters/5/carlton.js). That they drank here is only likely;
 * - 1885 Batoche, bank swallows: they breed across North America in holes in river banks: Wikipedia, "Sand martin". Not recorded there that day;
 * - 1885 Fraser Canyon, a bald eagle takes a fish: eagles gather for the salmon of the lower Fraser from November: CBC News, 2018 (search text). Counted today, and further down the river;
 * - 1904, a harbour seal looks at the canoe: they live along the coast of British Columbia and come into harbours: Wikipedia, "Harbor seal";
 * - 1907, a muskrat swims by: common in prairie rivers, and busy with its lodge in the fall: Hinterland Who's Who, "Muskrat";
 * - 1911, sandhill cranes fly over: they gather on the grain fields of south-central Saskatchewan in the fall: The Canadian Encyclopedia, "Crane" (search text). Counted today.
 * Animals are drawn larger than life so that they can be seen on a phone. All distances are measured back from the stop, g.
 */
import { THREE, MAT, LITE } from './view.js';
import { Bag, dark, few, hull, mix, person, smooth } from './kit.js';
import { bank, beast, bird, fish, flock, heading, leaps, once, puffs, sailBy, sealHead, splash, upright, wake } from './moment-kit.js';
import { animal } from './settle.js';
import { stand, steamer } from '../chapters/6/parts.js';

const { sin, cos, PI } = Math;

function fox(r) {
  const g = r.stop, up = upright(), S = g + (up ? -12 : -20), m = beast({ l: 0.95, leg: 0.4, w: 0.19, colour: '#c8642c', foot: '#3a2822' }, (b, y) => {
    b.ball(0.17, '#c8642c', 0, y + 0.24, -0.56, [0.95, 0.9, 1.1]).ball(0.09, '#f4ece0', 0, y + 0.18, -0.72, [0.9, 0.7, 1.4]).ball(0.035, '#1c1a1c', 0, y + 0.2, -0.85).ball(0.14, '#f4ece0', 0, y + 0.02, -0.4, [0.8, 1, 0.8]).ball(0.14, '#c05c28', 0, y - 0.02, 0.72, [0.9, 0.9, 2.3]).ball(0.12, '#f7f1e6', 0, y - 0.06, 1.04, [0.9, 0.9, 1.4]);
    for (const q of [-1, 1]) b.at(new THREE.ConeGeometry(0.07, 0.2, 4), '#3a2822', q * 0.1, y + 0.45, -0.52).ball(0.022, '#1c1a1c', q * 0.09, y + 0.28, -0.7);
  }); m.scale.setScalar(up ? 1.9 : 1.7);
  if (up) { const ice = new Bag(); for (let i = 0; i < 22; i++) { const s = g - 20 + i * 3, k = 3.6 + ((i * 0.618) % 1) * 1.6; ice.at(new THREE.CylinderGeometry(k, k + 0.1, 0.24, 7), i % 2 ? '#e6eef6' : '#dbe6f1', r.c(s) + r.w(s) - 0.4, 0.06, -s, { ry: i * 1.3 }); } r.scene.add(ice.mesh(MAT.moving)); } // ice along the shore: on a phone the bank itself is out of the picture
  once(r, { at: g - 47, secs: 9 }, [m], (p, t) => { const s = S + p * 30, off = (up ? -2.9 : 1.3) + sin(p * 9) * 0.5 + smooth(0.72, 1, p) * 15, [x, y, z] = bank(r, 1, s, off); m.position.set(x, Math.max(up ? 0.18 : 0, y) + Math.abs(sin(t * 9)) * 0.07, z); m.rotation.y = heading(r, s) - smooth(0.7, 0.85, p) * 0.7; m.userData.walk(t * 9, 0.62); });
}

function yorkBoats(r) {
  const g = r.stop, up = upright(), one = (i) => {
    const G = new THREE.Group(), b = new Bag(); hull(b, { len: 10, w: 1.25, h: 0.95, lift: 0.85, n: LITE ? 14 : 20, colour: i ? '#7f5a3a' : '#8f6640', inside: '#a87e52', planks: 1 }); const shirts = ['#a8433a', '#35507a', '#d9ccb0', '#4f6f5a', '#7a4a6a', '#b98a4a'];
    for (let k = 0; k < 6; k++) { const z = -2.7 + k * 0.95, x = k % 2 ? 0.42 : -0.42; b.ball(0.31, shirts[(k + i * 2) % 6], x, 1.16, z, [0.95, 1.2, 0.8]).ball(0.19, ['#a8704a', '#c08a60', '#9a6440'][k % 3], x, 1.72, z).ball(0.2, ['#2a2428', '#8a2f2a', '#4a3a2c'][(k + i) % 3], x, 1.82, z + 0.03, [1, 0.7, 1]); }
    b.ball(0.3, '#5a4a6a', 0, 1.75, 3.7, [0.9, 1.5, 0.8]).ball(0.19, '#b57a50', 0, 2.42, 3.7).ball(0.2, '#2a2428', 0, 2.52, 3.72, [1, 0.7, 1]).rod([0.1, 2, 3.8], [0.35, 0.15, 6.6], 0.06, '#6b4c30', 0.09, 5); for (let k = 0; k < 5; k++) b.ball(0.32, '#c4b08a', (k % 2) * 0.5 - 0.25, 0.75, 2 + (k % 3) * 0.5, [1, 0.7, 1.2]);
    G.add(b.mesh(MAT.moving)); const oars = [-1, 1].map((q) => { const o = new Bag(); for (let k = 0; k < 3; k++) { const z = -2.7 + (k * 2 + (q > 0 ? 1 : 0)) * 0.95 - 0.35; o.rod([-q * 0.1, 0.3, z], [q * 3, -0.75, z], 0.05, '#c9a470', 0.05, 4).box(0.7, 0.05, 0.22, '#b89058', q * 3.2, -0.86, z); } const h = o.mesh(MAT.moving); h.position.set(0, 1, 0); G.add(h); return h; }); G.userData.oars = oars; return G;
  };
  for (let i = 0; i < (LITE ? 1 : 2); i++) { const m = one(i); sailBy(r, m, { at: g - 49, secs: 17, from: g + 4 + i * 15, lat: (up ? -5.6 : -7) - i * 0.9, half: 1.4, long: 5 }, (p, t) => m.userData.oars.forEach((o, k) => { const a = t * 2.5 + i; o.rotation.set(0, sin(a) * 0.09, (k ? 1 : -1) * (cos(a) * 0.09)); o.position.z = sin(a) * 0.42; })); }
}

function whiteWhale(r) {
  const g = r.stop, x = upright() ? 2.6 : 4.4, b = new Bag(); b.ball(0.75, '#f7f9fa', 0, 0, 0, [0.86, 0.86, 2.9]).ball(0.5, '#ffffff', 0, 0.12, -1.75, [0.95, 0.95, 1.05]).ball(0.24, '#f0f3f5', 0, -0.12, -2.22, [1, 0.7, 1]).rod([0, 0, 1.6], [0, 0.05, 2.9], 0.36, '#eef2f4', 0.13, 8).quad([0, 0.05, 2.6], [-0.95, 0.1, 3.3], [0, 0.08, 3.05], [0.95, 0.1, 3.3], '#e4eaee').rod([0, 0.62, -0.2], [0, 0.66, 1], 0.07, '#e4eaee', 0.04, 4); for (const q of [-1, 1]) b.quad([q * 0.5, -0.2, -0.9], [q * 1.15, -0.45, -0.35], [q * 1, -0.45, 0], [q * 0.55, -0.2, -0.35], '#e9eef1').ball(0.045, '#20242c', q * 0.4, 0.12, -2);
  const m = b.mesh(MAT.moving); m.scale.setScalar(1.25); leaps(r, { at: g - 47, secs: 10, size: 1.3 }, m, [{ p: 0.02, d: 0.28, s: g - 21, lat: x, yaw: 0.9, high: 0.42, deep: 1.1, far: 11 }, { p: 0.42, d: 0.3, s: g - 9, lat: x - 1, yaw: 0.7, high: 0.45, deep: 1.1, far: 11 }]);
}

function iceCutters(r) {
  const g = r.stop, up = upright(), S = g + (up ? 5 : -7), side = -1, w = r.w(S), top = 0.42, b = new Bag(), at = (off, s) => [r.c(s) + side * (w + off), -s];
  for (const [o, ds, h] of [[2.9, 2.6, 0], [2.9, 3.9, 0], [4, 2.7, 0], [4, 3.9, 0], [3, 3.2, 0.72], [3.9, 3.3, 0.72]]) { const [x, z] = at(o - 6.6, S + ds); b.box(1, 0.7, 1.15, h ? '#cfe6f6' : '#b8d8ee', x, top + h, z).box(1.02, 0.06, 1.17, '#ffffff', x, top + h + 0.68, z); }
  const pile = b.mesh(MAT.solid); r.scene.add(pile); const o0 = up ? -7.4 : -6.6, [bx, bz] = at(o0, S), block = new Bag().box(1.1, 0.7, 1.25, '#a9d4f0', 0, 0, 0).box(1.12, 0.06, 1.27, '#ffffff', 0, 0.68, 0).mesh(MAT.moving), floor = new Bag().box(5.4, 0.3, 9, '#e6eef8', bx - 2.2, 0.1, bz - 2).mesh(MAT.solid); r.scene.add(floor);
  const men = [[o0 + 2.2, 0.3, { top: '#7a3a2c', low: '#4a3c38', hat: '#3a2a24' }], [o0 + 3.3, -0.7, { top: '#35507a', low: '#3f3a40', hat: '#a8342c' }]].map(([o, ds, k]) => { const [x, z] = at(o, S + ds); return stand({ r, scene: r.scene }, [x, top, z], person({ skin: '#d8a27a', trim: '#e0d6c4', ...k }), 1.9); });
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 4), new THREE.MeshLambertMaterial({ color: '#c8a868' })), A = new THREE.Vector3(), C = new THREE.Vector3(), O = new THREE.Vector3(0, 1, 0), hit = splash(r, 0.8); r.scene.add(rope);
  once(r, { at: g - 47, secs: 7, hide: false }, [block], (p, t) => {
    const q = smooth(0.05, 0.55, p), tug = q > 0 && q < 1 ? sin(t * 5) * 0.05 : 0; block.position.set(bx + 1.5 - q * 2.4 + tug, mix(-0.62, top, smooth(0.15, 0.6, q)), bz); block.rotation.z = -sin(smooth(0.05, 0.9, q) * PI) * 0.4; hit(bx + 1.7, bz, (p - 0.14) / 0.22);
    men.forEach((m, i) => { m.position.x += ((i ? bx - 4.6 : bx - 3.5) - q * 0.5 + tug - m.position.x) * 0.2; }); A.copy(block.position); A.y += 0.5; C.set(men[0].position.x + 0.3, top + 1, bz - 0.3); rope.position.copy(A).add(C).multiplyScalar(0.5); C.sub(A); rope.scale.y = C.length(); rope.quaternion.setFromUnitVectors(O, C.normalize());
  });
}

function paddleSteamer(r) {
  const g = r.stop, up = upright(), m = steamer({ len: 21, beam: 4.4, free: 1.35, sheer: 0.9, colour: '#f2ede0', boot: '#8a3a2e', line: '#3f6a4a', deck: '#b8966a', house: [{ z0: -0.5, z1: 0.62, w: 3.3, h: 2.2 }, { z0: -0.34, z1: -0.16, w: 1.9, h: 1.6, y: 2.3, colour: '#f7f3e8' }], funnels: [{ z: -0.06, h: 5.6, r: 0.42, y: 2.2, colour: '#23242a' }], masts: [-0.74], mast: 5 }), wheels = [-1, 1].map((q) => {
    const c = new Bag(); c.at(new THREE.CylinderGeometry(1.75, 1.75, 1.05, 14, 1, false, 0, PI), '#efe8d6', q * 2.75, 0.75, 0, { rz: PI / 2, ry: PI / 2 }).box(1.1, 0.16, 3.7, '#3f6a4a', q * 2.75, 0.62, 0); m.add(c.mesh(MAT.moving)); const w = new Bag(); for (let i = 0; i < 8; i++) { const a = (i / 8) * PI * 2; w.box(0.9, 0.5, 0.08, '#8a3a2e', 0, sin(a) * 1.35 - 0.25, cos(a) * 1.35, { rx: -a }); } const h = w.mesh(MAT.moving); h.position.set(q * 2.75, 0.55, 0); m.add(h); return h;
  }), smoke = puffs(r, '#77706c');
  sailBy(r, m, { at: g - 50, secs: 17, from: g + 20, lat: up ? 10.4 : 10, half: 3.4, long: 11 }, (p, t, s, b) => { for (const w of wheels) w.rotation.x = -t * 2.6; smoke(m.position.x, 8.6, m.position.z, t, -1, m.visible && p < 1 && s > b.s - 24); });
  r.updates.push((t, cam, dt, b) => { if (!m.visible) smoke(0, 0, 0, t, 0, false); });
}

function sturgeon(r) {
  const g = r.stop, x = upright() ? -2.8 : -4.6, b = new Bag(), k = '#5f6a62'; b.ball(0.34, '#d8d4c0', 0, -0.07, 0, [0.85, 0.85, 3.5]).ball(0.33, k, 0, 0.03, 0, [0.88, 0.9, 3.6]).at(new THREE.ConeGeometry(0.21, 0.85, 7), k, 0, 0.0, -1.42, { rx: -PI / 2 }).rod([0, 0.03, 0.9], [0, 0.16, 1.8], 0.17, k, 0.05, 7).quad([0, 0.12, 1.55], [0, 0.75, 2.15], [0, 0.55, 2.15], [0, 0.02, 1.8], dark(k, 0.8)).quad([0, 0.1, 1.55], [0, -0.28, 1.85], [0, -0.1, 1.85], [0, 0.05, 1.7], dark(k, 0.8));
  for (let i = 0; i < 9; i++) for (const [q, y] of [[0, 0.33], [-0.27, 0.08], [0.27, 0.08]]) b.at(new THREE.ConeGeometry(0.06, 0.12, 4), '#c8c8b0', q * (1 - Math.abs(i - 4) * 0.09), y - Math.abs(i - 4) ** 1.8 * 0.012, -0.95 + i * 0.24); for (const q of [-1, 1]) b.quad([q * 0.24, -0.1, -0.7], [q * 0.75, -0.22, -0.35], [q * 0.62, -0.2, -0.15], [q * 0.24, -0.1, -0.35], dark(k, 0.85)).ball(0.035, '#15181c', q * 0.17, 0.08, -1.25);
  const m = b.mesh(MAT.moving); m.scale.setScalar(1.25); leaps(r, { at: g - 45, secs: 8, size: 1.5 }, m, [{ p: 0.02, d: 0.17, s: g - 20, lat: x, yaw: -1.1, high: 1.9, deep: 1.1, far: 4.6, roll: 0.9 }, { p: 0.5, d: 0.17, s: g - 5, lat: x - 1.5, yaw: 1.2, high: 1.7, deep: 1.1, far: 4.6, roll: -0.8 }]);
}

function horses(r) {
  const g = r.stop, up = upright(), S = g + (up ? 6 : 5), herd = ['#7a4a30', '#4a3428', '#b98a5a', '#8f5a38', '#d8ccb8'].slice(0, LITE ? 4 : 5).map((c, i) => ({ i, m: animal(r, r.scene, 'horse', 0, 0, 0, 0, { colour: c, still: true }) }));
  const feet = herd.map(({ m }) => { m.rotation.order = 'YXZ'; m.scale.setScalar(1.15); return m.children[1]; });
  once(r, { at: g - 48, secs: 9, hide: false }, herd.map((e) => e.m), (p, t) => herd.forEach(({ i, m }) => { const q = smooth(0, 1, Math.min(1, p * 1.25 - i * 0.05)), go = q > 0 && q < 0.98, s = S + i * 2.6 - (1 - q) * 5, [x, y, z] = bank(r, -1, s, up ? mix(-5, -8 - (i % 2) * 1.4, q) : mix(13 + i, 0.5 + (i % 2) * 0.7, q)); m.position.set(x, y - (up ? 0.6 : 0) + (go ? Math.abs(sin(t * 6 + i)) * 0.09 : 0), z); m.rotation.y = -PI / 2 + 0.25 - (i % 3) * 0.16; feet[i].rotation.x = go ? sin(t * 6 + i) * 0.1 : -1.25 * smooth(0.9, 1, q) + sin(t * 1.6 + i) * 0.06; }));
}

function swallows(r) {
  const g = r.stop, n = few(64, 0.6), f = flock(r.scene, n, { back: '#5a4a40', front: '#d8d0c4', tip: '#3f342e', size: 0.62 }), x0 = upright() ? -3.5 : -7;
  once(r, { at: g - 47, secs: 9 }, [f.m], (p, t, b) => { const S = Math.max(g - 24 + p * 26, b.s + 15), far = smooth(0.75, 1, p); for (let i = 0; i < n; i++) { const a = t * (1.1 + (i % 5) * 0.16) + i * 2.4, k = 2 + ((i * 0.618) % 1) * 6, x = r.c(S) + x0 + cos(a) * k * 0.8 - far * 16; f.put(i, x, 1.6 + ((i * 0.37) % 1) * 4.6 + sin(a * 1.7) * 0.9 + far * 7, -(S + sin(a) * k), -a + PI, sin(t * 17 + i * 2.1) * (sin(a * 2 + i) > 0.2 ? 0.25 : 1)); } f.done(); });
}

/** A bird of prey comes down, takes a fish from the water and flies off with it. hover: it stops in the air first. */
export function fisher(r, m, { at, secs, s0, lat, from, hover, size = 1 }) {
  const g = new THREE.Group(), f = fish({ back: '#7f96a4', belly: '#e4ecf0', size: 1 }), hit = splash(r, size); f.position.set(0, -0.42, 0.05); m.add(f); g.add(m); m.rotation.order = 'YXZ';
  const down = hover ? 0.52 : 0.48; once(r, { at, secs }, [g], (p, t) => {
    const before = p < down, q = before ? p / down : (p - down) / (1 - down); let s, x, y, pitch, beat;
    if (hover) { const drop = smooth(0.72, 1, q); s = before ? s0 + mix(14, 0, smooth(0, 0.35, q)) : s0 + q * q * 42 + q * 6; x = before ? mix(from, 0, smooth(0, 0.35, q)) : -q * 8; y = before ? mix(9, 0.45, drop ** 1.6) : 0.45 + smooth(0, 1, q) * 13; pitch = before ? 0.35 - drop * 1.2 : 0.35 * (1 - q); beat = before && drop > 0.05 ? 0.95 : sin(t * 13) * 0.6 + 0.1; }
    else { s = before ? s0 + mix(38, 0, q) : s0 - q * 6 + q * q * 20; x = before ? from * (1 - q) ** 1.4 : from * -0.1 * q - q * q * 16; y = before ? 0.7 + 14 * (1 - q) ** 1.9 : 0.7 + smooth(0, 1, q) * 14; pitch = before ? -0.22 * (1 - q) + 0.3 * smooth(0.8, 1, q) : 0.28 * (1 - q); beat = before && q < 0.82 ? 0.14 + sin(t * 1.4) * 0.05 : sin(t * 7.5) * 0.62; }
    const o = g.userData.was ?? [x, s], dx = x - o[0], ds = s - o[1]; if (Math.hypot(dx, ds) > 0.02) g.userData.yaw = Math.atan2(-dx, ds); g.userData.was = [x, s];
    g.position.set(r.c(s0) + lat + x, y, -s); m.rotation.set(pitch, (g.userData.turn = (g.userData.turn ?? 0) + (((g.userData.yaw ?? 0) - (g.userData.turn ?? 0) + PI * 3) % (PI * 2) - PI) * 0.12), 0); m.userData.beat(beat); f.visible = !before; f.rotation.z = sin(t * 15) * 0.25 * (1 - q); hit(r.c(s0) + lat, -s0, (p - down + 0.015) / 0.2);
  });
}

function eagle(r) {
  const g = r.stop, up = upright(), m = bird({ size: 1.7, wing: ['#4a362a', '#2e221c'], span: 1.75, chord: 0.8 }, (b) => b.ball(0.27, '#46332a', 0, 0, 0, [0.9, 0.9, 2]).ball(0.17, '#ffffff', 0, 0.09, -0.6, [0.9, 0.9, 1.2]).at(new THREE.ConeGeometry(0.06, 0.2, 5), '#f0b429', 0, 0.06, -0.84, { rx: -PI / 2 - 0.3 }).quad([-0.12, 0, 0.45], [0.12, 0, 0.45], [0.3, 0.02, 1.02], [-0.3, 0.02, 1.02], '#ffffff').rod([0.08, -0.18, 0.1], [0.05, -0.4, 0], 0.04, '#f0b429').rod([-0.08, -0.18, 0.1], [-0.05, -0.4, 0], 0.04, '#f0b429'));
  fisher(r, m, { at: g - 50, secs: 9, s0: g - 6, lat: up ? -4.6 : -7.6, from: 11, size: 1.2 });
}

function seal(r) {
  const g = r.stop, m = sealHead('#7b7f86', '#4a4e56', 1.5), x = upright() ? -3 : -4.8, ring = splash(r, 0.7);
  once(r, { at: g - 47, secs: 12 }, [m], (p, t, b) => { const k = p < 0.5 ? 0 : 1, q = (p - k * 0.5) / 0.5, S = g - 22 + k * 11, X = r.c(S) + x - k * 1.6, up = smooth(0.06, 0.2, q) * (1 - smooth(0.78, 0.92, q)); m.position.set(X, -0.75 + up * 0.95 + sin(t * 1.5) * 0.05, -S); m.rotation.set(-(1 - up) * 0.5, Math.atan2(X - r.c(b.s) - b.lat, b.s - S + 0.01), 0); ring(X, -S, q < 0.5 ? (q - 0.08) / 0.3 : (q - 0.85) / 0.15); });
}

function muskrat(r) {
  const g = r.stop, near = upright(), G = new THREE.Group(), b = new Bag(); b.ball(0.26, '#6a4a34', 0, 0.02, 0, [0.9, 0.62, 1.7]).ball(0.17, '#7a563c', 0, 0.12, -0.5, [0.95, 0.85, 1.2]).ball(0.05, '#241a18', 0, 0.13, -0.7).ball(0.05, '#5a3e2c', 0.1, 0.24, -0.42).ball(0.05, '#5a3e2c', -0.1, 0.24, -0.42); const tail = new Bag().rod([0, 0, 0], [0, 0, 0.75], 0.045, '#2e2422', 0.02, 5).mesh(MAT.moving); tail.position.set(0, 0.06, 0.4); G.add(b.mesh(MAT.moving), tail, wake(5, 1.3)); G.scale.setScalar(1.25);
  once(r, { at: g - 47, secs: 13 }, [G], (p, t, c) => { const s = g - 23 + p * 21, w = r.w(s), lat = mix(near ? -3 : -4.4, -w + 0.2, smooth(0.35, 1, p)) - 2 * smooth(4, 1, Math.hypot(s - c.s, 3 - c.lat - 6)); G.position.set(r.c(s) + lat, 0.05 + sin(t * 3) * 0.02, -s); G.rotation.y = heading(r, s) + smooth(0.3, 0.7, p) * 0.6; tail.rotation.y = sin(t * 9) * 0.5; });
}

function cranes(r) {
  const g = r.stop, n = LITE ? 8 : 13, all = Array.from({ length: n }, (_, i) => ({ i, m: bird({ size: 1.35, wing: ['#a8a8ac', '#4a4c54'], span: 1.55, chord: 0.55 }, (b) => b.ball(0.2, '#a4a4a8', 0, 0, 0, [0.85, 0.85, 2.1]).rod([0, 0.04, -0.35], [0, 0.06, -1.15], 0.07, '#b4b4b8', 0.055, 5).ball(0.08, '#a8322c', 0, 0.09, -1.2, [0.9, 0.9, 1.2]).rod([0, 0.06, -1.25], [0, 0.03, -1.6], 0.03, '#3a3a40', 0.01, 4).rod([0.05, -0.05, 0.35], [0.04, -0.08, 1.35], 0.025, '#2f3036').rod([-0.05, -0.05, 0.35], [-0.04, -0.08, 1.35], 0.025, '#2f3036')) }));
  once(r, { at: g - 49, secs: 10 }, all.map((e) => e.m), (p, t) => all.forEach(({ i, m }) => { const q = i - Math.floor(n * 0.4), row = Math.abs(q), S = g + 26 - p * 6, x = r.c(S) - 34 + p * 82 - row * 2.7; m.position.set(x, 13.5 + sin(t * 0.8 + i) * 0.3 + row * 0.25, -(S + q * 2.1)); m.rotation.set(0, -PI / 2 + 0.12, 0); m.userData.beat(0.08 + sin(t * 4.6 - row * 0.5) * 0.42); }));
}

export const FOUR = { 'c4-1837': fox, 1840: yorkBoats, 'c4-1847': whiteWhale, 'c4-1848': iceCutters, 'c4-1867': paddleSteamer };
export const FIVE = { 'c5-1870': sturgeon, 'c5-1876': horses, 'c5-batoche': swallows, 'c5-1885': eagle, 'c5-1904': seal, 'c5-1907': muskrat, 'c5-1911': cranes };
