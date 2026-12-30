/**
 * The Welland Canal in Ontario, a grey, bright day in November 1988. A lake ship has come out of the lock and under the raised road. It is not one real lock or bridge. What the picture rests on:
 * - a canal with concrete walls and locks 80 feet (24 m) wide with steel gates, for ships up to 740 feet (226 m) long; open from spring to December: Wikipedia, "Welland Canal"; Toronto Public Library, photograph "Canada, Ontario, Welland Canal, locks and ships", 1989 (title only);
 * - roads that cross on steel bridges whose deck is lifted straight up between two towers: Historical Marker Project, "Vertical Lift Bridges, St. Catharines"; the Garden City Skyway, a high road on many piers, just past one of them: Wikipedia, "Welland Canal" and "Homer Bridge";
 * - lake ships are long and narrow, with the wheelhouse high at the bow and the engine at the stern: Wikipedia, "Lake freighter".
 * Simplified: the ship is about a third of its real length, and the lock stands closer. Guessed: the ship's colours (no source for 1988), the weather, the clothes. The works behind are plain sheds, not real plants. No name, mark or sign on anything.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, dark, few, gable, hash, smooth } from '../../journey/kit.js';
import { bareTrees, mow, quay } from '../6/parts.js';
import { car, noReeds, standAt } from './parts.js';

const c = bend(0.7, 0.3, 1), W = 19, TOP = 2, STEEL = '#6f8a7c';
/** Where the bridge is, and where the ship lies at the stop. The ship is long: 64, half of it on each side of its middle. */
export const BRIDGE = { s: 186, low: 2.1, high: 17.5 }, SHIP = { from: 252, to: 150, lat: -10, half: 4.6, long: 32 };

