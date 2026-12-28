/** Parts shared by the places of chapter 4: stone houses, a church, long sheds, sailing ships, sleighs, rafts. What they rest on is noted in each scene. */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, dark, few, gable, hull, mix, rng } from '../../journey/kit.js';

/** A box whose top is narrower than its foot: steep roofs with a flat top. */
export const taper = (w, h, d, kx = 0.6, kz = kx) => { const g = new THREE.BoxGeometry(w, h, d), a = g.attributes.position; for (let i = 0; i < a.count; i++) if (a.getY(i) > 0) { a.setX(i, a.getX(i) * kx); a.setZ(i, a.getZ(i) * kz); } return g; };
export const cone = (r, h, n = 8) => new THREE.ConeGeometry(r, h, n);
/** A gable that can be repeated many times: unlike the plain one it knows which way its sides face, or it would draw black. */
export const tentShape = (w, h, d) => { const g = gable(w, h, d); g.computeVertexNormals(); return g; };

/** Stands a building on the bank. In its own space the front looks towards -x, which is always the river, on either bank. */
export function stand({ scene, X, Y }, b, s, off, { turn = 0, sink = 0.15, y } = {}) {
  const x = X(s, off), m = b.mesh(MAT.moving); m.position.set(x, (y ?? Y(x, s)) - sink, -s); m.rotation.y = turn + (off < 0 ? Math.PI : 0); scene.add(m); return m;
}
/** Windows: front looks to -x, side to the end q of the z axis. */
export function front(b, x, y, z, w, h, trim = '#e8e2d4', glass = '#3c4f62') { b.box(0.1, h + 0.24, w + 0.24, trim, x, y - 0.12, z).box(0.14, h, w, glass, x - 0.03, y, z); if (!LITE) b.box(0.17, h, 0.07, trim, x - 0.04, y, z).box(0.17, 0.07, w, trim, x - 0.04, y + h * 0.5, z); }
export function side(b, x, y, z, q, w, h, trim = '#e8e2d4', glass = '#3c4f62') { b.box(w + 0.24, h + 0.24, 0.1, trim, x, y - 0.12, z).box(w, h, 0.14, glass, x, y, z + q * 0.03); if (!LITE) b.box(0.07, h, 0.17, trim, x, y, z + q * 0.04); }

/** Single stones in a slightly different grey, on the front and both ends of a wall. */
const stones = (b, seed, D, L, y, H, wall, n, x = 0) => { const q = rng(seed); for (let i = 0; i < few(n, 0.5); i++) { const k = dark(wall, 0.84 + q() * 0.34), w = 0.4 + q() * 0.5; if (i % 3) b.box(0.06, 0.3, w, k, x - D / 2 - 0.005, y + q() * (H - 0.5), (q() - 0.5) * (L - 1)); else b.box(w, 0.3, 0.06, k, x + (q() - 0.5) * (D - 1), y + q() * (H - 0.5), (q() < 0.5 ? 1 : -1) * (L / 2 + 0.005)); } };

