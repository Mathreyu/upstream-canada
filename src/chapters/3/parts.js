/** Parts of chapter 3: houses of boards, stone or clapboard, churches, sailing ships, rowing boats, bark lodges, people in boats. What they rest on is noted in each scene. */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, V, dark, gable, hull, person, tex } from '../../journey/kit.js';

/** Puts a finished bag at a point of the bank. b: solid parts. g: lit parts. */
const place = (scene, b, g, x, y, z, turn = 0) => { const m = b.mesh(MAT.moving); m.position.set(x, y, z); m.rotation.y = turn; if (g?.p.length) m.add(g.mesh(MAT.glow)); scene.add(m); return m; };

/** A roof in rows, with the ridge along z. */
function rows(b, { W, L, top, peak, cover, n = 7, thick = 0.1 }) {
  b.at(gable(W, peak, L), dark(cover, 0.78), 0, top - 0.05, 0);
  for (const q of [-1, 1]) for (let i = 0; i < n; i++) {
    const p = (t, up) => [q * (W / 2 + 0.06) * (1 - t), top - 0.03 + peak * t + up], [ax, ay] = p(i / n, thick), [cx, cy] = p((i + 1) / n, 0.02), z = L / 2 + 0.04, k = i % 2 ? cover : dark(cover, 0.88);
    if (q < 0) b.quad([ax, ay, z], [cx, cy, z], [cx, cy, -z], [ax, ay, -z], k); else b.quad([ax, ay, -z], [cx, cy, -z], [cx, cy, z], [ax, ay, z], k);
  }
}

/**
 * A house with its long side to the water. skin: 'boards' (upright), 'clap' (level boards) or 'stone'. floors, cols: the windows of the long side.
 * chimneys: where on the ridge. fire: end walls that rise above the roof. oven: a round stone oven outside the near end. dig: how far the footing goes down, for a slope.
 */
