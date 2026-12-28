/** Parts shared by the places of chapter 5: frame and brick buildings, a railway, boats, lodges. What each place rests on is noted in its own file. */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, dark, gable, hull } from '../../journey/kit.js';

/** Phones have thicker mist. Where the stop is about something far from the water, this thins it. */
export const clearAir = (scene) => { if (LITE) Object.assign(scene.fog, { near: 58, far: 156 }); };

/** A window: a pale frame, dark glass, one bar. side: the wall it is on, 'f' faces the river, 'e' faces the visitor who comes up the river. */
function pane(b, g, side, u, y, at, w, h, trim, lit) {
  const put = (bag, thick, hh, ww, c, dy, out, boost = 1) => (side === 'f' ? bag.at(new THREE.BoxGeometry(thick, hh, ww), c, at - out, y + dy + hh / 2, u, { boost }) : bag.at(new THREE.BoxGeometry(ww, hh, thick), c, u, y + dy + hh / 2, at + out, { boost }));
  put(b, 0.1, h + 0.2, w + 0.2, trim, -0.1, 0.02);
  put(lit ? g : b, 0.1, h, w, lit ? '#ffb552' : '#3b4a5c', 0, 0.05, lit ? 1.7 : 1); put(b, 0.1, 0.06, w, trim, h * 0.5, 0.07); put(b, 0.1, h, 0.06, trim, 0, 0.07);
}

/**
 * A building with straight walls and a gable roof, its front towards the river.
 * len: along the river. deep: away from it. floors, storey: how many and how high. across: the gable end faces the river.
 * boards: how far apart the lines on the wall are. base: a stone foot. lean: a lower part at the far end. lit: light in the windows.
 */
export function building({ scene, X, Y, smoke }, s, off, o = {}) {
  const { len = 7, deep = 6, floors = 1, storey = 2.6, peak = 2.2, wall = '#d8cfb8', roof = '#7d6f60', trim = '#efe8d8', door = '#5f4030', boards = 0.38, base = '#8f8a84', bays = 3, across, chimneys = [0.25], chimney = '#a0604a', smokes, lean, lit, turn = 0, sink = 0.2, doorAt = 0 } = o;
  const x = X(s, off), y = Y(x, s) - sink, b = new Bag(), g = new Bag(), f = -deep / 2, H = floors * storey, y0 = 0.45, top = y0 + H;
  b.box(deep + 0.2, y0 + 0.3, len + 0.2, base, 0, -0.3, 0).box(deep, H, len, wall, 0, y0, 0);
  if (boards) for (let h = boards; h < H; h += boards) b.box(deep + 0.05, 0.05, len + 0.05, dark(wall, 0.84), 0, y0 + h, 0);
  for (const q of [-1, 1]) b.box(0.16, H, 0.16, trim, f, y0, q * len / 2);
  const ry = across ? Math.PI / 2 : 0, [W, L] = across ? [len, deep] : [deep, len];
  b.at(gable(W + 0.9, peak, L + 0.8), roof, 0, top, 0, { ry }).at(gable(W - 0.4, peak - 0.45, L + 0.86), dark(wall, 0.95), 0, top, 0, { ry });
  const strips = 5, sl = Math.hypot(W / 2 + 0.45, peak); for (const q of [-1, 1]) for (let i = 0; i < strips; i++) { const t = (i + 0.5) / strips, px = q * (W / 2 + 0.45) * (1 - t), py = top + peak * t, a = Math.atan2(peak, W / 2 + 0.45); const m = new THREE.BoxGeometry(sl / strips, 0.07, L + 0.9); b.at(m, i % 2 ? roof : dark(roof, 0.88), across ? 0 : px, py + 0.05, across ? -px : 0, across ? { ry, rz: -q * a } : { rz: -q * a }); }
  for (let n = 0; n < floors; n++) {
    for (let i = 0; i < bays; i++) { const u = ((i + 0.5) / bays - 0.5) * (len - 0.6); if (n === 0 && Math.abs(u - doorAt) < 0.8) continue; pane(b, g, 'f', u, y0 + n * storey + storey * 0.3, f, 0.8, storey * 0.46, trim, lit); }
    const e = Math.max(1, Math.round(deep / 3)); for (let i = 0; i < e; i++) pane(b, g, 'e', ((i + 0.5) / e - 0.5) * (deep - 0.6), y0 + n * storey + storey * 0.3, len / 2, 0.75, storey * 0.46, trim, lit);
  }
  if (door) b.box(0.1, 2.05, 1.15, trim, f - 0.03, y0, doorAt).box(0.12, 1.95, 0.92, door, f - 0.06, y0, doorAt).box(0.7, 0.22, 1.5, '#9a8f80', f - 0.4, y0 - 0.3, doorAt);
  for (const c of chimneys) b.box(0.62, 1.4, 0.62, chimney, across ? 0.9 : 0.25, top + peak - 0.7, c * len).box(0.76, 0.14, 0.76, dark(chimney, 0.8), across ? 0.9 : 0.25, top + peak + 0.66, c * len);
  if (lean) { const l = lean, h = 1.9; b.box(deep * 0.8, h + y0, l, dark(wall, 0.92), 0.3, 0, -len / 2 - l / 2); const z0 = -len / 2, z1 = z0 - l - 0.3, a = -deep * 0.4, c = deep * 0.4 + 0.5; b.quad([a, y0 + h + 0.8, z0], [a, y0 + h, z1], [c, y0 + h, z1], [c, y0 + h + 0.8, z0], dark(roof, 0.9)); b.quad([a, y0 + h - 0.1, z1], [a, y0 + h + 0.7, z0], [a, y0, z0], [a, y0, z1], dark(wall, 0.92)); }
  const m = b.mesh(MAT.moving); m.position.set(x, y, -s); m.rotation.y = turn; scene.add(m); if (g.p.length) m.add(g.mesh(MAT.glow));
  if (smokes) smoke(x + 0.25, y + top + peak + 0.9, -s + chimneys[0] * len, LITE ? 3 : 5);
  return m;
}