/** A stone or wooden house with a steep roof, chimneys in the end walls and small windows in the roof. The ridge follows the river. */
export function steepHouse(p, s, off, { len = 8.6, deep = 6.8, floors = 1, high = 2.8, peak = 3.9, wall = '#a3a7aa', roof = '#6f665e', trim = '#efe9dc', door = '#5a3a30', dormers = 2, chimneys = 2, turn = 0, snow, smokes = true, boards } = {}) {
  const b = new Bag(), H = high * floors, f = -deep / 2, cover = snow ? '#eef3fa' : roof, base = 0.45;
  b.box(deep + 0.2, base, len + 0.2, '#87847c', 0, 0, 0).box(deep, H, len, wall, 0, base, 0);
  if (boards) for (let i = 1; i < H / 0.4; i++) b.box(deep + 0.05, 0.05, len + 0.05, dark(wall, 0.84), 0, base + i * 0.4, 0);
  else for (const q of [-1, 1]) for (let i = 0; i < H / 0.7; i++) b.box(0.16, 0.42, i % 2 ? 0.7 : 0.45, dark(wall, 1.14), f + 0.02, base + i * 0.7, q * (len / 2 - 0.25));
  if (!boards) stones(b, Math.round(s), deep, len, base, H, wall, 42 * floors);
  const top = base + H; b.at(gable(deep + 1.1, peak, len + 0.3), dark(cover, 0.9), 0, top - 0.12, 0).at(gable(deep + 0.7, peak - 0.18, len + 0.5), snow ? dark(wall, 0.9) : wall, 0, top - 0.15, 0);
  for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { const t0 = i / 3, t1 = (i + 1) / 3, w = (deep + 1.1) / 2 + 0.08, P = (t, up, z) => [q * w * (1 - t), top - 0.1 + peak * t + up, z], z = len / 2 + 0.3 * (q < 0 ? 1 : -1), k = i % 2 ? cover : dark(cover, 0.94), e = q < 0 ? 1 : -1; b.quad(P(t0, 0.1, e * (len / 2 + 0.3)), P(t1, 0.03, e * (len / 2 + 0.3)), P(t1, 0.03, -e * (len / 2 + 0.3)), P(t0, 0.1, -e * (len / 2 + 0.3)), k); }
  for (let i = 0; i < chimneys; i++) { const z = (i ? 1 : -1) * (len / 2 - 0.55); b.box(0.95, 1.9, 0.8, dark(wall, 0.95), 0, top + peak - 0.9, z).box(1.1, 0.16, 0.95, snow ? '#ffffff' : dark(wall, 0.7), 0, top + peak + 1, z); }
  const n = Math.max(2, Math.floor(len / 2.3)), at = (i) => (i - (n - 1) / 2) * (len / n), mid = n % 2 ? (n - 1) / 2 : -1;
  for (let k = 0; k < floors; k++) for (let i = 0; i < n; i++) { if (k === 0 && (i === mid || (mid < 0 && i === n / 2))) continue; const y = base + k * high + 0.85; front(b, f, y, at(i), 0.85, 1.3, trim); }
  const dz = mid < 0 ? at(n / 2) : 0; b.box(0.12, 2.15, 1.2, trim, f - 0.02, base, dz).box(0.16, 1.95, 0.9, door, f - 0.05, base, dz).box(0.9, 0.3, 1.6, '#8f8b84', f - 0.4, 0, dz);
  for (let i = 0; i < dormers; i++) { const z = (i - (dormers - 1) / 2) * (len / (dormers + 0.4)), x = f * 0.62, y = top + peak * 0.3; b.box(1.5, 1.2, 1.05, trim, x + 0.35, y, z).at(gable(1.35, 0.7, 1.9), cover, x + 0.3, y + 1.18, z, { ry: Math.PI / 2 }).box(0.1, 0.85, 0.66, '#3c4f62', x - 0.42, y + 0.18, z); }
  for (const q of [-1, 1]) { side(b, 0.9, base + 0.9, q * len / 2, q, 0.8, 1.2, trim); side(b, -0.9, top + 0.6, q * (len / 2 + 0.24), q, 0.7, 0.95, trim); }
  const m = stand(p, b, s, off, { turn }); if (smokes) p.smoke(m.position.x, m.position.y + top + peak + 1.4, m.position.z + (off < 0 ? 1 : -1) * (len / 2 - 0.55), LITE ? 3 : 5, snow ? '#8f939e' : undefined); return m;
}