export function house({ scene, X, Y, smoke }, s, off, { len = 8, deep = 6, high = 2.6, peak = 3.2, skin = 'clap', wall = '#b9a98c', roof = '#7d7468', trim = '#e9e2d2', door = '#5a3f30', glass = '#33445a', floors = 1, cols = 3, chimneys = [0], brick = '#9a6a58', turn = 0, fire, dormers = 0, oven, lit, snow, dig = 0.3, thatch, smokes = true, puffs } = {}) {
  const x = X(s, off), y = Y(x, s), b = new Bag(), g = new Bag(), f = -deep / 2, e = len / 2, base = 0.3, top = base + high, cover = snow ? '#e8eff8' : roof;
  b.box(deep + 0.25, base + dig, len + 0.25, '#8a857f', 0, -dig, 0).box(deep, high, len, wall, 0, base, 0);
  const seam = dark(wall, 0.84), at = (z, w, h, d, c, up, k = 0) => b.box(d, h, w, c, f - k, up, z); // a thing on the long side
  if (skin === 'boards') { for (let z = -e + 0.3; z < e; z += 0.62) at(z, 0.3, high, 0.07, seam, base); for (let u = f + 0.3; u < -f; u += 0.62) b.box(0.3, high, 0.07, seam, u, base, e); for (const z of [-e, 0, e]) at(z, 0.24, high, 0.2, dark(wall, 0.66), base); b.box(deep + 0.1, 0.2, len + 0.1, dark(wall, 0.66), 0, top - 0.2, 0); }
  if (skin === 'clap') { for (let u = base + 0.2; u < top - 0.1; u += 0.42) { at(0, len, 0.07, 0.05, seam, u); b.box(deep, 0.07, 0.05, seam, 0, u, e); } for (const z of [-e, e]) at(z, 0.16, high, 0.16, trim, base); b.box(0.16, high, 0.16, trim, -f, base, e); }
  if (skin === 'stone') for (let i = 0; i < len * floors * 1.5; i++) { const r = (k) => { const n = Math.sin(i * 12.9 + k * 78.2 + s) * 43758.5; return n - Math.floor(n); }; at((r(1) - 0.5) * (len - 0.8), 0.35 + r(2) * 0.4, 0.2, 0.05, r(3) > 0.5 ? seam : dark(wall, 0.92), base + 0.2 + r(4) * (high - 0.6)); }
  b.at(gable(deep - 0.1, peak - (thatch ? 0.5 : 0.25), len + 0.02), dark(wall, 0.94), 0, top, 0);
  rows(b, { W: deep + (thatch ? 1.3 : 0.8), L: len + (fire ? 0.1 : 0.7), top, peak, cover, thick: thatch ? 0.3 : 0.1, n: thatch ? 6 : 7 });
  if (thatch) b.at(new THREE.CylinderGeometry(0.22, 0.22, len + 0.9, 6), dark(cover, 0.82), 0, top + peak - 0.02, 0, { rx: Math.PI / 2 });
  if (fire) for (const q of [-1, 1]) { b.at(gable(deep + 1, peak + 0.5, 0.42), dark(wall, 0.95), 0, top - 0.02, q * e); b.box(1.2, 1.1, 0.6, dark(wall, 0.82), 0, top + peak - 0.2, q * e).box(1.35, 0.15, 0.75, snow ? '#fff' : dark(wall, 0.6), 0, top + peak + 0.9, q * e); }
  else for (const z of chimneys) b.box(0.8, 1.5, 0.95, brick, 0.1, top + peak - 0.6, z).box(0.95, 0.15, 1.1, snow ? '#fff' : dark(brick, 0.75), 0.1, top + peak + 0.88, z);
  const storey = high / floors, wh = Math.min(1.25, storey * 0.5), ww = 0.78, mid = Math.floor(cols / 2), glow = (i, j) => lit && (i * 7 + j * 3 + Math.round(s)) % 3 !== 1;
  for (let j = 0; j < floors; j++) for (let i = 0; i < cols; i++) {
    const z = (i - (cols - 1) / 2) * (len / cols), u = base + j * storey + storey * 0.36;
    if (j === 0 && i === mid) { at(z, 1.15, 2.1, 0.12, trim, base); at(z, 0.92, 1.95, 0.16, door, base); at(z, 1.5, 0.22 + dig, 0.9, '#8a857f', -dig, 0.4); continue; }
    at(z, ww + 0.24, wh + 0.2, 0.1, trim, u - 0.1); (glow(i, j) ? g : b).box(0.13, wh, ww, glow(i, j) ? '#ffbe62' : glass, f - 0.01, u, z, { boost: glow(i, j) ? 1.8 : 1 }); at(z, 0.06, wh, 0.16, trim, u); at(z, ww, 0.06, 0.16, trim, u + wh / 2);
  }
  for (let j = 0; j < floors; j++) for (const w of [-0.26, 0.26]) { const u = base + j * storey + storey * 0.36, on = glow(j, w > 0 ? 4 : 2); if (oven && j === 0) continue; b.box(ww + 0.24, wh + 0.2, 0.1, trim, w * deep, u - 0.1, e); (on ? g : b).box(ww, wh, 0.13, on ? '#ffbe62' : glass, w * deep, u, e + 0.01, { boost: on ? 1.8 : 1 }); b.box(0.06, wh, 0.16, trim, w * deep, u, e).box(ww, 0.06, 0.16, trim, w * deep, u + wh / 2, e); }
  for (let i = 0; i < dormers; i++) { const z = (i - (dormers - 1) / 2) * (len / dormers), u = top + peak * 0.22, k = f * 0.66; b.box(1.5, 1.05, 1.1, trim, k, u, z).at(gable(1.35, 0.6, 1.9), dark(cover, 0.9), k, u + 1.05, z, { ry: Math.PI / 2 }).box(0.08, 0.75, 0.66, glass, k - 0.76, u + 0.16, z); }
  if (oven) { b.ball(1.25, '#a39a90', -0.4, 0.55, e + 0.9, [1, 0.95, 1]).at(new THREE.CylinderGeometry(1.3, 1.45, 0.9, 12), '#8f867c', -0.4, 0.2, e + 0.9); b.box(1.5, high + peak * 0.9, 0.9, '#9a9188', 0, 0, e + 0.2); }
  place(scene, b, g, x, y, -s, turn);
  if (smokes) { const z = oven ? e : fire ? -e : chimneys[0]; smoke(x + Math.sin(turn) * z, y + top + peak + 1, -s + Math.cos(turn) * z, puffs ?? (LITE ? 3 : 5)); }
}

