/**
 * The North Saskatchewan River at Edmonton, a clear October morning. The end of the trip. What the picture rests on:
 * - the High Level Bridge: steel trusses on concrete piers, two decks, far above the water, painted black since it was built (City of Edmonton; Canadian Register of Historic Places; City Museum of Edmonton);
 * - a wide, deep river valley with paths, where aspens and other trees turn gold in autumn (University of Alberta, "Where to catch peak fall colours"); a few spruce among them;
 * - city towers on top of the bank. They are plain shapes, not portraits of real buildings, and they are not placed as on a map.
 * No legislature, sign, poster or flag: the cards are about votes and a court, and the picture takes no side.
 */
import { MAT } from '../../journey/view.js';
import { Bag, bend, few, makeCanoe, smooth } from '../../journey/kit.js';
import { birds, people, tower } from './parts.js';

const AT = 172, DECK = 11, BLACK = '#23252c';
export default {
  len: 230, stop: 108, side: 1, view: { from: [-6.5, 7.2, 13.5], look: [8.5, 5.8, -18] }, tall: { from: [-3.5, 7.8, 13], look: [7, 6.8, -16] },
  c: bend(3, 1.5, 1.9), w: () => 13, hill: 8, hills: 0.6, seed: 27, trees: 240, ever: 0.14, woods: 1.7, lamp: 0, open: true, rocks: 110,
  clear: (x, s, side) => (side > 0 ? smooth(34, 24, Math.abs(s - 116)) * 0.8 : 0.12),
  raise: (dx, s, d) => smooth(9, 36, d) * (dx > 0 ? 7 : 7.5) * smooth(0, 60, s),
  leaf: ['#f0b92e', '#ffcf48', '#d99a26', '#e8d058', '#c8782c', '#a8a83c'], spruce: '#2f5c46',
  ground: ['#cdb892', '#b0a050', '#c8a848', '#8a7a48'], grass: ['#d8b850', '#c4a444', '#a8a854', '#e0cc70'],
  water: ['#14466a', '#3f86a8', '#f4ecd0', '#8c9470'], sky: ['#3478c8', '#8cc4ec', '#f8ecd4'], sun: [-0.3, 0.2, '#ffecb8'], disc: 0.035,
  cloud: ['#fff8ec', '#b8c4dc'], cover: 0.66, range: '#8aa0b8', shafts: 0.16, lift: '#54608a', light: ['#ffe8b4', 3, [-11, 8, 8]], fill: ['#d4e4f8', '#a89050', 1.55], fog: '#e4e4d4',
  build,
};