/** A parish church of stone: a cross-shaped plan, two rows of windows, two towers in front, a small dome over the crossing. */
export function stoneChurch(p, s, off, { snow, turn = 0, wall = '#a8acae' } = {}) {
  const b = new Bag(), D = 23, W = 10.5, H = 7.4, f = -D / 2, roof = snow ? '#eef3fa' : '#8a929c', tin = '#b9c4ce', trim = '#efe9dc';
  const nave = (w, d, x) => b.box(d, H, w, wall, x, 0, 0).at(gable(w + 0.9, 4.6, d + 0.4), roof, x, H, 0, { ry: Math.PI / 2 });
  stones(b, 5, D, W, 0.2, H, wall, 120); nave(W, D, 0); b.box(6, H, W + 7, wall, 5, 0, 0).at(gable(6.8, 4, W + 7.4), roof, 5, H, 0).box(D + 0.2, 0.35, W + 0.2, dark(wall, 1.12), 0, H - 0.2, 0);
  b.at(new THREE.CylinderGeometry(6, 6, H * 0.86, 10), wall, D / 2, H * 0.43, 0, { s: [0.7, 1, 0.8] }).at(cone(6.3, 3, 10), roof, D / 2, H * 0.86 + 1.5, 0, { s: [0.7, 1, 0.8] });
  b.at(new THREE.CylinderGeometry(1.2, 1.4, 1.6, 8), trim, 5, H + 5, 0).at(new THREE.SphereGeometry(1.35, 8, 5, 0, 6.3, 0, 1.6), tin, 5, H + 5.7, 0).rod([5, H + 7, 0], [5, H + 8.4, 0], 0.07, tin);
  b.box(0.8, H + 3.4, W - 4, wall, f - 0.2, 0, 0).at(gable(W - 3.4, 2.4, 1), dark(wall, 1.08), f - 0.2, H + 3.3, 0, { ry: Math.PI / 2 });
  b.box(0.2, 3.6, 2.4, trim, f - 0.6, 0, 0).box(0.3, 3.2, 1.8, '#5a3a30', f - 0.62, 0, 0).at(gable(3, 0.9, 0.3), trim, f - 0.6, 3.6, 0, { ry: Math.PI / 2 }).box(1.4, 0.35, 5, '#94908a', f - 1.2, 0, 0); front(b, f - 0.62, 5.2, 0, 1.4, 2.4, trim); b.at(new THREE.CylinderGeometry(0.75, 0.75, 0.2, 10), '#3c4f62', f - 0.68, 9.4, 0, { rz: Math.PI / 2 });
  for (const q of [-1, 1]) {
    const z = q * (W / 2 - 0.3), x = f + 1, T = 11.2;
    b.box(3.7, T, 3.7, wall, x, 0, z).box(4, 0.35, 4, dark(wall, 1.14), x, H - 0.1, z).box(4, 0.35, 4, dark(wall, 1.14), x, T, z);
    for (let i = 0; i < few(22, 0.5); i++) b.box(0.06, 0.3, 0.4 + ((i * 0.37) % 0.4), dark(wall, 0.86 + ((i * 0.29) % 0.3)), x - 1.86, 0.4 + ((i * 1.93) % 10.4), z + ((i * 0.71) % 2.6) - 1.3);
    front(b, x - 1.86, 1.6, z, 0.9, 2, trim); front(b, x - 1.86, 5, z, 0.9, 1.7, trim); front(b, x - 1.86, 8.3, z, 0.9, 1.9, trim, '#2e3642'); side(b, x, 8.3, z + q * 1.86, q, 0.9, 1.9, trim, '#2e3642');
    b.at(new THREE.CylinderGeometry(1.15, 1.35, 0.5, 8), tin, x, T + 0.6, z); for (let i = 0; i < 8; i++) { const a = (i + 0.5) * Math.PI / 4; b.rod([x + Math.cos(a) * 1.05, T + 0.8, z + Math.sin(a) * 1.05], [x + Math.cos(a) * 1.05, T + 2.6, z + Math.sin(a) * 1.05], 0.13, trim, 0.13, 4); }
    b.at(new THREE.CylinderGeometry(0.75, 1.5, 0.9, 8), tin, x, T + 3, z).at(cone(0.75, 4.4, 8), tin, x, T + 5.6, z).rod([x, T + 7.6, z], [x, T + 9, z], 0.05, '#4a4e56').rod([x, T + 8.5, z - 0.35], [x, T + 8.5, z + 0.35], 0.05, '#4a4e56');
    for (const [wx, big] of [[-6, 0], [-2.4, 0], [0.8, 0], [5, 7], [9.6, 0]]) for (const y of [1.3, 4.7]) side(b, wx, y, q * (W + big) / 2, q, 1, 1.8, trim);
  }
  return stand(p, b, s, off, { turn, sink: 0.3 });
}