/* ---------- the railway ---------- */

/** Rails, ties and gravel that follow the river at one height. skip: stretches where there is no gravel, because a bridge carries the track. */
export function railway({ X, B, inst }, { off, y, from, to, skip = () => false, gravel = '#8b8378' }) {
  const ties = [], bed = (s) => X(s, off), n = 3;
  for (let s = from; s < to; s += n) {
    const a = bed(s), b = bed(s + n), z = -s, w = -s - n;
    if (!skip(s + n / 2)) { B.quad([a - 1.5, y - 0.12, z], [a + 1.5, y - 0.12, z], [b + 1.5, y - 0.12, w], [b - 1.5, y - 0.12, w], gravel); for (const q of [-1, 1]) B.quad(...(q < 0 ? [[a - 2.6, y - 0.75, z], [a - 1.5, y - 0.12, z], [b - 1.5, y - 0.12, w], [b - 2.6, y - 0.75, w]] : [[a + 1.5, y - 0.12, z], [a + 2.6, y - 0.75, z], [b + 2.6, y - 0.75, w], [b + 1.5, y - 0.12, w]]), gravel); }
    for (const q of [-0.72, 0.72]) B.rod([a + q, y + 0.12, z], [b + q, y + 0.12, w], 0.07, '#6d6a70', 0.07, 4);
  }
  for (let s = from; s < to; s += LITE ? 1 : 0.75) ties.push(s);
  inst(new THREE.BoxGeometry(2.3, 0.16, 0.26), MAT.wood, ties, (o, s, c, i) => { o.position.set(bed(s), y - 0.02, -s); o.rotation.y = 0; c.set(i % 3 ? '#6b5240' : '#7d6350'); }, { shadow: false, reach: 95 });
}