/** The lake ship, riding high and empty. Its bow is at +z, towards the traveller. */
export function laker() {
  const b = new Bag(), L = SHIP.long, w = 4.5, black = '#23272f', boot = '#a83c2e', white = '#f4f2ea', deck = '#8f4a3a';
  const half = (t) => w * (t > 0.86 ? Math.max(0, 1 - ((t - 0.86) / 0.14) ** 2.2) ** 0.55 : t < -0.9 ? 1 - ((-t - 0.9) / 0.1) ** 2 * 0.34 : 1), top = (t) => 5.2 + 1.5 * smooth(0.8, 0.86, t) + 0.35 * smooth(0.86, 1, t) + 0.5 * smooth(-0.84, -0.9, t);
  const P = (t, q, y) => [q * half(t) * (y < 1.6 ? 0.985 : 1), y, t * L + (t > 0.9 && y > 3 ? (y - 3) * 0.12 : 0)];
  const m0 = LITE ? 16 : 24, ts = [...Array.from({ length: m0 }, (_, i) => -1 + (i / m0) * 1.86), 0.86, 0.9, 0.93, 0.955, 0.975, 0.988, 0.996, 1], n = ts.length - 1;
  for (let i = 0; i < n; i++) { const a = ts[i], d = ts[i + 1], k = i % 2 ? 1 : 0.95; for (const q of [-1, 1]) for (const [y0, y1, col] of [[-0.6, 1.7, boot], [1.7, 1.82, '#d8d2c4'], [1.82, 0, black]]) { const A = y1 || top(a), D = y1 || top(d), s = q > 0 ? [P(a, q, y0), P(d, q, y0), P(d, q, D), P(a, q, A)] : [P(d, q, y0), P(a, q, y0), P(a, q, A), P(d, q, D)]; b.quad(...s, dark(col, k)); }
    b.quad([-half(a) * 0.97, top(a) - 0.12, a * L], [half(a) * 0.97, top(a) - 0.12, a * L], [half(d) * 0.97, top(d) - 0.12, d * L], [-half(d) * 0.97, top(d) - 0.12, d * L], dark(deck, i % 2 ? 1 : 0.92)); }
  b.quad([-half(-1), -0.6, -L], [-half(-1), 5.7, -L], [half(-1), 5.7, -L], [half(-1), -0.6, -L], black); for (const q of [-1, 1]) b.rod([q * half(-0.5) * 0.98, 5.95, -0.88 * L], [q * half(0.5) * 0.98, 5.95, 0.8 * L], 0.045, white, 0.045, 3).rod([q * 2.4, 4.6, 0.965 * L], [q * 2.5, 3.2, 0.97 * L], 0.2, '#4a4e54', 0.3, 5);
  /* hatches along the deck, and the small crane on rails that lifts their covers */
  const m = LITE ? 14 : 19; for (let i = 0; i < m; i++) { const z = (-0.76 + (i / (m - 1)) * 1.48) * L; b.box(6.4, 0.42, 1.5, '#a85a46', 0, 5.08, z).box(6.6, 0.1, 1.65, '#c8765c', 0, 5.5, z); } for (const q of [-3.7, 3.7]) for (const z of [-0.8, 0.8]) b.rod([q, 5.1, 7 + z], [q, 7.7, 7 + z], 0.13, '#e0a83a', 0.13, 4); b.box(8, 0.45, 2.1, '#e0a83a', 0, 7.6, 7);
  /* the wheelhouse at the bow */
  const z = 0.875 * L; b.box(6.8, 2.1, 4.6, white, 0, 6.5, z).box(7.2, 0.14, 5, '#d8d4c8', 0, 8.6, z).box(5.6, 1.9, 3.6, white, 0, 8.7, z + 0.2).box(5.66, 0.8, 3.66, '#33485c', 0, 9.35, z + 0.2).box(6.6, 0.16, 4.3, '#a83c2e', 0, 10.6, z + 0.3); for (let i = 0; i <= 6; i++) b.box(0.12, 0.8, 3.7, white, -2.8 + i * 0.933, 9.35, z + 0.2); for (const q of [-1, 1]) for (let i = 0; i < 3; i++) b.box(0.08, 0.7, 0.7, '#33485c', q * 3.42, 7.2, z - 1.4 + i * 1.4); for (let i = 0; i < 4; i++) b.box(0.8, 0.7, 0.08, '#33485c', -2.3 + i * 1.53, 7.2, z + 2.32);
  b.rod([0, 10.7, z], [0, 14.4, z - 0.2], 0.12, '#d8d4c8', 0.07, 5).box(2, 0.16, 0.3, white, 0, 12.6, z - 0.1).rod([0, 5.2, 0.7 * L], [0, 12, 0.69 * L], 0.16, '#d8d4c8', 0.09, 5).rod([0, 6.6, 0.99 * L], [0, 8.6, 1.01 * L], 0.07, '#d8d4c8', 0.05, 4); for (const q of [-1, 1]) for (let i = 0; i < 5; i++) b.rod([q * half(0.86 + i * 0.03) * 0.95, 6.7, (0.86 + i * 0.03) * L], [q * half(0.86 + i * 0.03) * 0.95, 7.5, (0.86 + i * 0.03) * L], 0.04, white, 0.04, 3);
  /* the engine house and the funnel at the stern */
  const y = -0.88 * L; b.box(7.4, 2.3, 6.4, white, 0, 5.4, y).box(7.8, 0.14, 6.8, '#d8d4c8', 0, 7.7, y).box(5.2, 1.8, 4.2, white, 0, 7.8, y).rod([0, 9.4, y - 0.4], [0, 13.2, y - 0.7], 1.25, '#e0a83a', 1.15, 12).rod([0, 13.2, y - 0.7], [0, 14, y - 0.75], 1.2, black, 1.15, 12); for (const q of [-1, 1]) b.ball(0.5, '#e8743a', q * 3.5, 8.6, y, [0.8, 0.8, 2.3]).rod([q * 3.1, 7.8, y - 0.9], [q * 3.6, 9.4, y - 0.9], 0.06, white, 0.06, 3);
  const g = new THREE.Group(); g.add(b.mesh(MAT.moving)); return g;
}