/** A church with its long side to the water and its tower at the near end. spire: how high the point rises over the tower. tower 0: no tower. */
export function church({ scene, X, Y }, s, off, { len = 14, deep = 7, high = 5, peak = 4.4, wall = '#cfc6b4', roof = '#8f99a3', trim = '#efe9dc', tower = 9, wide = 2.8, spire = 6, tip = '#b9c4cc', cross, snow, turn = 0, dig = 1, near = 1, bays = 4, lit } = {}) {
  const x = X(s, off), y = Y(x, s), b = new Bag(), g = new Bag(), cover = snow ? '#e8eff8' : roof, f = -deep / 2;
  b.box(deep + 0.3, dig + 0.3, len + 0.3, '#8a857f', 0, -dig, 0).box(deep, high, len, wall, 0, 0.3, 0).at(gable(deep - 0.1, peak - 0.2, len + 0.02), wall, 0, high + 0.3, 0); rows(b, { W: deep + 0.7, L: len + 0.4, top: high + 0.3, peak, cover });
  for (let i = 0; i < bays; i++) { const z = (i - (bays - 1) / 2) * (len / bays); b.box(0.1, high * 0.56, 1.15, trim, f, 0.3 + high * 0.24, z); (lit ? g : b).box(0.12, high * 0.5, 0.9, lit ? '#ffbe62' : '#3a4a60', f - 0.02, 0.3 + high * 0.27, z, { boost: lit ? 1.7 : 1 }); b.at(new THREE.CylinderGeometry(0.575, 0.575, 0.1, 10), trim, f, 0.3 + high * 0.8, z, { rz: Math.PI / 2 }); }
  b.box(1.5, high * 0.55, 0.12, '#5a3f30', 0, 0.3, near * len / 2 + 0.02).at(new THREE.CylinderGeometry(0.75, 0.75, 0.12, 12), '#3a4a60', 0, 0.3 + high * 0.95, near * len / 2 + 0.03, { rx: Math.PI / 2 });
  if (tower) {
    const z = near * (len / 2 - wide / 2), t = 0.3 + high + tower;
    b.box(wide, high + tower, wide, wall, 0, 0.3, z).box(wide + 0.35, 0.3, wide + 0.35, trim, 0, t - 0.3, z).box(wide + 0.2, 0.2, wide + 0.2, trim, 0, t - 3.1, z);
    for (const [u, w, r] of [[-wide / 2, 0, Math.PI / 2], [0, wide / 2, 0]]) b.box(0.95, 1.7, 0.1, '#2f3a4a', u, t - 2.5, z + w, { ry: r });
    const oct = wide * 0.42; b.at(new THREE.CylinderGeometry(oct, oct * 1.1, 1.6, 8), trim, 0, t + 0.8, z).at(new THREE.CylinderGeometry(oct * 1.25, oct * 1.25, 0.18, 8), tip, 0, t + 1.6, z).at(new THREE.ConeGeometry(oct * 1.18, spire, 8), snow ? '#dfe8f2' : tip, 0, t + 1.65 + spire / 2, z);
    for (let i = 0; i < 4; i++) b.box(0.45, 1, 0.1, '#2f3a4a', Math.sin(i * Math.PI / 2) * oct, t + 0.35, z + Math.cos(i * Math.PI / 2) * oct, { ry: i * Math.PI / 2 });
    if (cross) b.box(0.1, 1.3, 0.1, '#4a4038', 0, t + 1.5 + spire, z).box(0.1, 0.1, 0.75, '#4a4038', 0, t + 2.25 + spire, z);
  }
  place(scene, b, g, x, y, -s, turn);
}

/**
 * A wooden sailing ship, bow towards -z, sunk a little in the water. masts: [where along the hull, how high].
 * rig: 'square' (yards across) or 'fore' (a boom and a gaff along the hull). set: the sails are open; otherwise they are rolled up.
 */