const disc = (b, r, w, c, x, y, z, n = 12) => b.at(new THREE.CylinderGeometry(r, r, w, n), c, x, y, z, { rz: Math.PI / 2 });
/** A steam engine of the time with four driving wheels and its tender, facing up the river (-z). wood: it burns wood and has a wide chimney; if not, coal and a straight one. */
export function engine({ wood = true, cab = '#7a3a2c' } = {}) {
  const g = new THREE.Group(), b = new Bag(), iron = '#2c2d34', brass = '#c79a48';
  b.box(1.2, 0.3, 8.4, iron, 0, 1.0, -0.2).rod([0, 2.2, 1.5], [0, 2.2, -2.7], 0.8, '#3a3c46', 0.8, 12).rod([0, 2.2, -2.7], [0, 2.2, -3.9], 0.84, '#23242a', 0.84, 12);
  for (const z of [-2.2, -1, 0.3]) b.rod([0, 2.2, z], [0, 2.2, z - 0.1], 0.83, brass, 0.83, 12);
  if (wood) b.rod([0, 2.9, -3.3], [0, 3.8, -3.3], 0.22, iron, 0.24, 8).rod([0, 3.7, -3.3], [0, 4.45, -3.3], 0.28, iron, 0.78, 10).rod([0, 4.45, -3.3], [0, 4.7, -3.3], 0.78, iron, 0.5, 10); else b.rod([0, 2.9, -3.3], [0, 4.1, -3.3], 0.3, iron, 0.36, 8);
  b.rod([0, 2.9, -1.6], [0, 3.45, -1.6], 0.36, '#4a4c56', 0.32, 8).ball(0.33, brass, 0, 3.45, -1.6).rod([0, 2.9, -0.2], [0, 3.35, -0.2], 0.4, '#4a4c56', 0.34, 8).ball(0.35, brass, 0, 3.35, -0.2).ball(0.18, brass, 0, 3.3, -2.45);
  b.box(0.6, 0.6, 0.45, iron, 0, 2.95, -4.0).box(0.4, 0.4, 0.08, '#f4e2a8', 0, 3.05, -4.25);
  b.box(2.3, 1.1, 2, cab, 0, 1.6, 2.4).box(2.5, 0.16, 2.6, dark(cab, 0.7), 0, 3.95, 2.5); for (const x of [-1.05, 1.05]) for (const z of [1.5, 2.4, 3.3]) b.box(0.14, 1.3, 0.14, cab, x, 2.68, z); b.box(2.2, 1.2, 0.1, '#1d1f26', 0, 2.7, 1.5);
  for (let i = 0; i < 7; i++) { const x = -0.96 + i * 0.32; b.rod([x, 0.3, -5.1 + Math.abs(x) * 0.7], [x * 0.7, 1.15, -4.2], 0.055, '#7a3a2c', 0.055, 4); } b.box(2.1, 0.3, 0.3, '#7a3a2c', 0, 0.95, -4.25);
  for (const z of [-3.5, -2.4, 4.6, 5.6, 7, 7.9]) for (const q of [-0.72, 0.72]) disc(b, 0.42, 0.18, '#3a3034', q, 0.55, z, 10);
  b.box(2.2, 0.3, 4.8, iron, 0, 0.9, 6.2).box(2.2, 1.3, 4.6, cab, 0, 1.2, 6.2).box(2, 0.1, 4.3, '#1d1f26', 0, 2.42, 6.2);
  if (wood) for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) b.rod([-0.85, 2.6 + j * 0.28, 4.5 + i * 0.36], [0.85, 2.6 + j * 0.28, 4.5 + i * 0.36], 0.15, (i + j) % 2 ? '#a07a50' : '#86623e', 0.15, 5); else for (let i = 0; i < 9; i++) b.ball(0.5, i % 2 ? '#24242a' : '#30313a', ((i % 3) - 1) * 0.55, 2.5, 4.7 + Math.floor(i / 3) * 0.9, [1, 0.7, 1]);
  g.add(b.mesh(MAT.moving)); const wheels = [];
  for (const z of [-0.5, 1.4]) for (const q of [-0.74, 0.74]) { const w = new Bag(); w.at(new THREE.TorusGeometry(0.72, 0.09, 5, 16), '#3a3034', 0, 0, 0, { ry: Math.PI / 2 }); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI; w.rod([0, Math.sin(a) * 0.7, Math.cos(a) * 0.7], [0, -Math.sin(a) * 0.7, -Math.cos(a) * 0.7], 0.05, '#8a3a2c', 0.05, 4); } const m = w.mesh(MAT.moving); m.position.set(q, 0.9, z); g.add(m); wheels.push(m); }
  for (const q of [-0.95, 0.95]) g.add(new Bag().rod([q, 0.9, -2.9], [q, 0.9, 1.4], 0.07, '#a9a6a0', 0.07, 4).box(0.4, 0.5, 1, iron, q, 0.95, -3.2).mesh(MAT.moving));
  g.userData.wheels = wheels; return g;
}
/** A wooden car. kind: 'coach' has windows, 'box' has a sliding door for goods. */
export function car(kind, colour) {
  const b = new Bag(), len = kind === 'coach' ? 11 : 8.6; b.box(2.4, 0.3, len, '#33302f', 0, 0.85, 0).box(2.4, kind === 'coach' ? 2.1 : 2.3, len, colour, 0, 1.15, 0);
  for (const z of [-len / 2 + 1.1, -len / 2 + 2.1, len / 2 - 2.1, len / 2 - 1.1]) for (const q of [-0.72, 0.72]) disc(b, 0.42, 0.18, '#3a3034', q, 0.5, z, 8);
  if (kind === 'coach') { b.box(2.7, 0.18, len + 0.5, '#4a4644', 0, 3.25, 0).box(1.5, 0.45, len - 0.4, '#5a5450', 0, 3.4, 0).box(1.8, 0.12, len, '#4a4644', 0, 3.85, 0).box(2.44, 0.12, len, '#d8b45a', 0, 1.75, 0); for (let i = 0; i < 9; i++) b.box(2.46, 0.85, 0.62, '#2f3a48', 0, 2.05, -len / 2 + 1.15 + i * 1.09); } else { b.at(gable(2.7, 0.5, len + 0.3), '#5a5450', 0, 3.45, 0).box(2.48, 2, 1.9, dark(colour, 0.8), 0, 1.25, 0); for (let i = 0; i < 12; i++) b.box(2.44, 2.3, 0.05, dark(colour, 0.82), 0, 1.15, -len / 2 + 0.3 + i * 0.72); }
  const g = new THREE.Group(); g.add(b.mesh(MAT.moving)); g.userData.len = len; return g;
}
/**
 * Puts an engine and its cars on the track and keeps its smoke behind it. head(t): how far up the river the engine is. speed: how fast that changes.
 * seen: the first and last place where it may be seen; tunnels or mist hide the rest.
 */
