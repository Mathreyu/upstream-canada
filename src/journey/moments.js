/**
 * One thing to notice on each stretch of chapters 1 to 3 (1535 already has its white whales and geese). No words, nothing to collect, nothing to miss.
 * It starts when the canoe comes near. With reduced motion nothing here is added. What each one rests on:
 * - 1639, a great blue heron flies up: a fishing bird of calm fresh water, in Canada from April to late October: Hinterland Who's Who, "Great Blue Heron". No source of the time names the bird here;
 * - 1640, the first snow: in Wendat country snow came on 17 November in one year and "about the month of December" in another: Jesuit Relations, volumes 10 and 8. Not known for 1640 itself;
 * - 1666, passenger pigeons cross low: near Quebec in 1662-63 they passed "in flocks so dense, and so near the ground, that sometimes they were struck down with oars", and went for the grain: Jesuit Relations, volume 48. The species died out in 1914: Redpath Museum, McGill;
 * - 1701, canoes come in to land: about 200 came to Montreal that July: Dictionary of Canadian Biography, "Kondiaronk". They come down the river, from the Great Lakes;
 * - 1709, ice drifts by: people crossed the St. Lawrence in winter by boat among moving ice. The sources found are later or general, so this rests on the season;
 * - 1755, a flock of small sandpipers: they feed on the mud of the Minas Basin from late July to September: Nova Scotia Department of Natural Resources (a search excerpt). Counted today, not in 1755;
 * - 1763, a net comes up with a whitefish: Alexander Henry, "Travels and Adventures", part 1, chapter 6 (see chapters/3/bawating.js);
 * - 1774, a ship under sail passes on its way to the sea: ships reached Quebec every summer (see chapters/3/quebec.js). It is no ship in particular;
 * - 1792, a sail comes loose on the nearest ship: the fleet left on 15 January: Dictionary of Canadian Biography, "Thomas Peters";
 * - 1793, ducks fly up: the Niagara River holds more than 20,000 water birds in fall and winter: BirdLife, "Niagara River Corridor" (a search excerpt). Counted today, not in 1793;
 * - 1815, a loon swims by with a chick on its back: on Lake Superior loons hatch in July, and small chicks ride on a parent: US National Park Service and Geological Survey (search excerpts).
 * Birds are drawn larger than life so that they can be seen on a phone.
 */
import { THREE, MAT, LITE } from './view.js';
import { Bag, few, makeCanoe, mix, smooth, wrap } from './kit.js';
import { ship } from '../chapters/3/parts.js';

const { sin, cos, PI } = Math;

/** A bird with two wings that beat. wing: [colour near the body, colour at the tip], span: the length of one wing. */
function bird({ size = 1, wing, span = 1, chord = 0.5 }, draw) {
  const g = new THREE.Group(), b = new Bag(); draw(b); g.add(b.mesh(MAT.moving));
  const wings = [-1, 1].map((q) => {
    const h = new THREE.Group(), w = new Bag();
    w.quad([0, 0, -chord * 0.6], [q * span * 0.55, 0.06, -chord * 0.5], [q * span * 0.55, 0.06, chord * 0.45], [0, 0, chord * 0.6], wing[0]).quad([q * span * 0.55, 0.06, -chord * 0.5], [q * span, 0, chord * 0.1], [q * span * 0.95, 0, chord * 0.45], [q * span * 0.55, 0.06, chord * 0.45], wing[1]);
    h.add(w.mesh(MAT.moving)); g.add(h); return h;
  });
  g.scale.setScalar(size);
  /** a: how far the wings are up. open: 0 is folded against the body. */
  g.userData.beat = (a, open = 1) => wings.forEach((h, i) => { const q = i ? 1 : -1; h.visible = open > 0.05; h.scale.set(open, 1, 1); h.rotation.z = a * q; });
  return g;
}