/** The part of the bridge that goes up: a steel truss with a road, and a cabin on top. Its middle is at 0, its road at y = 0. */
export function span() {
  const b = new Bag(), w = W * 2 + 2.6, n = 12, h = 4.6; b.box(w, 0.4, 5.4, '#5a6068', 0, -0.4, 0);
  for (const q of [-2.7, 2.7]) { b.box(w, 0.42, 0.36, STEEL, 0, -0.5, q).box(w - 6, 0.36, 0.34, STEEL, 0, h, q); for (let i = 0; i <= n; i++) { const x = (i / n - 0.5) * w; if (i && i < n) b.box(0.24, h, 0.22, STEEL, x, 0, q); if (i < n) { const x2 = ((i + 1) / n - 0.5) * w, up = i < n / 2; if (i === 0) b.rod([x, 0, q], [x2, h, q], 0.19, STEEL, 0.19, 4); else if (i === n - 1) b.rod([x, h, q], [x2, 0, q], 0.19, STEEL, 0.19, 4); else b.rod([x, up ? h : 0, q], [x2, up ? 0 : h, q], 0.11, STEEL, 0.11, 4); } } b.box(w, 0.09, 0.09, '#d8dcd8', 0, 1, q * 0.94); }
  for (let i = 1; i < n; i++) b.box(0.18, 0.2, 5.4, STEEL, (i / n - 0.5) * w, h, 0); b.box(4, 2.4, 3.4, '#e4e2d8', 0, h + 0.3, 0).box(4.06, 0.9, 3.46, '#33485c', 0, h + 1.3, 0).box(4.6, 0.2, 4, '#5f7468', 0, h + 2.7, 0); return b.mesh(MAT.moving);
}

function lorry(load, cab) {
  const b = new Bag(); b.box(2.1, 2.3, 6.4, load, 0, 1, 1.5).box(2, 0.25, 9, '#33363c', 0, 0.72, 0.4).box(2, 1.9, 1.8, cab, 0, 0.7, -3.1).box(1.9, 0.7, 0.08, '#33485c', 0, 1.7, -4.02).box(2.04, 0.6, 0.9, '#33485c', 0, 1.7, -3.2).box(2.1, 0.3, 0.12, '#c8ccd0', 0, 0.6, -4.04); for (const z of [-3, 0, 3.2, 4.2]) for (const q of [-0.95, 0.95]) b.at(new THREE.CylinderGeometry(0.46, 0.46, 0.3, 10), '#22242c', q, 0.46, z, { rz: Math.PI / 2 }); return b.mesh(MAT.moving);
}