/** A long low shed of pale boards with a row of small windows. */
export function longShed(p, s, off, { len = 24, wall = '#ddd6c6', roof = '#8f8676', turn = 0 } = {}) {
  const b = new Bag(), D = 6.4, H = 2.7, f = -D / 2; b.box(D, H, len, wall, 0, 0.35, 0).at(gable(D + 0.9, 2.1, len + 0.6), roof, 0, H + 0.3, 0).at(gable(D - 0.1, 1.85, len + 0.68), dark(wall, 0.96), 0, H + 0.3, 0);
  for (let i = 0; i <= len / 0.8; i++) b.box(0.05, H, 0.06, dark(wall, 0.8), f - 0.01, 0.35, -len / 2 + i * 0.8);
  const n = Math.floor(len / 2.6); for (let i = 0; i < n; i++) { const z = (i - (n - 1) / 2) * 2.6; if (i % 5 === 2) b.box(0.14, 2.05, 1.15, '#6d6250', f - 0.03, 0.35, z); else front(b, f - 0.02, 1.45, z, 0.75, 0.8, '#f3eee2', '#4a5a66'); }
  for (let i = 1; i < n; i += 3) b.box(0.6, 0.7, 0.6, dark(roof, 0.8), 0, H + 2.2, (i - (n - 1) / 2) * 2.6);
  for (const q of [-1, 1]) side(b, 0, 1.4, q * len / 2, q, 0.9, 0.9, '#f3eee2'); for (let i = 0; i <= len / 4; i++) b.box(D * 0.96, 0.5, 0.4, '#8a8478', 0, -0.05, -len / 2 + i * 4 + 0.2); return stand(p, b, s, off, { turn, sink: 0.05 });
}

/** A sailing ship at anchor: three masts, sails rolled up on the yards. Its bow points to -z. */
export function sailingShip({ len = 25, hullC = '#2c2a30', band = '#d8cfb8', wood = '#8a6440' } = {}) {
  const b = new Bag(), g = new THREE.Group(), w = len * 0.125, h = len * 0.14, n = LITE ? 10 : 16, R = LITE ? 4 : 5; hull(b, { len, w, h, lift: h * 0.32, n, colour: hullC, inside: '#7a5c40', full: 4, planks: 0 });
  for (const q of [-1, 1]) for (let i = 1; i < n - 1; i++) { const t0 = i / n * 2 - 1, t1 = (i + 1) / n * 2 - 1, E = (t) => q * (w * Math.max(0, 1 - Math.abs(t) ** 4) ** 0.75 + 0.03), y = (t) => h * 0.74 + h * 0.32 * Math.abs(t) ** 3; b.rod([E(t0), y(t0), t0 * len / 2], [E(t1), y(t1), t1 * len / 2], 0.13, band, 0.13, 4); }
  b.box(w * 1.7, 0.12, len * 0.8, '#b08f62', 0, h * 0.8, 0).box(w * 1.1, 1.1, 3, '#d8cfb8', 0, h * 0.8, len * 0.3).box(w * 0.8, 0.9, 2, '#8a6440', 0, h * 0.8, -len * 0.16).rod([0, h * 1.15, -len * 0.46], [0, h * 1.9, -len * 0.68], 0.16, wood, 0.08, R);
  const masts = [[-0.27, 0.72], [0.03, 0.8], [0.31, 0.62]].map(([z, k]) => [z * len, k * len]);
  for (const [i, [z, H]] of masts.entries()) {
    b.rod([0, h * 0.5, z], [0, H * 0.62, z], 0.2, wood, 0.15, R).rod([0, H * 0.58, z - 0.1], [0, H, z - 0.1], 0.12, wood, 0.05, R).box(1, 0.12, 0.8, '#5a4030', 0, H * 0.6, z);
    for (const [y, half] of [[0.42, 0.21], [0.62, 0.17], [0.79, 0.125]]) { const Y0 = H * y, q = half * len; b.rod([-q, Y0, z - 0.25], [q, Y0, z - 0.25], 0.07, wood, 0.07, 4).rod([-q * 0.94, Y0 + 0.17, z - 0.25], [0, Y0 + 0.24, z - 0.25], 0.12, '#e6dcc4', 0.2, R).rod([q * 0.94, Y0 + 0.17, z - 0.25], [0, Y0 + 0.24, z - 0.25], 0.12, '#d9cdb2', 0.2, R); }
    const lines = LITE ? 2 : 3; for (const e of [-1, 1]) for (let j = 0; j < lines; j++) b.rod([e * w * 0.96, h * 0.95, z + (j - 1) * 0.9 + 0.5], [0, H * 0.6, z], 0.03, '#3a3230', 0.03, 3);
    b.rod(i ? [0, H * 0.95, z] : [0, H * 0.96, z], i ? [0, masts[i - 1][1] * 0.6, masts[i - 1][0]] : [0, h * 1.85, -len * 0.66], 0.03, '#3a3230', 0.03, 3);
  }
  b.rod([0, h * 1.02, -len * 0.47], [0, -0.5, -len * 0.6], 0.05, '#3a3230', 0.05, 3).rod([0, H0(masts) , masts[2][0]], [0, H0(masts) * 0.86, masts[2][0] + len * 0.17], 0.08, wood, 0.05, 4); g.add(b.mesh(MAT.moving)); return g;
}
const H0 = (m) => m[2][1] * 0.42;