/** Many small birds in one mesh. The wings beat because the whole bird is stretched up and down. put(i, x, y, z, yaw, a) */
function flock(scene, n, { back, front, tip, size }) {
  const b = new Bag(); b.ball(0.13, back, 0, 0, 0, [0.9, 0.9, 2.4]).ball(0.1, front, 0, -0.03, -0.26, [0.9, 0.8, 1.2]).quad([-0.05, 0, 0.2], [0.05, 0, 0.2], [0.09, 0, 0.6], [-0.09, 0, 0.6], back);
  for (const q of [-1, 1]) b.quad([0, 0, -0.16], [q * 0.4, 0.3, -0.18], [q * 0.4, 0.3, 0.1], [0, 0, 0.16], back).quad([q * 0.4, 0.3, -0.18], [q * 0.85, 0.42, 0.1], [q * 0.8, 0.42, 0.22], [q * 0.4, 0.3, 0.1], tip);
  const m = new THREE.InstancedMesh(b.mesh().geometry, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }), n), o = new THREE.Object3D(); m.frustumCulled = false; m.visible = false; scene.add(m);
  return { m, put(i, x, y, z, yaw, a) { o.position.set(x, y, z); o.rotation.set(0, yaw, 0); o.scale.set(size, size * (Math.abs(a) < 0.2 ? 0.2 : a), size); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }, done() { m.instanceMatrix.needsUpdate = true; } };
}

/** How far an event is, 0 to 1. It starts when the canoe passes s = at, takes secs, and goes faster when the canoe does. Someone who joins the stretch later does not see it. */
function pace(at, secs) { let p = 0, late; return (dt, b) => { late ??= b.s > at + 12; if (late) return 1; if (b.s >= at && p < 1) p = Math.min(1, p + (dt / secs) * Math.max(1, (b.v ?? 0) / 7.2)); return p; }; }
/** Upright phones show less of the sides, so things come closer to the middle there. */
const upright = () => innerWidth < innerHeight;

/** Runs once. step gets how far it is, 0 to 1, and the clock. */
function once(r, { at, secs, hide = true }, things, step) {
  const go = pace(at, secs); for (const m of things) r.scene.add(m);
  r.updates.push((t, cam, dt, b) => { const p = go(dt, b); for (const m of things) m.visible = !(hide && p >= 1); if (p < 1 || !hide) step(p, t, b); });
}

function heron(r) {
  const S = 84, g = bird({ size: 1.7, wing: ['#8b9bb0', '#3f4a5c'], span: 1.5, chord: 0.62 }, (b) => b.ball(0.24, '#8496ac', 0, 0, 0, [0.85, 0.9, 2.1])), stand = new Bag(), fly = new Bag();
  stand.ball(0.09, '#f1f3f5', 0, 0.86, -0.62, [0.9, 0.9, 1.5]).box(0.07, 0.04, 0.42, '#1f2430', 0, 0.9, -0.46).rod([0, 0.86, -0.72], [0, 0.82, -1.12], 0.035, '#e0a83c', 0.012, 5)
    .rod([0, 0.08, -0.42], [0, 0.34, -0.68], 0.075, '#a9b5c4', 0.06).rod([0, 0.34, -0.68], [0, 0.6, -0.5], 0.06, '#c4ccd6', 0.055).rod([0, 0.6, -0.5], [0, 0.84, -0.6], 0.055, '#dfe4ea', 0.055)
    .rod([-0.07, -0.05, 0.1], [-0.07, -1, 0.12], 0.028, '#5d5a48').rod([0.07, -0.05, 0.1], [0.07, -1, 0.02], 0.028, '#5d5a48');
  fly.ball(0.17, '#c4ccd6', 0, 0.02, -0.52, [0.8, 1, 1.2]).ball(0.1, '#f1f3f5', 0, 0.14, -0.72, [0.9, 0.9, 1.4]).rod([0, 0.14, -0.84], [0, 0.1, -1.24], 0.035, '#e0a83c', 0.012, 5).box(0.07, 0.04, 0.4, '#1f2430', 0, 0.19, -0.56).rod([-0.06, -0.06, 0.4], [-0.05, -0.12, 1.35], 0.03, '#5d5a48').rod([0.06, -0.06, 0.4], [0.05, -0.12, 1.35], 0.03, '#5d5a48'); // in the air: the neck folded, the legs behind
  const still = stand.mesh(MAT.moving), air = fly.mesh(MAT.moving); g.add(still, air);
  const x0 = r.c(S) - r.w(S) + 2.6;
  once(r, { at: 62, secs: 7 }, [g], (p, t) => {
    const up = smooth(0.03, 0.14, p); still.visible = up < 0.6; air.visible = !still.visible; const q = Math.max(0, p - 0.06) / 0.94, s = S + q * q * 74 + q * 10;
    g.position.set(mix(x0, r.c(s) + 1, smooth(0, 0.7, q)), 1.5 + smooth(0, 1, q) * 10.5 + up * 0.7, -s); g.rotation.set(-0.16 * up * (1 - q), -0.5 * sin(Math.min(1, q * 1.5) * PI), 0); g.userData.beat(up ? 0.12 + sin(t * 7) * 0.62 : 0, up);
  });
}