function build(p) {
  const { r, scene, rand, B, X, Y, drift } = p;
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };
  /* the path by the water */
  for (let s = 72; s < 168; s += 2) { const a = X(s, 3.4), b = X(s + 2, 3.4), y = Y(a + 0.8, s) + 0.14, y2 = Y(b + 0.8, s + 2) + 0.14; B.quad([a, y, -s], [a + 1.7, y, -s], [b + 1.7, y2, -s - 2], [b, y2, -s - 2], '#d8c8a8'); }
  for (const s of [96, 124]) { const [x, y, z] = at(s, 5.8); B.box(0.5, 0.09, 1.9, '#a4774a', x, y + 0.48, z).box(0.09, 0.5, 1.9, '#a4774a', x + 0.28, y + 0.6, z).box(0.45, 0.48, 0.1, BLACK, x, y, z - 0.75).box(0.45, 0.48, 0.1, BLACK, x, y, z + 0.75); }

  /* the bridge: two decks on a long truss, carried high on thin steel legs */
  { const z = -AT, c = r.c(AT), x0 = c - 58, x1 = c + 58;
    for (const q of [-1.8, 1.8]) { for (const h of [DECK, DECK + 2.6]) B.box(x1 - x0, 0.3, 0.3, BLACK, c, h, z + q); for (let x = x0, i = 0; x < x1; x += 2.6, i++) { B.rod([x, DECK, z + q], [x, DECK + 2.7, z + q], 0.11, BLACK, 0.11, 4).rod([x, DECK + (i % 2 ? 2.7 : 0), z + q], [x + 2.6, DECK + (i % 2 ? 0 : 2.7), z + q], 0.09, BLACK, 0.09, 4); } B.box(x1 - x0, 0.09, 0.09, BLACK, c, DECK + 3.5, z + q); for (let x = x0; x < x1; x += 1.3) B.box(0.08, 0.6, 0.08, BLACK, x, DECK + 2.9, z + q); }
    B.box(x1 - x0, 0.2, 4, '#44464e', c, DECK + 0.1, z).box(x1 - x0, 0.2, 4, '#44464e', c, DECK + 2.7, z);
    for (let x = x0 + 8; x < x1 - 4; x += 12.6) { const inWater = Math.abs(x - c) < r.w(AT), foot = inWater ? 1.6 : Math.max(0, Y(x, AT)) + 0.4; if (foot > DECK - 1) continue; if (inWater) B.box(2.2, 2.8, 5.4, '#c2bcb0', x, -1.2, z); else B.box(1.4, 1, 4.6, '#c2bcb0', x, foot - 0.9, z);
      for (const q of [-1.6, 1.6]) { B.rod([x - 1.3, foot, z + q], [x - 0.5, DECK, z + q], 0.14, BLACK, 0.12, 5).rod([x + 1.3, foot, z + q], [x + 0.5, DECK, z + q], 0.14, BLACK, 0.12, 5).rod([x - 1.3, foot, z + q], [x + 0.6, DECK - 0.4, z + q], 0.06, BLACK, 0.06, 4).rod([x + 1.3, foot, z + q], [x - 0.6, DECK - 0.4, z + q], 0.06, BLACK, 0.06, 4); } } }

  /* the city on top of the right bank */
  const glass = ['#8aa4c4', '#b4a8a0', '#7a98a8', '#c8b898', '#98909c'];
  [[134, 36, 5, 12], [146, 42, 6, 19], [157, 35, 5, 10], [186, 38, 6, 16], [198, 45, 6, 21], [212, 36, 5, 13], [168, 48, 6, 15], [226, 44, 6, 17], [118, 46, 6, 9]].forEach(([s, off, w, h], i) => { const [x, y] = at(s, off); tower(p, x, y - 1, -s, w, h, 5, { glass: glass[i % 5], band: '#ece4d4', share: 0.08, lit: '#ffe8b0', floor: 1.4 }); });

  /* people out for the morning, a dog, and two canoes going on ahead */
  people(p, [[93, 4], [94.4, 4.6], [101, 3.9, { legs: 'shorts' }], [110, 4.2], [111.2, 4.6, {}, 1.3], [120, 3.8, { pack: '#5f8a5a' }], [131, 4.3], [132.2, 4.7], [86, 4.1]]);
  { const [x, y, z] = at(102.6, 3.9), b = new Bag(), c = '#8a5a34'; b.ball(0.24, c, 0, 0.5, 0, [0.8, 0.8, 1.7]).ball(0.17, c, 0, 0.74, -0.46).ball(0.08, '#3a2620', 0, 0.7, -0.62); for (const q of [-0.13, 0.13]) for (const f of [-0.25, 0.25]) b.rod([q, 0.45, f], [q, 0, f], 0.05, c, 0.04, 4); b.rod([0, 0.6, 0.35], [0, 0.9, 0.6], 0.04, c, 0.02, 4); const m = b.mesh(MAT.moving); m.position.set(x, y, z); m.rotation.y = 0.5; scene.add(m); }
  const boats = [[143, -2, '#2f7f5f', '#35558a'], [158, 3, '#c9a06c', '#7a4a63']].map(([s, lat, hull, coat], i) => { const m = makeCanoe(hull, true, coat); scene.add(m); return { m, s, lat, i }; });
  r.updates.push((t) => { for (const { m, s, lat, i } of boats) { const q = s + ((t * 0.7 + i * 9) % 46); m.position.set(r.c(q) + lat, 0.1 + Math.sin(t * 1.4 + i) * 0.05, -q); m.rotation.y = -(r.c(q + 2) - r.c(q - 2)) / 4; m.userData.arms.forEach((a, n) => { a.rotation.x = Math.sin(t * 2.6 + n * 0.4 + i) * 0.4; }); } });

  /* geese flying south in a line that opens like a V */
  birds(r, scene, [r.c(160), 17, -170], [0, 1, 2, 3, 4, 5, 6].map((i) => { const k = Math.ceil(i / 2), q = i % 2 ? 1 : -1; return [q * k * 1.6, -k * 0.15, k * 1.5]; }), { colour: '#4a4440', tip: '#1a1a20', size: 0.9, path: (t) => [26 - ((t * 1.3 + 20) % 56), Math.sin(t * 0.2), ((t * 1.3 + 20) % 56) * 0.4 - 10, Math.PI / 2 + 0.38], flap: 5 });
  drift(few(110), { colours: ['#f0b92e', '#ffd75e', '#d99a26'], size: 0.15, vel: [0.6, -0.7, 0.3], box: [46, 18, 46], sway: 2.2 });
}