/** A small open rowing boat, or one with a mast. */
export function smallBoat({ colour = '#5f7a70', mast } = {}) { const b = new Bag(); hull(b, { len: 4.6, w: 0.8, h: 0.62, lift: 0.22, n: 10, colour, inside: '#b08a5c', planks: 1 }); for (const z of [-1, 0.2, 1.3]) b.box(1.35, 0.06, 0.28, '#8a6440', 0, 0.4, z); if (mast) b.rod([0, 0.3, -0.6], [0, 4.4, -0.6], 0.06, '#8a6440', 0.04, 5).rod([0, 1.1, -0.6], [0, 1.2, 1.7], 0.05, '#8a6440', 0.04, 5).rod([0, 1.26, -0.5], [0, 1.34, 1.5], 0.11, '#e6dcc4', 0.09, 5); return b.mesh(MAT.moving); }

/** A tree without leaves, from a few thin spikes. */
const spikes = () => {
  const p = [], n = [], rand = rng(7), v = (a, b, t) => a.map((q, i) => mix(q, b[i], t));
  const limb = (a, b, r) => { const d = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)).normalize(), u = new THREE.Vector3(0.31, 0.2, 0.93).cross(d).normalize(), w = d.clone().cross(u); const P = (k) => { const t = (k / 3) * Math.PI * 2, o = u.clone().multiplyScalar(Math.cos(t)).addScaledVector(w, Math.sin(t)); return [[a[0] + o.x * r, a[1] + o.y * r, a[2] + o.z * r], [o.x, o.y + 0.25, o.z]]; }; for (let k = 0; k < 3; k++) { const [A, na] = P(k), [B, nb] = P(k + 1); p.push(...A, ...B, ...b); n.push(...na, ...nb, ...na); } };
  const top = [0.2, 6.4, -0.15]; limb([0, -0.2, 0], top, 0.21); const N = LITE ? 7 : 10;
  for (let i = 0; i < N; i++) { const t = 0.3 + (i / N) * 0.6, a = i * 2.4, l = (1 - t) * 3 + 0.8, s = v([0, -0.2, 0], top, t), e = [s[0] + Math.cos(a) * l, s[1] + l * 0.85, s[2] + Math.sin(a) * l]; limb(s, e, 0.085 * (1.3 - t)); for (let j = 0; j < (LITE ? 1 : 3); j++) { const m = v(s, e, 0.4 + j * 0.2), g = a + (j % 2 ? 0.9 : -0.9), k = l * 0.45; limb(m, [m[0] + Math.cos(g) * k, m[1] + k * (0.7 + rand() * 0.5), m[2] + Math.sin(g) * k], 0.035); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); return g;
};
/** Bare trees at random where `ok(s, off)` allows them. */
export function bareTrees({ inst, X, Y, rand }, n, ok, { s0 = -20, s1 = 250, o0 = 2, o1 = 50, hues = ['#5a4a44', '#6b5a50', '#4c4240', '#77675c'], sides = [-1, 1] } = {}) {
  const list = []; for (let i = 0; i < few(n, 0.62) * 5 && list.length < few(n, 0.62); i++) { const s = mix(s0, s1, rand()), off = sides[Math.floor(rand() * sides.length)] * (o0 + rand() ** 1.5 * (o1 - o0)); if (ok(s, off)) list.push([s, off, rand()]); }
  inst(spikes(), MAT.wood, list, (o, [s, off, q], c, i) => { const x = X(s, off); o.position.set(x, Y(x, s), -s); o.scale.setScalar(0.85 + q * 0.75); o.rotation.y = i * 2.1; c.set(hues[i % hues.length]); }, { reach: 150 });
}