function firstSnow(r) {
  const n = few(460, 0.55), box = [54, 22, 52], seed = Array.from({ length: n }, (_, i) => [(i * 37.7) % box[0], (i * 11.3) % box[1], (i * 23.9) % box[2], (i * 0.618) % 1]), p = new Float32Array(n * 3).fill(-9), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.21, color: '#ffffff' })); m.frustumCulled = false; m.layers.set(1); r.scene.add(m); let k = 0;
  r.updates.push((t, cam, dt, b) => {
    if (b.s > 60) k = Math.min(1, k + dt / 6); g.setDrawRange(0, Math.round(n * k)); if (!k) return;
    seed.forEach(([a, h, q, d], i) => { const x = cam.x - box[0] / 2 + wrap(a + sin(t * 0.7 + d * 40) + t * 0.35 - cam.x, box[0]), y = cam.y - 8 + wrap(h - t * (0.9 + d * 0.7) - cam.y, box[1]), z = cam.z - box[2] + 4 + wrap(q + t * 0.15 - cam.z, box[2]); p.set([x, y < 0.05 || Math.hypot(x - cam.x, y - cam.y, z - cam.z) < 4.5 ? -9 : y, z], i * 3); });
    g.attributes.position.needsUpdate = true;
  });
}

function pigeons(r) {
  const n = few(170, 0.45), S = 92, f = flock(r.scene, n, { back: '#66788f', front: '#c0785e', tip: '#3f4a5e', size: 1.25 });
  once(r, { at: 61, secs: 7 }, [f.m], (p, t) => {
    for (let i = 0; i < n; i++) { const a = (i * 0.618) % 1, b = (i * 0.381 + 0.13) % 1, d = (i * 0.237) % 1, u = p * 128 - a * 46, x = r.c(S) + 44 - u, dip = cos(Math.min(1, Math.abs(x - r.c(S)) / 30) * PI) * 0.5 + 0.5; f.put(i, x, mix(9, 3.1, dip) + b * 3.6 + sin(u * 0.16 + d * 5) * 0.7, -(S + (d - 0.5) * 15 + u * 0.1), PI / 2 - 0.1, sin(t * 15 + i * 1.7) * 1.1 + 0.15); }
    f.m.visible = p > 0; f.done();
  });
}