export function ship({ len = 22, wide = 2.9, high = 2.9, masts = [[-0.27, 15], [0.04, 17], [0.31, 12.5]], rig = 'square', colour = '#4a3528', band = '#c9a25a', sail = '#e8dfca', set, snow } = {}) {
  const b = new Bag(), wood = '#8a6a48', tar = '#2f2824', step = LITE ? 9 : 14, deck = high * 0.8, edge = (z) => wide * (1 - Math.abs((z / len) * 2) ** 3) ** 0.75;
  hull(b, { len, w: wide, h: high, lift: high * 0.32, n: step, colour, inside: '#94744e', stripe: band, full: 3, planks: 1 });
  b.box(wide * 1.5, 0.1, len * 0.7, snow ? '#e4ebf4' : '#a98a5e', 0, deck, 0).box(wide * 1.3, high * 0.62, len * 0.17, colour, 0, high * 0.62, len * 0.375).box(wide * 1.36, 0.16, len * 0.18, snow ? '#e8eff8' : band, 0, high * 1.24, len * 0.375);
  for (const q of [-0.36, 0, 0.36]) b.box(0.5, 0.55, 0.1, '#33445a', q * wide, high * 0.88, len * 0.46);
  if (len > 15) b.box(wide * 0.8, 0.6, 1.8, '#7d6044', 0, deck, -len * 0.06).box(1, 0.9, 1.2, '#7d6044', 0, deck, len * 0.16);
  b.rod([0, high * 1.05, -len * 0.42], [0, high * 1.05 + len * 0.13, -len * 0.7], 0.14, wood, 0.07, 5);
  masts.forEach(([p, h], m) => {
    const z = p * len, up = (t) => deck + h * t; b.rod([0, deck - 0.4, z], [0, up(1), z], 0.2, wood, 0.08, 6).box(0.8, 0.12, 0.8, tar, 0, up(0.55), z);
    for (const q of [-1, 1]) for (const d of [-0.9, 0.1, 1.1]) b.rod([q * edge(z + d) * 0.96, high, z + d], [0, up(0.56), z], 0.032, tar, 0.022, 3);
    b.rod([0, up(0.97), z], [0, m ? up(0.5) : high * 1.05 + len * 0.13, m ? masts[m - 1][0] * len : -len * 0.7], 0.026, tar, 0.026, 3);
    if (rig === 'square') [[0.36, 0.6], [0.66, 0.46], [0.86, 0.32]].forEach(([t, k]) => {
      const w = k * h * 0.55; b.rod([-w, up(t), z - 0.25], [w, up(t), z - 0.25], 0.09, tar, 0.07, 5);
      if (!set) for (const q of [-1, 0, 1]) b.at(new THREE.CylinderGeometry(0.2, 0.2, w * 0.6, 6), snow ? '#f4f7fb' : q ? sail : dark(sail, 0.92), q * w * 0.62, up(t) + 0.16, z - 0.25, { rz: Math.PI / 2 });
      else { const h2 = h * 0.24, n = 4; for (let i = 0; i < n; i++) { const belly = (v) => z - 0.3 - Math.sin(v * Math.PI) * 0.9, a = i / n, c = (i + 1) / n; b.quad([-w * (0.95 + a * 0.1), up(t) - a * h2, belly(a)], [w * (0.95 + a * 0.1), up(t) - a * h2, belly(a)], [w * (0.95 + c * 0.1), up(t) - c * h2, belly(c)], [-w * (0.95 + c * 0.1), up(t) - c * h2, belly(c)], i % 2 ? sail : dark(sail, 0.94)); } }
    });
    else {
      const l = len * (masts.length > 1 ? 0.3 : 0.52); b.rod([0, up(0.14), z], [0, up(0.17), z + l], 0.1, wood, 0.08, 5).rod([0, up(0.2), z + 0.2], [0, up(0.3), z + l * 0.75], 0.08, wood, 0.06, 5);
      b.rod([0, up(0.18), z + 0.4], [0, up(0.21), z + l * 0.92], 0.26, snow ? '#f4f7fb' : sail, 0.2, 6);
    }
  });
  const g = new THREE.Group(), m = b.mesh(MAT.moving); m.position.y = -high * 0.36; g.add(m); return g;
}

/** A flat rowing boat of planks, with two people at the oars when crew is true. */
export function rowboat(colour = '#8a6a48', len = 5.6) {
  const b = new Bag(); hull(b, { len, w: 0.95, h: 0.62, lift: 0.2, n: LITE ? 8 : 12, colour, inside: '#a98a5e', stripe: dark(colour, 0.7), full: 3.4, planks: 1 });
  for (const z of [-0.26, 0.02, 0.28]) b.box(1.6, 0.07, 0.26, '#b08f62', 0, 0.42, z * len);
  for (const q of [-1, 1]) b.rod([q * 0.5, 0.75, 0.2], [q * 2.6, 0.05, -0.5], 0.04, '#c4a06a', 0.04, 4);
  const g = new THREE.Group(); g.add(b.mesh(MAT.moving)); return g;
}

/** A picture of a person that moves with a boat and still turns to the camera. */
export function aboard(r, group, look, x, y, z, size = 1.85) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size * 0.652, size), new THREE.MeshLambertMaterial({ map: tex(person(look)), alphaTest: 0.5, side: THREE.DoubleSide })), n = m.geometry.attributes.normal, at = V();
  for (let i = 0; i < 4; i++) n.setXYZ(i, 0, 0.5, 0.86);
  m.position.set(x, y + size / 2, z); m.castShadow = true; group.add(m);
  r.updates.push((t, cam) => { m.getWorldPosition(at); m.rotation.y = Math.atan2(cam.x - at.x, cam.z - at.z) - group.rotation.y; });
}

