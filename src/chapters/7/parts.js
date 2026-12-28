/** Parts shared by the seven places of chapter 7: walls with windows, roads, cars of each decade, people with coats and suitcases, far mountains. No image files. */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, citizen, dark, noise, paint, smooth, tex } from '../../journey/kit.js';

/** A point on the land: s along the river, off from the water's edge. */
export const spot = ({ X, Y }) => (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };

/** Clearer air for places whose main thing stands far from the canoe. Phones see less far, so they need it most. */
export const clearAir = ({ scene }, lite = [58, 158], full = [56, 180]) => { [scene.fog.near, scene.fog.far] = LITE ? lite : full; };

/** A flat strip that follows the river: a road, a path, an apron. Its height is that of the land in its middle. */
export function strip({ B, X, Y }, off, wide, colour, { s0 = 56, s1 = 188, step = 2, up = 0.06, y } = {}) {
  const h = (s) => (y ?? Y(X(s, off + wide / 2), s)) + up;
  for (let s = s0; s < s1; s += step) { const a = X(s, off), b = X(s + step, off), h0 = h(s), h1 = h(s + step); B.quad([a, h0, -s], [a + wide, h0, -s], [b + wide, h1, -s - step], [b, h1, -s - step], colour); }
}

/** A window or a door on a wall that faces the river (side 'x') or the traveller (side 'z'). It sits on the bag `b`, its light on `g`. */
export function pane(b, side, x, y, z, w, h, { trim = '#e8e0d0', glass = '#4f7ea6', shine = '#a9cbe0', lit, g, bar = true } = {}) {
  const put = (bag, t, hh, ww, c, dy, dw = 0, o) => (side === 'x' ? bag.box(t, hh, ww, c, x - t / 4, y + dy, z + dw, o) : bag.box(ww, hh, t, c, x + dw, y + dy, z + t / 4, o));
  put(b, 0.12, h + 0.2, w + 0.2, trim, -0.1);
  if (lit) { put(g, 0.18, h, w, lit, 0, 0, { boost: 1.5 }); } else { put(b, 0.18, h, w, glass, 0); if (shine) put(b, 0.2, h * 0.34, w * 0.5, shine, h * 0.58, w * 0.18); }
  if (bar) put(b, 0.24, h, 0.07, trim, 0);
}

/** A round-topped opening on a wall that faces the river. */
export function archPane(b, x, y, z, w, h, { trim = '#d9d2c4', glass = '#3f5c78', bars = 3 } = {}) {
  const disc = (r, t, c) => b.at(new THREE.CylinderGeometry(r, r, t, LITE ? 12 : 18), c, x, y + h, z, { rz: Math.PI / 2 });
  b.box(0.14, h, w + 0.4, trim, x, y, z); disc(w / 2 + 0.2, 0.14, trim); b.box(0.22, h, w, glass, x, y, z); disc(w / 2, 0.22, glass);
  for (let i = 1; i <= bars; i++) { const q = (i / (bars + 1) - 0.5) * w; b.box(0.28, h + Math.sqrt(Math.max(0, w * w / 4 - q * q)) - 0.05, 0.08, trim, x, y, z + q); }
  for (let k = 1; k <= Math.floor(h / 1.4); k++) b.box(0.28, 0.08, w, trim, x, y + k * 1.4, z);
}