function landing(r) {
  const three = [0, 1, 2].slice(0, LITE ? 2 : 3).map((i) => ({ i, m: makeCanoe(['#d2ab78', '#c9a06c', '#bd9260'][i], true, ['#4f6f8f', '#a4693a', '#b5814a'][i]) }));
  once(r, { at: 57, secs: 9, hide: false }, three.map((e) => e.m), (p, t) => three.forEach(({ i, m }) => {
    const q = 1 - (1 - Math.min(1, p * 1.12)) ** 1.7, end = 86 + i * 4.6, s = mix(134 + i * 8, end, q), near = smooth(0.62, 1, q), lat = mix(7.6, r.w(s) - 1.5, near), moving = q < 0.97;
    m.position.set(r.c(s) + lat, 0.1 + sin(t * 1.4 + i) * 0.05 * (moving ? 1 : 0.4), -s); m.rotation.y = PI + near * 0.75; m.userData.arms.forEach((a, n) => { a.rotation.x = moving ? sin(t * 4 + n * 0.4 + i) * 0.45 : 0.45; });
  }));
}

function ice(r) {
  const pans = Array.from({ length: LITE ? 16 : 22 }, (_, i) => {
    const b = new Bag(), k = 0.7 + ((i * 0.37) % 1) * 1.5, sides = 6 + (i % 3); b.at(new THREE.CylinderGeometry(k, k * 0.92, 0.22, sides), '#dfeaf8', 0, 0, 0, { s: [1, 1, 0.72] }).at(new THREE.CylinderGeometry(k * 0.86, k * 0.96, 0.1, sides), '#f7fbff', 0, 0.14, 0, { s: [1, 1, 0.72], ry: 0.2 });
    const m = b.mesh(MAT.moving); r.scene.add(m); return { m, i, k, lat: (i % 2 ? 1 : -1) * (2.4 + ((i * 0.618) % 1) * (upright() ? 5.5 : 8.6)), s0: i * 6.7 };
  });
  r.updates.push((t, cam, dt, b) => pans.forEach(({ m, i, k, lat, s0 }) => {
    const s = 40 + wrap(s0 - t * (1 + (i % 4) * 0.12), 148), close = smooth(5, 1.5, Math.abs(s - b.s)), gap = lat - b.lat, push = close * Math.max(0, k + 1.1 - Math.abs(gap)) * (gap < 0 ? -1 : 1); // it slides aside for the canoe
    m.position.set(r.c(s) + lat + push, 0.03 + sin(t * 1.1 + i) * 0.03, -s); m.rotation.y = i + t * 0.05 * (i % 2 ? 1 : -1);
  }));
}

function sandpipers(r) {
  const n = few(190, 0.45), f = flock(r.scene, n, { back: '#ffffff', front: '#ffffff', tip: '#d8d0c6', size: 0.72 }), pale = new THREE.Color('#e4dccf'), brown = new THREE.Color('#6a5847');
  once(r, { at: 60, secs: 7.5 }, [f.m], (p, t) => {
    const q = smooth(0, 1, p) * 0.5 + p * 0.5, a = q * PI * 1.9, s = 92 + q * 34 + sin(a) * 9, x = r.c(s) - 19 + sin(a * 0.75) * 27, y = 1 + smooth(0, 0.12, p) * 3.2 + sin(a * 1.4) * 1.8 + smooth(0.8, 1, p) * 6, yaw = -cos(a * 0.75) * 1.3;
    f.m.material.color.copy(brown).lerp(pale, smooth(-0.2, 0.7, sin(a * 2.6))); // the whole flock turns pale when it turns
    for (let i = 0; i < n; i++) { const u = i * 2.4, k = Math.sqrt((i + 0.5) / n), wide = 1 + smooth(0, 0.2, p) * 0.5; f.put(i, x + cos(u) * k * 5.6 * wide + sin(t * 2 + i) * 0.2, Math.max(0.5, y + sin(u * 1.7) * k * 1.7), -(s + sin(u) * k * 3.4), yaw + sin(i) * 0.12, sin(t * 21 + i * 2.1)); }
    f.done();
  });
}