function build(p) {
  const { r, B, G, rand, scene, smoke } = p, x = (s, o, side = 1) => r.c(s) + side * (W + o); [scene.fog.near, scene.fog.far] = LITE ? [58, 236] : [56, 206]; noReeds(r); mow(r, (px, s) => { const o = Math.abs(px - r.c(s)) - W; return o < 8 || (Math.abs(s - BRIDGE.s) < 8 && o < 60) || (px > r.c(s) ? o < 14 && s > 90 : false); });

  /* concrete walls on both sides, a path on top, posts for ropes, ladders, dark wooden fenders */
  for (const side of [-1, 1]) {
    quay(p, { s0: 8, s1: 214, off0: -0.4, off1: 6.6, top: TOP, colour: '#b0aea6', face: '#a29e94', edge: '#c8c4b8', slabs: 3.5, side, step: 3 });
    for (let s = 14; s < 212; s += 8) { const X0 = x(s, 0.5, side); B.rod([X0, TOP, -s], [X0, TOP + 0.62, -s], 0.2, '#e0b03a', 0.26, 7); } for (let s = 18; s < 212; s += 16) { const X0 = x(s, -0.5, side); for (const q of [-0.25, 0.25]) B.box(0.08, 2.2, 0.08, '#5a5c60', X0, 0, -s + q); for (let k = 0; k < 5; k++) B.box(0.08, 0.06, 0.5, '#5a5c60', X0, 0.2 + k * 0.42, -s); for (const q of [-1.6, 0, 1.6]) B.box(0.3, 2.3, 0.3, '#6a5a48', x(s + 8, -0.55, side), -0.4, -s - 8 + q); }
    for (let s = 30; s < 206; s += 22) { const X0 = x(s, 5.6, side); B.rod([X0, TOP, -s], [X0, TOP + 7, -s], 0.11, '#8f989c', 0.07, 5).rod([X0, TOP + 7, -s], [X0 - side * 1.5, TOP + 7.3, -s], 0.06, '#8f989c', 0.06, 4).box(0.8, 0.14, 0.3, '#e8e6da', X0 - side * 1.8, TOP + 7.2, -s); }
  }

  /* the bridge: two steel towers with wheels and heavy blocks, roads that lead to it, cars and lorries that wait behind barriers */
  { const z = -BRIDGE.s, m = r.c(BRIDGE.s), T = 27;
    for (const side of [-1, 1]) { const X0 = m + side * (W + 2.9); B.box(5, 2.4, 8, '#b8b4aa', X0, 0, z); for (const a of [-1.5, 1.5]) for (const q of [-2.9, 2.9]) B.box(0.5, T, 0.5, STEEL, X0 + a, TOP, z + q); const h = 3.4; for (let k = 0; k < 8; k++) { const y = TOP + k * h; for (const q of [-2.9, 2.9]) B.box(3.4, 0.24, 0.24, STEEL, X0, y + h - 0.2, z + q).rod([X0 - 1.5, y, z + q], [X0 + 1.5, y + h, z + q], 0.1, STEEL, 0.1, 4).rod([X0 + 1.5, y, z + q], [X0 - 1.5, y + h, z + q], 0.1, STEEL, 0.1, 4); if (k > 1) for (const a of [-1.5, 1.5]) B.rod([X0 + a, y, z - 2.9], [X0 + a, y + h, z + 2.9], 0.1, STEEL, 0.1, 4).rod([X0 + a, y, z + 2.9], [X0 + a, y + h, z - 2.9], 0.1, STEEL, 0.1, 4).box(0.24, 0.24, 6, STEEL, X0 + a, y + h - 0.2, z); }
      B.box(4.6, 0.5, 7.4, dark(STEEL, 0.85), X0, TOP + T, z); for (const q of [-2, 2]) { B.at(new THREE.CylinderGeometry(1.5, 1.5, 0.5, LITE ? 12 : 18), '#4a5a54', X0, TOP + T + 1.8, z + q, { rx: Math.PI / 2 }).box(0.5, 1.8, 0.9, STEEL, X0, TOP + T + 0.2, z + q); } B.box(2, 4.4, 4.6, '#a8a49a', X0 + side * 0.6, 5, z); for (const q of [-2, 2]) B.rod([X0 + side * 1.4, 9.4, z + q], [X0 + side * 1.4, TOP + T + 1.8, z + q], 0.07, '#3a4044', 0.07, 3);
      B.box(56, 0.5, 6, '#5f6368', m + side * (W + 4.6 + 28), TOP - 0.35, z).box(56, 0.06, 0.16, '#e8d070', m + side * (W + 4.6 + 28), TOP + 0.15, z); for (const q of [-3.1, 3.1]) B.box(56, 0.12, 0.12, '#c8ccc8', m + side * (W + 32.6), TOP + 0.85, z + q); for (let k = 0; k < 20; k++) for (const q of [-3.1, 3.1]) B.box(0.12, 0.8, 0.12, '#c8ccc8', m + side * (W + 6 + k * 2.8), TOP + 0.1, z + q);
      const gx = m + side * (W + 6.2); B.box(0.3, 1.3, 0.3, '#3a4044', gx, TOP + 0.1, z + 3); for (let k = 0; k < 6; k++) B.box(0.14, 0.2, 0.95, k % 2 ? '#f4f2ea' : '#d6322c', gx, TOP + 1.2, z + 2.5 - k * 0.95); G.ball(0.2, '#ff5a40', gx, TOP + 1.75, z + 3); }
    [[1, 9, car('box', '#4a6a8a')], [1, 15.4, lorry('#e8e4d8', '#b8403a')], [1, 23, car('new', '#c9c4b4')], [1, 28.6, car('pickup', '#7a3f38')], [1, 34.6, car('new', '#5a6a5f')], [-1, 9, car('new', '#a83c34')], [-1, 14.6, car('van', '#6a7f8a')], [-1, 21.6, lorry('#5f86a4', '#e8e4d8')], [-1, 29, car('box', '#d8b04a')]].forEach(([side, o, v]) => { v.position.set(m + side * (W + o), TOP + 0.16, z + side * -1.5); v.rotation.y = side * Math.PI / 2; scene.add(v); }); }

  /* the lock the ship came out of: two chambers side by side, one with its gates shut */
  { const z = -218, m = r.c(218), con = '#b4b0a6'; for (const [q, w] of [[-17.8, 5], [0, 7.4], [17.8, 5]]) B.box(w, 8.4, 34, con, m + q, -0.6, z - 17).box(w + 0.3, 0.4, 34.3, '#ccc8bc', m + q, 7.8, z - 17); B.box(17, 8.2, 0.9, '#5a6660', m + 9.4, -0.6, z - 3); for (let k = 0; k < 5; k++) B.box(11.4, 0.3, 1.2, '#74827a', m + 9.4, 0.4 + k * 1.6, z - 3); B.box(0.2, 8.2, 1.2, '#39423e', m + 9.4, -0.6, z - 3); for (const q of [-14.9, -4]) B.box(0.8, 7.8, 5.4, '#5a6660', m + q, -0.6, z - 4); B.box(11.6, 8, 0.8, '#5a6660', m - 9.4, -0.6, z - 32); B.box(5, 3.4, 5, '#d8d4c8', m, 8, z - 6).box(5.1, 1, 5.1, '#33485c', m, 9.6, z - 6).box(5.8, 0.3, 5.8, '#7a5a4a', m, 11.4, z - 6); }

  /* a high road on many piers, further on */
  { const z = -258, y = 17, m = r.c(218); B.box(280, 1.4, 6, '#c4c0b4', m, y, z).box(280, 0.8, 0.3, '#d4d0c4', m, y + 1.4, z + 2.9); for (let k = -11; k <= 11; k++) { const X0 = m + k * 12 + 6; for (const q of [-1.8, 1.8]) B.box(1.1, y + 1, 1.1, '#b8b4a8', X0, -1, z + q); B.box(1.6, 1, 6, '#b8b4a8', X0, y - 1, z); } for (let k = 0; k < 9; k++) B.box(3.6 + (k % 3) * 1.6, 1.2 + (k % 3 === 1 ? 1 : 0), 1.8, ['#e8e4da', '#8a4a40', '#5f7a94', '#d8b04a'][k % 4], m - 84 + k * 19 + hash(k, 3) * 8, y + 1.4, z + 1); }

  /* plain works on both sides: long sheds, saw-toothed roofs, chimneys with white steam */
  [[-1, 26, 142, 16, 30, 6.4, '#a8b0b0', 1], [-1, 30, 112, 14, 20, 5, '#b89a84', 0], [-1, 28, 204, 18, 26, 7, '#98a49c', 1], [1, 32, 150, 16, 28, 6, '#b0a494', 0], [1, 28, 206, 16, 26, 7, '#a4acb0', 1], [1, 34, 118, 14, 20, 5, '#a8685a', 1]].forEach(([side, o, s, d, l, h, k, saw], i) => { const X0 = r.c(s) + side * (W + o + d / 2), z = -s; B.box(d, h, l, k, X0, 0.8, z).box(d + 0.3, 0.4, l + 0.3, dark(k, 0.8), X0, h + 0.7, z); const n = Math.floor(l / 4); for (let j = 0; j < n; j++) { const q = z - l / 2 + (j + 0.5) * (l / n); if (saw) B.quad([X0 - d / 2, h + 1.1, q + l / n / 2], [X0 + d / 2, h + 1.1, q + l / n / 2], [X0 + d / 2, h + 3, q - l / n / 2 + 0.2], [X0 - d / 2, h + 3, q - l / n / 2 + 0.2], dark(k, 1.1)).box(d, 1.9, 0.12, '#7f949c', X0, h + 1.1, q - l / n / 2 + 0.2); B.box(0.12, 1.3, l / n - 1.2, '#6a7f8a', X0 - side * (d / 2 + 0.02), h - 1.4, q); } if (!saw) B.at(gable(d + 0.6, 2.4, l + 0.5), dark(k, 0.74), X0, h + 1, z); B.box(0.16, 3.2, 3.6, dark(k, 0.55), X0 - side * (d / 2 + 0.03), 0.8, z + l * 0.2);
    if (i !== 1 && i !== 5) { const cx = X0 + side * 3, cz = z - l * 0.2; B.rod([cx, 0, cz], [cx, 19 + i, cz], 1.1, '#a87a64', 0.75, 9).rod([cx, 17 + i, cz], [cx, 18 + i, cz], 0.86, '#e8e4da', 0.84, 9); smoke(cx, 19.6 + i, cz, LITE ? 4 : 6, '#ffffff', 1.7); } });

  /* bare trees along the grass on both sides */
  { const list = []; for (let i = 0; i < few(90, 0.62); i++) { const side = i % 2 ? 1 : -1, s = -6 + rand() * 224, o = 10 + rand() * 13; if (Math.abs(s - BRIDGE.s) < 8) continue; const X0 = x(s, o, side); list.push([X0, p.Y(X0, s), -s, 5.2 + rand() * 3.2]); } bareTrees(p, list, { colour: '#7a6a5e' }); }

  /* workers with ropes on the wall, and a family that watches the ship */
  const sk = ['#e0ac84', '#c89468', '#6b4430', '#e6b894'], work = (i) => ({ skin: sk[i % 4], hair: '#2a1e1a', top: ['#d8783a', '#35506a', '#5f6a4a', '#8a3f34'][i % 4], low: '#33384a', helmet: ['#f0c23a', '#f4f2ea', '#f0c23a', '#e8743a'][i % 4], coat: true }), put = (s, o, look, size = 1.85, side = 1) => standAt(p, x(s, o, side), TOP, -s, look, size);
  put(121, 1.4, work(0), 1.85, -1); put(122.4, 1.9, work(2), 1.85, -1); put(112, 1.6, work(1), 1.85, -1); put(131, 1.5, work(3)); put(132.2, 2, work(0)); put(141, 1.6, work(1)); put(158, 1.8, work(2));
  const fam = [[{ skin: '#c89468', hair: '#1f1820', top: '#4f7a94', low: '#33405c', coat: true }], [{ skin: '#c89468', hair: '#241a1a', top: '#a8506a', low: '#4a4a5a', coat: true, style: 'long' }], [{ skin: '#c89468', hair: '#1f1820', top: '#e0a83a', low: '#35558a', toque: '#c0392c' }, 1.2], [{ skin: '#d0a078', hair: '#1f1820', top: '#5f9a6a', low: '#33405c', toque: '#f4f2ea' }, 1.05]];
  fam.forEach(([look, size], i) => put(123.4 + i * 0.95, 1.2 + (i % 2) * 0.35, look, size)); [[116.4, 1.5], [117.5, 1.8]].forEach(([s, o], i) => put(s, o, { skin: sk[(i + 1) % 4], hair: ['#8f8a86', '#d9d2c8'][i], top: ['#6a5a4a', '#7f6a8a'][i], low: '#4a4a52', coat: true, ...(i ? { style: 'bun' } : { hat: '#4a4238' }) }, 1.82, -1));
}