/** A block with rows of windows on the two walls the traveller sees. x is the front, towards the river; z the middle. */
export function block(b, x, y, z, { deep, len, floors, fh = 2.2, wall, trim, gap = 2.2, w = 1.1, h = 1.3, foot = 0.6, castle, top = 0.5, skip = () => false, ...win }) {
  const H = foot + floors * fh + top; b.box(deep, H, len, wall, x + deep / 2, y, z).box(deep + 0.24, foot, len + 0.24, dark(wall, 0.82), x + deep / 2, y, z).box(deep + 0.3, 0.22, len + 0.3, trim, x + deep / 2, y + H - top * 0.6, z);
  const n = Math.max(1, Math.floor((len - 1) / gap)), m = Math.max(1, Math.floor((deep - 1) / gap));
  for (let f = 0; f < floors; f++) {
    for (let i = 0; i < n; i++) if (!skip(f, i, n)) pane(b, 'x', x, y + foot + f * fh + 0.45, z + (i - (n - 1) / 2) * gap, w, h, { trim, ...win, lit: typeof win.lit === 'function' ? win.lit(f, i) : win.lit });
    if (win.ends !== false) for (let i = 0; i < m; i++) pane(b, 'z', x + deep / 2 + (i - (m - 1) / 2) * gap, y + foot + f * fh + 0.45, z + len / 2, w, h, { trim, ...win, lit: typeof win.lit === 'function' ? win.lit(f, i + 7) : win.lit });
  }
  if (castle) { for (let q = -len / 2 + 0.4; q <= len / 2; q += 1.3) b.box(0.5, 0.6, 0.7, trim, x + 0.1, y + H, z + q); for (let q = 0.4; q < deep; q += 1.3) b.box(0.7, 0.6, 0.5, trim, x + q, y + H, z + len / 2 - 0.1); }
  return y + H;
}

/** Cars that look like their years. fin: about 1960. box: about 1970. bug: a small round car. pickup: about 1960. new: about 1990. They face -z. */
export function car(kind, colour, roof = colour) {
  const b = new Bag(), glass = '#35506a', chrome = '#d5dbe2', K = { fin: [5.1, 1.86], box: [4.9, 1.86], bug: [3.8, 1.55], pickup: [4.9, 1.8], new: [4.2, 1.72], van: [4.5, 1.8] }[kind], [l, w] = K, e = l / 2;
  if (kind === 'bug') { b.ball(1, colour, 0, 0.62, 0, [0.78, 0.52, 1.85]).ball(1, colour, 0, 0.95, 0.15, [0.66, 0.62, 1.05]).box(1.24, 0.34, 1.2, glass, 0, 1, 0.12).box(0.9, 0.3, 1.86, glass, 0, 1.02, 0.12); for (const z of [-1.15, 1.2]) for (const q of [-0.68, 0.68]) b.ball(0.46, dark(colour, 0.92), q, 0.45, z, [0.45, 0.85, 1.1]); }
  else {
    b.box(w, 0.5, l, colour, 0, 0.36, 0).box(w - 0.1, 0.16, l - 0.12, colour, 0, 0.84, 0);
    if (kind === 'pickup') b.box(w - 0.2, 0.62, 1.5, glass, 0, 0.98, -0.35).box(w - 0.14, 0.12, 1.5, roof, 0, 1.6, -0.35).box(w - 0.3, 0.06, 2.1, dark(colour, 0.5), 0, 0.98, 1.35).box(0.1, 0.34, 2.1, colour, w / 2 - 0.08, 0.95, 1.35).box(0.1, 0.34, 2.1, colour, -w / 2 + 0.08, 0.95, 1.35).box(w - 0.1, 0.34, 0.1, colour, 0, 0.95, 2.4);
    else if (kind === 'van') b.box(w - 0.16, 0.72, 3.1, glass, 0, 0.98, 0.55).box(w - 0.1, 0.12, 3.1, roof, 0, 1.68, 0.55); else b.box(w - 0.26, 0.5, l * 0.46, glass, 0, 0.98, 0.25).box(w - 0.34, 0.09, l * 0.36, roof, 0, 1.47, 0.25);
    const cab = kind === 'van' ? [-0.95, 0.5, 2.05] : kind === 'pickup' ? [-1.05, 0.35] : [-0.75, 0.25, 1.25]; for (const q of [-1, 1]) for (const z of cab) b.box(0.09, kind === 'van' ? 0.7 : 0.5, 0.1, roof, q * (w / 2 - 0.13), 0.98, z);
    if (kind === 'fin') for (const q of [-1, 1]) b.box(0.12, 0.26, 1.7, colour, q * (w / 2 - 0.08), 0.98, e - 0.95).box(0.06, 0.09, l - 0.3, chrome, q * (w / 2), 0.62, 0).ball(0.1, '#d6322c', q * (w / 2 - 0.14), 0.92, e, [1, 1, 0.7]);
    if (kind !== 'new' && kind !== 'van') b.box(w + 0.06, 0.14, 0.12, chrome, 0, 0.4, -e).box(w + 0.06, 0.14, 0.12, chrome, 0, 0.4, e).box(w * 0.55, 0.2, 0.06, chrome, 0, 0.6, -e - 0.02); else b.box(w + 0.02, 0.2, l + 0.1, dark(colour, 0.6), 0, 0.34, 0);
    for (const q of [-0.66, 0.66]) b.box(0.3, 0.2, 0.08, '#fff3c4', q, 0.62, -e).box(0.34, 0.18, 0.08, '#c3362c', q, 0.62, e);
  }
  for (const z of [-l * 0.3, l * 0.3]) for (const q of [-1, 1]) b.at(new THREE.CylinderGeometry(0.33, 0.33, 0.22, 10), '#22242c', q * (w / 2 - 0.1), 0.33, z, { rz: Math.PI / 2 }).at(new THREE.CylinderGeometry(0.16, 0.16, 0.25, 8), chrome, q * (w / 2 - 0.1), 0.33, z, { rz: Math.PI / 2 });
  return b.mesh(MAT.moving);
}
/** Puts a car on the land, along the river. */
export function park(p, m, s, off, back, up = 0.06) { const { r, X, Y, scene } = p, x = X(s, off); m.position.set(x, Y(x, s) + up, -s); m.rotation.y = -(r.c(s + 2) - r.c(s - 2)) / 4 + (back ? Math.PI : 0); if (!m.parent) scene.add(m); return m; }
/** Cars that go along the road and come round again. list: [mesh, off, where it starts, back] */
export function traffic(p, list, { from = 58, to = 184, speed = 4.5, up } = {}) { const L = to - from; p.r.updates.push((t) => { for (const [m, off, s, back] of list) { const q = (t * speed + s) % L; park(p, m, back ? to - q : from + q, off, back, up); } }); }

