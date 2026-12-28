/**
 * 1847, Grosse Île in the St. Lawrence, a hot hazy day in July. A hard stop. What the picture rests on:
 * - rows of white tents at the far end, a chapel, a small village with a wharf and sailboats, rough rock with fir trees by the water, a large fleet at anchor, hot weather: "The Ocean Plague" (Boston, 1848), by a cabin passenger who was there in July 1847;
 * - very long sheds with windows: Legion Magazine, "The dead of Grosse Île"; a line of about 40 ships in late May: "Grosse Isle" (Wikipedia). Six ships stand for them; the picture is not a count;
 * - several ships waiting at anchor for inspectors, about six days on average: Parks Canada, "1847: A tragic year at Grosse Île" (used as a record of numbers, not for its view of them).
 * The colour and exact size of the sheds are not in any source read: they are plain pale boards here.
 * No sick or dead people, burials or boats carrying them. A few people stand on the wharf. No flags, though the ships flew them.
 */
import { MAT, THREE, LITE } from '../../journey/view.js';
import { Bag, bend, few, gable, smooth } from '../../journey/kit.js';
import { cone, front, longShed, sailingShip, side, smallBoat, stand, tentShape } from './parts.js';

const W = 20, c = bend(-3, 2, 2.4), isle = (s) => smooth(92, 74, Math.abs(s - 132));
export default {
  len: 230, stop: 104, side: 1, view: { from: [-4.5, 7.2, 13], look: [9, 5, -16] }, tall: { from: [-4, 7.4, 13], look: [6.8, 5.6, -15] },
  c, w: () => W, hill: 8, hills: 0.75, seed: 47, trees: 520, ever: 0.94, woods: 1.2, lamp: 0, rocks: 420,
  clear: (x, s, sd) => (sd > 0 ? isle(s) * smooth(33, 27, x - c(s) - W) : 0),
  raise: (dx, s, d) => (dx > 0 ? isle(s) * smooth(4, 24, d) * 2.6 : 0),
  leaf: ['#7f8a4a', '#93984f', '#6f7f48'], spruce: '#3f6450',
  ground: ['#a79f92', '#a5a068', '#b8a874', '#8f8c86'], grass: ['#b5ab6c', '#a0a062', '#c8bc7c', '#8a9058'],
  water: ['#2a5458', '#5c8a88', '#efe2bc', '#8c9484'], sky: ['#6f9ab4', '#adc4c4', '#f2e4ba'], sun: [-0.3, 0.42, '#fff4cc'], disc: 0.034,
  cloud: ['#f6eed8', '#bcc4c0'], cover: 0.7, range: '#7f9a9c', shafts: 0.12, lift: '#5c6460', light: ['#fff0c8', 2.7, [-7, 14, 7]], fill: ['#dfe6dc', '#9a9068', 1.6], fog: '#e2dcc0',
  build,
};