export function runTrain({ r, scene, X, smoke }, { off, y, cars, wood, cab, head, speed, seen: [a, z], puffs = 9 }) {
  const loco = engine({ wood, cab }), units = [[loco, 0]]; scene.add(loco); let back = 9.4; for (const c of cars) { units.push([c, back + c.userData.len / 2]); back += c.userData.len + 0.6; scene.add(c); }
  const n = scene.children.length; smoke(0, 0, 0, puffs, '#dcd6d2', 1.15); const mine = scene.children.slice(n);
  const X0 = (s) => X(s, off);
  r.updates.push((t) => {
    const s0 = head(t); for (const [m, d] of units) { const s = s0 - d; m.visible = s > a && s < z; m.position.set(X0(s), y + 0.16, -s); m.rotation.y = -Math.atan2(X0(s + 3) - X0(s - 3), 6); }
    for (const w of loco.userData.wheels) w.rotation.x = -s0 / 0.8;
    for (const m of mine) { const age = ((t * 0.1 + m.userData.f) % 1) * 10, s = s0 + 3.3 - age * speed, on = s > a && s < z; Object.assign(m.userData, { x: X0(s), y: on ? y + 4.8 : -30, z: -s }); }
  });
}

/* ---------- boats ---------- */

/** A river steamboat: a flat hull, two open decks, a wheel at the stern, facing up the river. */
export function steamboat() {
  const b = new Bag(), g = new THREE.Group(), white = '#ece6d8', red = '#8f4436', n = 14, L = 23;
  hull(b, { len: L, w: 2.7, h: 1.1, lift: 0.3, n: 18, colour: '#d9d0bd', inside: '#a58a66', stripe: red, full: 8 }); b.box(5.6, 0.14, L - 2.4, '#b09468', 0, 0.95, 0.4);
  b.box(3.4, 2.1, 13, white, 0, 1.08, 1.6).box(5.7, 0.14, 18, '#cbb893', 0, 3.2, 0.6).box(3.2, 2, 11.5, white, 0, 3.32, 1).box(5.2, 0.14, 15.6, '#b9a888', 0, 5.35, 0.8).box(2, 1.7, 2.2, white, 0, 5.5, -2.6).box(2.5, 0.14, 2.8, '#8a7a62', 0, 7.2, -2.6).box(2.04, 0.75, 2.24, '#3b4a5c', 0, 6.2, -2.6);
  for (let i = 0; i < 9; i++) for (const q of [-1, 1]) { const z = -7.6 + i * 2.05; b.rod([q * 2.6, 1.05, z], [q * 2.6, 3.2, z], 0.06, white, 0.06, 4); if (i < 8) { b.rod([q * 2.55, 3.3, z], [q * 2.55, 5.4, z], 0.05, white, 0.05, 4); b.rod([q * 2.6, 3.95, z], [q * 2.6, 3.95, z + 2.05], 0.04, white, 0.04, 4); } b.box(3.44, 0.9, 0.7, '#3b4a5c', 0, i % 2 ? 1.75 : 3.95, Math.min(6.4, -4.6 + i * 1.35)); }
  for (const q of [-1, 1]) b.rod([q * 1.15, 1.1, -4.9], [q * 1.15, 9.4, -4.9], 0.3, '#2c2d34', 0.27, 9).rod([q * 1.15, 9.2, -4.9], [q * 1.15, 9.7, -4.9], 0.3, '#2c2d34', 0.44, 9); b.rod([-1.1, 8, -4.9], [1.1, 8, -4.9], 0.05, '#2c2d34', 0.05, 4).rod([0, 1, -9.6], [0, 6.6, -9.6], 0.07, '#8a6a48', 0.04, 5);
  for (const q of [-1, 1]) b.rod([q * 2.3, 1.3, 9], [q * 2.3, 1.75, 13], 0.14, '#b09468', 0.14, 5);
  const w = new Bag(); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, c = Math.cos(a), k = Math.sin(a); w.at(new THREE.BoxGeometry(4.3, 0.55, 0.09), red, 0, k * 1.55, c * 1.55, { rx: -a }); for (const q of [-2, 0, 2]) w.rod([q, 0, 0], [q, k * 1.7, c * 1.7], 0.05, '#e4dcc8', 0.05, 4); }
  const wheel = w.mesh(MAT.moving); wheel.position.set(0, 1.45, 12.9); g.add(b.mesh(MAT.moving), wheel); g.userData.wheel = wheel; return g;
}