/** A lodge of bent poles under sheets of birch bark, round on top, with its door to the water. */
export function lodge({ scene, X, Y, smoke }, s, off, { W = 2.1, L = 2.7, H = 2.5, turn = 0, smokes, seed = 1 } = {}) {
  const x = X(s, off), y = Y(x, s) - 0.1, b = new Bag(), n = LITE ? 10 : 14, m = LITE ? 4 : 5, bark = ['#cdb48c', '#b99b70', '#dcc8a4', '#a98a60', '#c4a87c'];
  const p = (i, j, k = 1) => { const a = (i / n) * Math.PI * 2, u = (j / m) * Math.PI / 2, c = Math.max(0, Math.cos(u)) ** 0.55 * k; return [Math.cos(a) * W * c, Math.sin(u) ** 0.9 * H * k, Math.sin(a) * L * c]; };
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const o = 1 + ((i * 7 + j * 3 + seed) % 4) * 0.012; b.quad(p(i, j, o + 0.02), p(i + 1.06, j, o + 0.02), p(i + 1.06, j + 1.04, o), p(i, j + 1.04, o), bark[(i * 3 + j * 5 + seed) % 5]); }
  for (let j = 1; j < m; j += 2) for (let i = 0; i < n; i++) b.rod(p(i, j, 1.045), p(i + 1, j, 1.045), 0.035, '#6b4a30', 0.035, 3);
  for (let i = 0; i < n; i += 2) for (let j = 0; j < m - 1; j++) b.rod(p(i, j, 1.05), p(i, j + 1, 1.05), 0.035, '#6b4a30', 0.035, 3);
  b.box(0.16, 1.5, 1, '#241a18', -W * 0.98, 0, 0).box(0.12, 1.45, 0.5, '#8a5a34', -W * 1.04, 0.05, 0.55).box(0.7, 0.08, 0.7, '#241a18', 0, H - 0.04, 0);
  place(scene, b, null, x, y, -s, turn); if (smokes) smoke(x, y + H, -s, LITE ? 3 : 5, '#efe6de', 0.75);
}

/** A cone of cut hay on a low ring of poles. */
export const haystack = (B, x, y, z, k = 1) => { B.at(new THREE.CylinderGeometry(1.25 * k, 1.05 * k, 1.1 * k, 10), '#c4ab62', x, y + 0.75 * k, z).at(new THREE.ConeGeometry(1.4 * k, 1.7 * k, 10), '#d3bd76', x, y + 2.1 * k, z); for (let i = 0; i < 5; i++) { const a = i * 1.256; B.rod([x + Math.cos(a) * k, y - 0.1, z + Math.sin(a) * k], [x + Math.cos(a) * k, y + 0.35 * k, z + Math.sin(a) * k], 0.07, '#6b5238', 0.07, 4); } };

/** Barrels, boxes and bundles on the shore. kind: 'cask', 'box' or 'bundle'. */
export function goods(B, kind, x, y, z, i = 0) {
  if (kind === 'cask') { B.at(new THREE.CylinderGeometry(0.33, 0.33, 0.95, 9), i % 2 ? '#8f6b46' : '#a47c50', x, y + 0.48, z); for (const u of [0.2, 0.76]) B.at(new THREE.CylinderGeometry(0.36, 0.36, 0.08, 9), '#4a3a30', x, y + u, z); }
  if (kind === 'box') B.box(0.75, 0.55, 1, i % 2 ? '#8a6a48' : '#7a5a40', x, y, z, { ry: i }).box(0.79, 0.09, 1.04, '#5a4230', x, y + 0.4, z, { ry: i });
  if (kind === 'bundle') B.ball(0.42, ['#b9a888', '#8f7f9a', '#7f8f8a', '#a88a72'][i % 4], x, y + 0.3, z, [1, 0.75, 1.15]).box(0.1, 0.62, 0.86, '#6b5844', x, y, z, { ry: i });
}

/** Clear air: the mist starts farther away, so a town or a fort up the river keeps its colours. */
export const clear = (scene, near = 84, lite = 64) => { scene.fog.near = LITE ? lite : near; };

/** Leaves the stars out of a winter sky that is not night. */
export const daySky = (scene, k = 0) => scene.traverse((o) => { const u = o.material?.uniforms; if (u?.night) u.night.value = k; });