function build(p) {
  const { r, scene, B, X, Y, folk, drift, rand, inst } = p, at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };
  longShed(p, 118, 11, { len: 27 }); longShed(p, 148, 12, { len: 27, wall: '#d3cbb9' }); longShed(p, 133, 21.5, { len: 30, wall: '#e2dbcb' }); longShed(p, 88, 12, { len: 20, wall: '#d8d0c0' });

  /* the chapel */
  { const b = new Bag(), D = 11, w = 5.6, H = 3.8, f = -D / 2, wall = '#ece6da'; b.box(D, H, w, wall, 0, 0, 0).at(gable(w + 0.8, 3, D + 0.6), '#7d766c', 0, H, 0, { ry: Math.PI / 2 }).at(gable(w - 0.2, 2.7, D + 0.66), wall, 0, H, 0, { ry: Math.PI / 2 }); for (const q of [-1, 1]) for (const x of [-3.4, 0, 3.4]) side(b, x, 1.1, q * w / 2, q, 0.9, 1.8, '#f6f2ea', '#4a5a66'); b.box(0.16, 2.3, 1.3, '#5f5044', f - 0.03, 0, 0); front(b, f - 0.3, 3.6, 0, 0.7, 1, '#f6f2ea', '#4a5a66'); b.box(1.7, 2.4, 1.7, wall, f + 1.2, H + 1.7, 0).at(cone(1.35, 3.2, 4), '#7d766c', f + 1.2, H + 5.7, 0, { ry: Math.PI / 4 }).rod([f + 1.2, H + 7.2, 0], [f + 1.2, H + 8.3, 0], 0.05, '#4a4e56').rod([f + 1.2, H + 7.9, -0.3], [f + 1.2, H + 7.9, 0.3], 0.05, '#4a4e56'); stand(p, b, 168, 13); }

  /* rows of white tents towards the far end */
  const tents = []; for (let j = 0; j < 4; j++) for (let i = 0; i < (LITE ? 7 : 9); i++) tents.push([154 + i * 5, 24 + j * 5 - (i > 3 ? 4 : 0), rand()]); for (let i = 0; i < 6; i++) tents.push([179 + i * 4.6, 9 + (i % 2) * 5, rand()]);
  inst(tentShape(3.2, 2.5, 4), MAT.crop, tents, (o, [s, off, q], k) => { const [x, y, z] = at(s, off); o.position.set(x, y - 0.05, z); o.rotation.y = Math.PI / 2 + (q - 0.5) * 0.12; k.set(q < 0.5 ? '#fbf6ea' : '#f0e9d8'); }, { reach: 165 });
  inst(tentShape(0.9, 1.7, 0.1), MAT.crop, tents, (o, [s, off, q], k) => { const [x, y, z] = at(s, off); o.position.set(x - 2.02, y - 0.02, z); o.rotation.y = Math.PI / 2 + (q - 0.5) * 0.12; k.set('#7d7466'); }, { shadow: false, reach: 165 });

  /* the wharf, with two small boats tied to it */
  { const [x, , z] = at(134, 0.01); for (let i = 0; i < 17; i++) B.box(0.64, 0.14, 4, i % 2 ? '#a89474' : '#978466', x + 5 - i * 0.68, 1.02, z); for (let i = 0; i < 5; i++) for (const q of [-1.8, 1.8]) B.rod([x + 4 - i * 2.4, -2, z + q], [x + 4 - i * 2.4, i % 2 ? 1.2 : 1.9, z + q], 0.15, '#6f5f4c', 0.14, 6); }
  const boats = [[130.9, -3.6, '#5f7a70', true, 1.5], [137.3, -4.2, '#8a4f42', false, 1.65]].map(([s, lat, colour, mast, a]) => { const m = smallBoat({ colour, mast }); m.position.set(X(s, 0.01) + lat, 0, -s); m.rotation.y = a; scene.add(m); return m; });

  /* ships at anchor, one behind another. They only rock on the water. */
  const ships = [[126, -14.5, 24, 0.14, '#2c2a30'], [160, -9, 26, -0.04, '#3a2f2c'], [153, 3.5, 23, 0.16, '#26323a'], [182, -14, 26, 0.1, '#2c2a30'], [196, 1, 27, 0, '#3a2f2c'], [212, -9, 26, 0.06, '#26323a']].slice(0, LITE ? 5 : 6).map(([s, lat, len, a, hullC], i) => { const m = sailingShip({ len, hullC, band: i % 2 ? '#d8cfb8' : '#b8a888' }); m.position.set(c(s) + lat, -0.7, -s); m.rotation.y = a; scene.add(m); return { m, i, a }; });
  r.updates.push((t) => { ships.forEach(({ m, i, a }) => { m.position.y = -0.7 + Math.sin(t * 0.7 + i * 2) * 0.06; m.rotation.z = Math.sin(t * 0.5 + i) * 0.012; m.rotation.y = a + Math.sin(t * 0.12 + i) * 0.02; }); boats.forEach((m, i) => { m.position.y = 0.02 + Math.sin(t * 1.3 + i * 2) * 0.05; m.rotation.z = Math.sin(t * 1.1 + i) * 0.03; }); });

  /* people in ordinary clothes at the land end of the wharf */
  const plain = (top, low, more) => ({ skin: '#e6b894', hair: '#7a4a30', top, low, trim: '#d8cfbc', ...more });
  [[132.6, 3.4, plain('#4a4f5c', '#3f3a3c', { hat: '#3a3438' })], [135.4, 3.8, plain('#7a5a4c', '#7a5a4c', { long: true, hair: '#8c5a3a' })], [136.2, 4.2, plain('#5f7364', '#4a4644', { hair: '#3a2a24' })], [129.6, 4.6, plain('#8a8494', '#8a8494', { long: true, hair: '#d8d2c8' })]].forEach(([s, off, o]) => folk(s, off, o, 1.85));
  drift(few(50), { colours: ['#fff8dc', '#ffffff'], size: 0.08, vel: [0.25, 0.03, 0.1], box: [48, 13, 46], sway: 1.4 });
}