export default {
  len: 206, stop: 106, side: 1, view: { from: [6.4, 7.4, 13], look: [-5, 8.2, -19] }, tall: { from: [4.4, 7.8, 13], look: [-5.6, 8.6, -21] }, open: true, hills: 0.3,
  c, w: () => W, hill: 2, rocks: 0, seed: 188, trees: 34, ever: 0.8, lamp: 0,
  clear: () => 1, raise: (dx, s, d) => smooth(1, 4, d) * 0.7,
  leaf: ['#8a7664', '#9a8268', '#a87a4c'], spruce: '#3a5a4e',
  ground: ['#98948a', '#a8945c', '#b8a468', '#84785e'], grass: ['#b89454', '#a07c48', '#c8ac70', '#94824e'],
  water: ['#1f3f44', '#56787a', '#f0f4f2', '#8a8e86'], sky: ['#8a9eac', '#c0ccd2', '#eef0ec'], sun: [0.2, 0.42, '#fffaf0'], disc: 0.02,
  cloud: ['#fbfbf8', '#a4b0ba'], cover: 0.34, range: '#9aa8ac', shafts: 0.05, lift: '#5a6a74', light: ['#fff8ea', 2.3, [7, 13, 9]], fill: ['#dce6ea', '#8c8674', 1.75], fog: '#dfe4e4',
  build,
};