/** A person in clothes of the time: `look` as in citizen(), and coat, hat, toque, cap, helmet, nurse, bag (a suitcase) or box (something carried). */
export function portrait(look) {
  const c = citizen({ shoes: '#3a2a26', ...look }), g = c.getContext('2d'), p = (x, y, w, h, k) => { g.fillStyle = k; g.fillRect(x, y, w, h); }, ink = '#241a26', { top = '#35558a', coat, hat, toque, helmet, nurse, bag, box, apron } = look;
  if (coat) { p(9, 28, 13, 10, ink); p(10, 28, 11, 9, top); p(18, 28, 3, 9, dark(top, 0.68)); p(15, 15, 1, 22, dark(top, 0.6)); p(12, 14, 7, 2, coat === true ? dark(top, 0.8) : coat); }
  if (apron) p(11, 19, 7, 14, apron);
  if (hat) { p(6, 2, 19, 3, ink); p(7, 3, 17, 1, hat); p(9, 0, 13, 3, hat); p(9, 2, 13, 1, dark(hat, 0.6)); }
  if (toque) { p(9, 0, 13, 6, ink); p(10, 0, 11, 4, toque); p(10, 4, 11, 2, dark(toque, 0.75)); }
  if (helmet) { p(8, 0, 15, 6, ink); p(9, 0, 13, 5, helmet); p(8, 4, 15, 1, dark(helmet, 0.8)); }
  if (nurse) { p(10, 0, 11, 4, ink); p(11, 0, 9, 3, '#ffffff'); }
  if (bag) { p(0, 28, 11, 11, ink); p(4, 26, 3, 3, ink); p(1, 30, 9, 8, bag); p(1, 30, 9, 1, dark(bag, 1.25)); p(3, 30, 1, 8, dark(bag, 0.6)); p(7, 30, 1, 8, dark(bag, 0.6)); }
  if (box) { p(8, 18, 15, 11, ink); p(9, 19, 13, 9, box); p(14, 19, 3, 9, dark(box, 0.8)); }
  return c;
}
export function standAt({ scene, r }, x, y, z, look, size = 1.85) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size * 0.652, size), new THREE.MeshLambertMaterial({ map: tex(portrait(look)), alphaTest: 0.5, side: THREE.DoubleSide })), n = m.geometry.attributes.normal;
  for (let i = 0; i < 4; i++) n.setXYZ(i, 0, 0.5, 0.86); m.position.set(x, y + size / 2 - 0.05, z); m.castShadow = true; m.userData.y = m.position.y; scene.add(m); r.people.push(m); return m;
}
/** folk: a list of [s, off, look, size]. */
export function crowd(p, folk) { const at = spot(p); for (const [s, off, look, size] of folk) { const [x, y, z] = at(s, off); standAt(p, x, y, z, look, size); if (look.umbrella) p.B.at(new THREE.ConeGeometry(0.72, 0.34, 8), look.umbrella, x, y + (size ?? 1.85) + 0.32, z).rod([x + 0.24, y + 0.9, z], [x, y + (size ?? 1.85) + 0.4, z], 0.025, '#33201c', 0.025, 4); } }