function whitefish(r) {
  const near = r.near; if (!near) return; const b = new Bag();
  b.ball(0.2, '#e9f0f4', 0, 0, 0, [0.6, 1, 2.6]).ball(0.17, '#9db0bd', 0, 0.09, 0, [0.6, 0.8, 2.6]).quad([0, 0, 0.45], [0, 0.28, 0.82], [0, 0, 0.7], [0, -0.28, 0.82], '#8fa3b0').ball(0.04, '#1f2430', 0.09, 0.03, -0.4).ball(0.04, '#1f2430', -0.09, 0.03, -0.4);
  const fish = b.mesh(MAT.moving); fish.scale.setScalar(1.7); fish.position.set(-2.35, -1.95, -1.7); near.net.add(fish); const far = upright() ? 14 : 9; if (upright()) near.turn = 2.3;
  r.updates.push((t, cam, dt, b) => { near.on = far * (1 - smooth(97, 107, b.s)); }); // ahead of the visitor first, then left behind, out of the view at the stop
  once(r, { at: 64, secs: 5, hide: false }, [], (p, t) => { near.up = smooth(0.05, 0.4, p); fish.visible = p > 0; fish.rotation.set(0, 0.6, sin(t * 17) * 0.5 * (1 - p * 0.75)); });
}

function sails(r) {
  const m = ship({ len: 19, wide: 2.4, high: 2.4, masts: [[-0.22, 13], [0.06, 14.5], [0.3, 11]], colour: '#4a3a30', set: true }); m.rotation.y = PI; const go = pace(57, 10); let more = 0; r.scene.add(m);
  r.updates.push((t, cam, dt, b) => { if (b.s > 84) more += dt / 6; const p = Math.min(1, go(dt, b) + more), s = 141 - p * 92; m.visible = p < 1 && s > b.s - 24; m.position.set(r.c(s) - 9.4, sin(t * 0.8) * 0.06, -s); m.rotation.z = 0.035 + sin(t * 0.6) * 0.012; });
}

function looseSail(r) {
  const m = r.first; if (!m) return; const sheet = new THREE.Group(), b = new Bag(), w = 0.6 * 17 * 0.55, n = 5, belly = (v) => -0.35 - sin(v * PI) * 0.8;
  for (let i = 0; i < n; i++) { const a = i / n, c = (i + 1) / n; b.quad([-w * 0.95, -a, belly(a)], [w * 0.95, -a, belly(a)], [w, -c, belly(c)], [-w, -c, belly(c)], i % 2 ? '#f2ead8' : '#e6dcc6'); }
  sheet.add(b.mesh(MAT.moving)); sheet.position.set(0, 2.9 * 0.8 + 17 * 0.36 - 2.9 * 0.36, 0.04 * 23 - 0.25); m.add(sheet);
  once(r, { at: 60, secs: 6, hide: false }, [], (p, t) => { const k = smooth(0.05, 0.75, p); sheet.visible = k > 0.01; sheet.scale.set(1, 0.05 + k * 4.4, 1 + sin(t * 2.2) * 0.12); });
}