/** An ocean steamship: white hull, two yellow funnels, three masts. It faces the visitor (+z). */
export function steamship(len = 50) {
  const b = new Bag(), g = new Bag(), G = new THREE.Group(), white = '#eef0f0', buff = '#d9a748', deck = '#a98f6a', H = 6;
  hull(b, { len, w: 3.7, h: H, lift: 1.4, n: LITE ? 20 : 30, colour: white, inside: deck, stripe: '#f8f8f4', full: 4 }); b.box(5.6, 0.15, len * 0.62, deck, 0, H - 0.6, 0);
  const half = len / 2; b.box(5, 2, len * 0.52, white, 0, H - 0.5, -1).box(5.9, 0.14, len * 0.56, '#cfc6b0', 0, H + 1.5, -1).box(3.8, 1.7, len * 0.4, white, 0, H + 1.64, -1).box(4.6, 0.14, len * 0.42, '#cfc6b0', 0, H + 3.34, -1).box(4.6, 1.5, 2.6, white, 0, H + 3.4, len * 0.17).box(4.7, 0.6, 2.7, '#3b4a5c', 0, H + 4, len * 0.17);
  for (const z of [len * 0.08, -len * 0.09]) b.rod([0, H + 3, z], [0, H + 10, z - 0.9], 1.15, buff, 1.15, 14).rod([0, H + 9.9, z - 0.89], [0, H + 10.6, z - 0.98], 1.18, '#33333a', 1.18, 14);
  for (const z of [len * 0.31, 0, -len * 0.33]) { b.rod([0, H - 1, z], [0, H + 15, z - 2], 0.2, buff, 0.09, 6); for (const q of [-1, 1]) for (const e of [-3.2, 2.2]) b.rod([q * 3, H + 0.6, z + e], [0, H + 13.4, z - 1.8], 0.03, '#4a4a52', 0.03, 3); }
  b.rod([0, H + 1, half - 0.6], [0, H + 2.4, half + 4.6], 0.18, buff, 0.08, 6);
  for (const y of [2.6, 4.1]) for (let z = -half + 6; z < half - 7; z += 1.7) for (const q of [-1, 1]) { const w = 3.7 * (1 - Math.abs((z * 2) / len) ** 4) ** 0.75; g.at(new THREE.BoxGeometry(0.12, 0.42, 0.42), y > 3 ? '#ffc878' : '#46566a', q * (w * (y > 3 ? 0.985 : 0.93) + 0.02), y, z, { boost: y > 3 ? 1.35 : 0.8 }); }
  for (let z = -len * 0.24; z < len * 0.24; z += 1.5) for (const q of [-1, 1]) g.at(new THREE.BoxGeometry(0.1, 0.8, 0.6), '#ffc878', q * 2.52, H + 0.6, z - 1, { boost: 1.3 });
  for (let i = 0; i < 4; i++) for (const q of [-1, 1]) b.ball(0.5, '#f8f8f4', q * 2.6, H + 2.4, -8 + i * 4.4, [1, 0.8, 2.6]);
  for (let z = -half + 5; z < half - 4; z += 2.4) for (const q of [-1, 1]) { const w = 3.55 * (1 - Math.abs((z * 2) / len) ** 4) ** 0.75; b.rod([q * w, H - 0.5, z], [q * w, H + 0.7, z], 0.04, '#d8d8d4', 0.04, 3).rod([q * w, H + 0.7, z], [q * w, H + 0.7, z + 2.4], 0.035, '#d8d8d4', 0.035, 3); }
  G.add(b.mesh(MAT.moving), g.mesh(MAT.glow)); return G;
}