/** Trees with round crowns, as planted along streets and lawns. list: [s, off, height, colour] */
export function streetTrees(p, list) {
  const { inst, rand } = p, at = spot(p), stems = [], crowns = [];
  for (const [s, off, h, c] of list) { const [x, y, z] = at(s, off); stems.push([x, y, z, h]); const n = LITE ? 7 : 11; for (let i = 0; i < n; i++) { const a = i * 2.4, k = Math.sin(((i + 0.5) / n) * Math.PI) * h * 0.2; crowns.push([x + Math.cos(a) * k, y + h * (0.55 + (i / n) * 0.42), z + Math.sin(a) * k, h * (0.15 + rand() * 0.045), c]); } }
  inst(new THREE.CylinderGeometry(0.09, 0.17, 1, 6), MAT.wood, stems, (o, [x, y, z, h], c) => { o.position.set(x, y + h * 0.3, z); o.scale.set(h * 0.2 + 0.3, h * 0.64, h * 0.2 + 0.3); c.set('#6b4f3a'); });
  inst(new THREE.IcosahedronGeometry(1, 1), MAT.leaf, crowns, (o, [x, y, z, q, k], c, i) => { o.position.set(x, y, z); o.scale.setScalar(q); c.set(k).offsetHSL(0, 0, ((i * 0.618) % 1) * 0.09 - 0.045); });
}

/** Street lamps. lit: they glow. */
export function lamps(p, list, lit, h = 4.2) { const at = spot(p); for (const [s, off] of list) { const [x, y, z] = at(s, off); p.B.rod([x, y, z], [x, y + h, z], 0.08, '#4a5058', 0.05).rod([x, y + h, z], [x - 0.9, y + h + 0.25, z], 0.05, '#4a5058', 0.05, 4); if (lit) p.G.box(0.5, 0.14, 0.26, lit, x - 1, y + h + 0.1, z, { boost: 2.2 }); else p.B.box(0.5, 0.14, 0.26, '#e8e4d4', x - 1, y + h + 0.1, z); } }

/** Takes the reeds off the banks, for walls and paved shores. */
export function noReeds(r) { r.chunks = r.chunks.filter(({ m, small, reach }) => { if (!(small && reach === 90 && m.material === MAT.grass)) return true; m.removeFromParent(); m.dispose(); return false; }); }