function ducks(r) {
  const n = LITE ? 6 : 9, S = 86, all = Array.from({ length: n }, (_, i) => { const drake = i % 3 !== 1; return { i, g: bird({ size: 1.25, wing: [drake ? '#e8ebee' : '#8d8a88', '#2a2c34'], span: 0.85, chord: 0.42 }, (b) => b.ball(0.24, drake ? '#f3f5f6' : '#97928e', 0, 0, 0, [0.95, 0.8, 1.9]).ball(0.16, drake ? '#22262e' : '#8a8480', 0, 0.02, 0.32, [0.9, 0.7, 1.5]).ball(0.15, drake ? '#1d3a34' : '#6b4634', 0, 0.26, -0.46).ball(0.05, drake ? '#ffffff' : '#6b4634', 0.11, 0.24, -0.54).ball(0.05, drake ? '#ffffff' : '#6b4634', -0.11, 0.24, -0.54).box(0.08, 0.05, 0.18, '#2a2c34', 0, 0.2, -0.66)) }; });
  once(r, { at: 64, secs: 6.5 }, all.map((e) => e.g), (p, t) => all.forEach(({ i, g }) => {
    const q = Math.max(0, p - 0.03 - i * 0.012) / 0.85, run = smooth(0, 0.12, q), s0 = S + ((i * 5) % 9) * 1.15, s = s0 + q * q * 66 + q * 14, lat = -4.6 + ((i * 7) % n) * 1.05;
    g.position.set(r.c(s) + lat * (1 + q * 0.5), 0.16 + (q > 0 ? Math.abs(sin(q * 34)) * 0.12 * (1 - run) : sin(t * 1.6 + i) * 0.03) + smooth(0.1, 1, q) * 9, -s); g.rotation.set(-0.2 * run * (1 - smooth(0.3, 0.7, q)), q > 0 ? 0 : sin(t * 0.3 + i * 2) * 0.7, 0); g.userData.beat(sin(t * 19 + i) * 0.7, q > 0 ? 1 : 0);
  }));
}

function loon(r) {
  const ring = (b, y, z, k) => { for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2; b.ball(0.022, '#f6f8f8', cos(a) * k, y, z + sin(a) * k * 0.8); } }, g = new THREE.Group(), b = new Bag();
  b.ball(0.32, '#3a424e', 0, 0.04, 0, [1, 0.72, 2.1]).ball(0.24, '#f1f3f2', 0, -0.04, -0.42, [0.95, 0.7, 1.2]).rod([0, 0.1, -0.5], [0, 0.5, -0.64], 0.11, '#14201f', 0.09).ball(0.135, '#14201f', 0, 0.58, -0.72, [0.9, 0.9, 1.35]).rod([0, 0.58, -0.86], [0, 0.55, -1.22], 0.04, '#15181c', 0.01, 5).ball(0.03, '#c0302a', 0.1, 0.62, -0.8).ball(0.03, '#c0302a', -0.1, 0.62, -0.8); ring(b, 0.34, -0.57, 0.105);
  for (let i = 0; i < 22; i++) b.box(0.06, 0.035, 0.06, '#f4f6f6', (((i * 0.618) % 1) - 0.5) * 0.42, 0.262 - Math.abs((((i * 0.618) % 1) - 0.5) * 0.42) * 0.28, -0.3 + ((i * 0.37) % 1) * 0.8);
  b.ball(0.13, '#4a403a', 0, 0.34, 0.06, [0.95, 0.85, 1.25]).ball(0.09, '#4a403a', 0, 0.47, -0.08).rod([0, 0.46, -0.15], [0, 0.45, -0.24], 0.022, '#1c1c1e', 0.008, 4); // the chick
  g.add(b.mesh(MAT.moving)); g.scale.setScalar(1.75); const near = upright();
  once(r, { at: 57, secs: 16, hide: false }, [g], (p, t, b) => {
    const s = 88 + (p * 6 + sin(p * 5) * 1.5) * (near ? 0.3 : 1), lat = Math.max(mix(10.4, near ? 3.3 : 5.6, smooth(0, near ? 0.22 : 0.8, p)), b.lat + 3 * smooth(7, 3, Math.abs(s - b.s))); // it keeps out of the canoe's way
    g.position.set(r.c(s) + lat, 0.1 + sin(t * 1.5) * 0.035, -s); g.rotation.set(0, 0.95 - p * 1.1 + sin(t * 0.5) * 0.1, sin(t * 1.2) * 0.03);
  });
}

export const MOMENTS = { 1639: heron, 1640: firstSnow, 1666: pigeons, 1701: landing, 1709: ice, 'c3-1755': sandpipers, 'c3-1763': whitefish, 'c3-1774': sails, 'c3-1792': looseSail, 'c3-1793': ducks, 'c3-1815': loon };
export const addMoment = (reach, r) => MOMENTS[reach]?.(r);