/* ---------- on the prairie ---------- */

/** The shape of a tipi: plain hide or canvas over a cone of poles. One shape, repeated by inst(). */
export function lodge() {
  const b = new Bag(), n = LITE ? 9 : 12, H = 4.4, R = 1.95, r = 0.16, up = (i, t) => { const a = (i / n) * Math.PI * 2 + 0.26, q = R + (r - R) * t; return [Math.cos(a) * q - t * 0.12, 0.06 + H * t, Math.sin(a) * q]; };
  for (let i = 0; i < n; i++) { const c = i % 2 ? '#eee2c6' : '#e3d5b4'; b.quad(up(i + 1, 0), up(i, 0), up(i, 0.55), up(i + 1, 0.55), c); b.quad(up(i + 1, 0.55), up(i, 0.55), up(i, 0.84), up(i + 1, 0.84), dark(c, 0.9)); b.quad(up(i + 1, 0.84), up(i, 0.84), up(i, 1), up(i + 1, 1), dark(c, 0.62)); }
  for (let i = 0; i < n; i += LITE ? 2 : 1) { const [x, y, z] = up(i + 0.5, 0.93); b.rod([x, y, z], [-x * 2.6 - 0.12, y + 1.25 + (i % 3) * 0.18, -z * 2.6], 0.045, '#7a5a3e', 0.03, 4); }
  b.at(new THREE.CylinderGeometry(0.02, 0.5, 1.45, 5), '#4a382c', -1.62, 0.8, 0.12, { rz: -0.4, s: [0.3, 1, 1] });
  for (const q of [-1, 1]) b.quad([-0.45, 3.5, q * 0.12], [-0.3, 4.5, q * 0.1], [-0.55, 4.7, q * 0.62], [-0.72, 3.8, q * 0.5], '#cbb890');
  return b.mesh(MAT.moving).geometry;
}