/** Mountains too far away to come closer. They follow the traveller. tall: height from the direction in radians. snow: the height where snow begins. */
export function peaks({ r, scene }, { tall, snow = 20, rock = '#5f7088', ice = '#f2f6fb', shade = '#6f8cb8', base, sun = -1, seed = 3, haze = 0.45, R = 205 }) {
  const N = LITE ? 100 : 150, M = 9, pos = [], col = [], K = (c) => new THREE.Color(c), top = Array.from({ length: N + 1 }, (_, i) => { const a = (i / N - 0.5) * 3; return tall(a) * (0.62 + noise(a * 9 + seed, seed) * 0.5 + (noise(a * 31, seed * 3) - 0.5) * 0.22); });
  const P = (i, j) => { const k = j / M, a = (i / N - 0.5) * 3 + (noise(i * 0.7, j * 0.9 + seed) - 0.5) * 0.02, rr = R - k * 46 + (noise(i * 0.55, j * 0.8 + seed * 5) - 0.5) * 17 * (j ? 1 : 0); return [Math.sin(a) * rr, top[i] * (1 - k ** 0.82), -Math.cos(a) * rr]; };
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) for (const t of [[P(i, j), P(i, j + 1), P(i + 1, j + 1)], [P(i, j), P(i + 1, j + 1), P(i + 1, j)]]) {
    const [u, v, w] = t, n = new THREE.Vector3(v[0] - u[0], v[1] - u[1], v[2] - u[2]).cross(new THREE.Vector3(w[0] - u[0], w[1] - u[1], w[2] - u[2])).normalize(), y = (u[1] + v[1] + w[1]) / 3, light = Math.max(0, Math.min(1, 0.42 + n.x * sun * 0.95 + n.y * 0.2)), white = smooth(snow - 4, snow + 4, y + (noise(i * 0.9, j * 1.3) - 0.5) * 14) * smooth(0.12, 0.4, n.y);
    const k = K(rock).lerp(K(ice), white).multiply(K(shade).lerp(K('#ffffff'), light)).lerp(K(base), haze * (1 - white * 0.35) + smooth(16, 0, y) * (0.97 - haze)); for (const q of t) { pos.push(...q); col.push(k.r, k.g, k.b); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); m.frustumCulled = false; m.renderOrder = -5; scene.add(m);
  r.updates.push((t, cam) => m.position.set(cam.x, -1, cam.z)); return m;
}

/** Falling water: a white sheet that moves down. */
export function fall({ r, scene }, x, y0, y1, z, wide, lean = 1.4) {
  const map = tex(paint(32, 64, (p) => { p(0, 0, 32, 64, '#bcd2de'); for (let i = 0; i < 260; i++) { const x0 = Math.floor(noise(i * 3.7, 1) * 32), y = Math.floor(noise(i * 1.9, 7) * 64), k = 3 + (i % 9); for (let j = 0; j < k; j++) p(x0, (y + j) % 64, 1, 1, ['#ffffff', '#8fb2c4', '#f4fafc', '#a8c4d2', '#6f98ac'][i % 5]); } })); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(wide / 5, (y1 - y0) / 9);
  const n = 8, g = new THREE.PlaneGeometry(wide, y1 - y0, 1, n), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const k = 0.5 - a.getY(i) / (y1 - y0); a.setZ(i, Math.sqrt(Math.max(0, k)) * lean); } g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide })); m.position.set(x, (y0 + y1) / 2, z); scene.add(m); r.updates.push((t) => { map.offset.y = (t * 0.75) % 1; }); return m;
}

/** A bridge of round arches across the river at s. */
export function archBridge({ B, r }, s, { y = 7.5, x0, x1, spans, wall = '#b9b4a8', wide = 5, foot = -1.5 }) {
  const z = -s, L = (x1 - x0) / spans, n = LITE ? 8 : 12; B.box(x1 - x0, 0.6, wide, wall, (x0 + x1) / 2, y, z); for (const q of [-1, 1]) { B.box(x1 - x0, 0.16, 0.2, dark(wall, 0.9), (x0 + x1) / 2, y + 1.3, z + q * wide / 2); for (let i = 0; i <= spans * 5; i++) B.box(0.18, 0.75, 0.2, dark(wall, 0.9), x0 + (i / (spans * 5)) * (x1 - x0), y + 0.6, z + q * wide / 2); }
  for (let k = 0; k < spans; k++) { const m = x0 + (k + 0.5) * L, R = L / 2 - 0.7; for (let i = 0; i < n; i++) { const u = ((i + 0.5) / n) * 2 - 1, top = foot + 1.6 + Math.sqrt(1 - u * u * 0.98) * (y - foot - 2.2); B.box((R * 2) / n + 0.02, y - top + 0.05, wide - 0.5, dark(wall, 0.92), m + u * R, top, z); } }
  for (let k = 0; k <= spans; k++) B.box(1.6, y - foot, wide, wall, x0 + k * L, foot, z);
}