/** A low sleigh with curved runners, made to stand behind a horse that looks to -z. */
export function sleigh(colour = '#a8342c', load) {
  const b = new Bag(); for (const q of [-0.5, 0.5]) { b.rod([q, 0.08, 1.1], [q, 0.08, -0.9], 0.05, '#3a2a26', 0.05, 4).rod([q, 0.08, -0.9], [q, 0.62, -1.4], 0.05, '#3a2a26', 0.04, 4); for (const z of [-0.6, 0.7]) b.rod([q, 0.08, z], [q * 0.9, 0.42, z], 0.04, '#3a2a26', 0.04, 4); b.rod([q * 0.8, 0.5, -1], [q * 0.75, 0.95, -3.3], 0.04, '#6b4a34', 0.04, 4); }
  b.box(1.15, 0.12, 2.1, dark(colour, 0.8), 0, 0.4, 0.05); if (load) { for (let i = 0; i < 9; i++) b.rod([-0.42 + (i % 3) * 0.42, 0.66 + Math.floor(i / 3) * 0.26, -0.9], [-0.42 + (i % 3) * 0.42, 0.66 + Math.floor(i / 3) * 0.26, 1.05], 0.13, i % 2 ? '#9a7450' : '#7d5a3c', 0.13, 6); return b.mesh(MAT.moving); }
  b.box(0.1, 0.6, 1.9, colour, -0.55, 0.45, 0.1).box(0.1, 0.6, 1.9, colour, 0.55, 0.45, 0.1).box(1.15, 0.95, 0.1, colour, 0, 0.45, 1.05).box(1.1, 0.55, 0.1, colour, 0, 0.45, -0.85, { rx: -0.3 }).box(1, 0.12, 0.6, '#5a3a30', 0, 0.8, 0.7).box(1.02, 0.4, 0.9, '#6f5140', 0, 0.62, -0.05); return b.mesh(MAT.moving);
}

/** One crib of a timber raft: squared logs side by side, held by cross pieces. */
export function crib({ cabin, w = 5, len = 8 } = {}) {
  const b = new Bag(), n = LITE ? 7 : 10, k = w / n; for (let i = 0; i < n; i++) b.box(k * 0.93, 0.42, len - (i % 3) * 0.25, ['#c99a5e', '#b98a50', '#d6ab70', '#c08f56'][i % 4], (i - (n - 1) / 2) * k, 0, ((i % 2) - 0.5) * 0.3); for (const z of [-len * 0.36, 0, len * 0.36]) b.box(w, 0.16, 0.3, '#94693c', 0, 0.42, z);
  if (cabin) b.box(2.6, 1.5, 3, '#c9a878', 0, 0.55, 0).at(gable(3, 0.9, 3.4), '#8d6a48', 0, 2.05, 0).box(0.9, 1.25, 0.1, '#4a3428', 0, 0.55, 1.5); return b.mesh(MAT.moving);
}
/** A pile of sawn boards. */
export function lumber(b, x, y, z, { l = 4.4, w = 2, h = 2, turn = 0 } = {}) { const n = Math.round(h / 0.34); for (let i = 0; i < n; i++) b.box(i % 2 ? w : w * 0.94, 0.28, i % 2 ? l * 0.96 : l, ['#e0b878', '#cfa564', '#eac68c'][i % 3], x, y + i * 0.34, z, { ry: turn }); }

/** Takes the grass away where a town has paved or packed ground. ok(x, s) says where it may stay. */
export const clearGrass = (r, ok) => { const m = new THREE.Matrix4(), v = new THREE.Vector3(), none = new THREE.Matrix4().makeScale(0, 0, 0).setPosition(0, -9, 0); for (const { m: g } of r.chunks) if (g.material === MAT.grass) for (let i = 0; i < g.count; i++) { g.getMatrixAt(i, m); v.setFromMatrixPosition(m); if (!ok(v.x, -v.z)) g.setMatrixAt(i, none); } };

/** Snow scenes get stars from the shared sky. This turns them off for a scene in daylight. */
export const daylight = (scene) => scene.traverse((o) => { if (o.material?.uniforms?.night) o.material.uniforms.night.value = 0; });