/** A thick wall of upright stakes along points [s, off]. */
export function stakes({ X, Y, inst, rand }, pts, { high = 3.6, gate } = {}) {
  const list = []; for (let i = 1; i < pts.length; i++) { const [a, p] = pts[i - 1], [b, q] = pts[i], n = Math.round(Math.hypot(b - a, q - p) / 0.36); for (let k = 0; k < n; k++) { const s = a + ((b - a) * k) / n, off = p + ((q - p) * k) / n; if (gate && Math.abs(s - gate[0]) < 1.6 && Math.abs(off - gate[1]) < 0.4) continue; list.push([s, off, rand()]); } }
  inst(new THREE.CylinderGeometry(0.15, 0.18, high, LITE ? 4 : 5), MAT.wood, list, (o, [s, off, q], c, i) => { const x = X(s, off); o.position.set(x, Y(x, s) + high / 2 - 0.3 + q * 0.16, -s); o.rotation.y = i; c.set(['#a08464', '#8c7256', '#b09472'][i % 3]); }, { reach: 140 });
}

/** A grain elevator of crib walls under boards, with its raised middle, its drive shed and a small office. */
export function elevator({ scene, X, Y }, s, off, { wall = '#8f3a2c', high = 13, roof = '#5a4a44', side = 1 } = {}) {
  const x = X(s, off), y = Y(x, s) - 0.2, b = new Bag(), w = 7, d = 7.4; b.box(w + 0.3, 0.6, d + 0.3, '#8f8a84', 0, 0, 0).box(w, high, d, wall, 0, 0.5, 0);
  for (let h = 0.7; h < high; h += 0.55) b.box(w + 0.05, 0.05, d + 0.05, dark(wall, 0.82), 0, 0.5 + h, 0); for (const p of [-1, 1]) for (const q of [-1, 1]) b.box(0.2, high, 0.2, dark(wall, 0.9), (p * w) / 2, 0.5, (q * d) / 2);
  const t = high + 0.5; b.at(gable(w + 0.7, 3, d + 0.7), roof, 0, t, 0).at(gable(w - 0.3, 2.65, d + 0.76), wall, 0, t, 0).box(2.9, 3.4, 4.6, wall, 0, t + 1.3, 0).at(gable(3.5, 1.3, 5.2), roof, 0, t + 4.7, 0).at(gable(2.7, 1, 5.26), wall, 0, t + 4.7, 0); for (let h = 0; h < 5; h++) b.box(2.94, 0.05, 4.64, dark(wall, 0.82), 0, t + 1.7 + h * 0.6, 0);
  b.box(0.1, 0.9, 0.8, '#3b4a5c', -1.46, t + 3, 0).box(0.8, 0.9, 0.1, '#3b4a5c', 0, t + 3, 2.32).box(0.8, 0.9, 0.1, '#3b4a5c', 0, 8, d / 2 + 0.03);
  b.box(4.2, 3.6, d + 3, wall, -w / 2 - 2, 0.2, 0).at(gable(4.9, 1.3, d + 3.5), roof, -w / 2 - 2, 3.8, 0).at(gable(4.1, 1, d + 3.56), wall, -w / 2 - 2, 3.8, 0).box(2.9, 2.9, 0.12, '#33262a', -w / 2 - 2, 0.35, d / 2 + 1.52);
  b.box(3.2, 2.4, 3.6, wall, -w / 2 - 6.4, 0.2, side * 2).at(gable(3.8, 1.1, 4.1), roof, -w / 2 - 6.4, 2.6, side * 2).box(0.1, 0.9, 0.8, '#e9e2d0', -w / 2 - 8.02, 1.1, side * 2.8).box(0.12, 0.7, 0.6, '#3b4a5c', -w / 2 - 8.04, 1.2, side * 2.8).box(0.1, 1.8, 0.8, '#5f4030', -w / 2 - 8.02, 0.3, side * 1.4);
  const m = b.mesh(MAT.moving); m.position.set(x, y, -s); scene.add(m); return m;
}