/** A house with a roof that curves out over the walls, as in old villages on the St. Lawrence. The door faces the river. */
export function curvedHouse(p, s, off, { len = 7.4, deep = 6, high = 2.7, peak = 3.6, wall = '#f4f0e6', roof = '#a33d34', trim = '#ffffff', door = '#2f5f7f', lit, porch = true, turn = 0 } = {}) {
  const [x, y, z] = spot(p)(s, off), b = new Bag(), g = new Bag(), f = -deep / 2, W = deep / 2 + 0.95, L = len / 2 + 0.35, n = 7;
  b.box(deep + 0.2, 0.7, len + 0.2, '#9a948a', 0, -0.1, 0).box(deep, high, len, wall, 0, 0.6, 0); for (let i = 0; i < 8; i++) b.box(deep + 0.04, 0.04, len + 0.04, dark(wall, 0.88), 0, 0.85 + i * 0.32, 0);
  const at = (t) => [W * (1 - t), 0.6 + high - 0.25 + peak * t ** 1.42];
  for (const q of [-1, 1]) for (let i = 0; i < n; i++) { const [ax, ay] = at(i / n), [cx, cy] = at((i + 1) / n), c = i % 2 ? roof : dark(roof, 0.9); b.quad([q * ax, ay, L], [q * cx, cy, L], [q * cx, cy, -L], [q * ax, ay, -L], c); for (const e of [-1, 1]) b.quad([q * ax * 0.98, ay - 0.06, e * (L - 0.3)], [q * cx * 0.98, cy - 0.06, e * (L - 0.3)], [0, cy - 0.06, e * (L - 0.3)], [0, ay - 0.06, e * (L - 0.3)], wall); }
  for (let q = -L + 0.5; q < L; q += 0.9) for (let i = 0; i < n; i += 1) { const [ax, ay] = at(i / n), [cx, cy] = at((i + 1) / n); b.rod([-ax, ay + 0.04, q], [-cx, cy + 0.04, q], 0.035, dark(roof, 0.8), 0.035, 3); }
  b.box(0.8, 1.7, 0.9, '#a0604a', 0.2, 0.6 + high + peak - 1, len * 0.3).box(0.12, 2.05, 1.05, trim, f, 0.6, 0).box(0.16, 1.9, 0.85, door, f - 0.02, 0.62, 0);
  const o = { trim, glass: '#4a6a86', lit, g }; for (const q of [-0.32, 0.32]) pane(b, 'x', f, 1.5, q * len, 0.95, 1.3, o); for (const q of [-1.6, 1.6]) pane(b, 'z', q, 1.5, len / 2, 0.95, 1.3, o); pane(b, 'z', 0, high + 1.25, L - 0.28, 0.9, 1.1, o);
  for (const q of [-0.27, 0.27]) { const [dx, dy] = at(0.36); b.box(1.5, 1.35, 1.25, wall, -dx + 0.75, dy - 0.25, q * len).at(new THREE.ConeGeometry(1.15, 0.8, 4), roof, -dx + 0.7, dy + 1.45, q * len, { ry: Math.PI / 4 }); pane(b, 'x', -dx, dy + 0.05, q * len, 0.7, 0.9, o); }
  if (porch) { b.box(1.9, 0.18, len, '#c9bfae', f - 0.95, 0.45, 0); for (const q of [-0.48, -0.17, 0.17, 0.48]) b.box(0.13, high - 0.2, 0.13, trim, f - 0.86, 0.6, q * len); for (const a of [-1, 1]) b.box(0.08, 0.08, len * 0.3, trim, f - 1.75, 1.35, a * len * 0.33); b.box(1.2, 0.3, 1.5, '#a9a296', f - 2.2, 0.05, 0); }
  const m = b.mesh(MAT.moving); m.position.set(x, y, z); m.rotation.y = turn; p.scene.add(m); if (g.p.length) m.add(g.mesh(MAT.glow)); return m;
}
