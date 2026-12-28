/**
 * Toronto's lakefront on a summer evening. What the picture rests on:
 * - a wooden boardwalk with waves built into it, and a small beach with pink umbrellas on the central waterfront (Waterfront Toronto, "Canada's Sugar Beach" and the WaveDecks);
 * - the CN Tower, a concrete shaft with a round main pod, a smaller pod above and a mast (The Canadian Encyclopedia, "CN Tower"; Wikipedia);
 * - the domed stadium beside it, and apartment towers along the shore (City of Toronto protected views; Destination Toronto);
 * - double-ended ferries with two decks to the Toronto Islands (Wikipedia, "Toronto Island ferries"). The paint of the ferry here is not copied from one.
 * The buildings are not placed as on a map. No writing, no signs, no flags.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, few, smooth } from '../../journey/kit.js';
import { birds, people, tower } from './parts.js';

const FLAT = 1.16;
export default {
  len: 210, stop: 108, side: 1, view: { from: [-6, 7.2, 13], look: [13.5, 7.6, -15] }, tall: { from: [-4.5, 7.6, 13], look: [13.5, 7.4, -15] },
  c: bend(3, 1.5, 1.1), w: () => 15, hill: 4, hills: 0.35, seed: 81, trees: 340, ever: 0.15, lamp: 0, open: true,
  clear: (x, s, side) => (side > 0 ? smooth(100, 84, Math.abs(s - 135)) : 0),
  leaf: ['#3f8f46', '#5aa04a', '#2f7a46', '#7aae4c'], spruce: '#25604c',
  ground: ['#d8bc8c', '#8a9a62', '#a89a82', '#5f7048'], grass: ['#8fb456', '#a9bd58', '#6fa04a'],
  water: ['#153a66', '#3a6f9c', '#ffd2a0', '#8d8468'], sky: ['#3c5cae', '#d58aa0', '#ffc88a'], sun: [-0.34, 0.11, '#ffb060'], disc: 0.045,
  cloud: ['#ffc9a0', '#7a5c96'], cover: 0.6, range: '#80609a', shafts: 0.18, lift: '#5c3c74', light: ['#ffbe80', 2.9, [-12, 6, 7]], fill: ['#d0b4dc', '#8a7466', 1.7], fog: '#e8aa98',
  build,
};

function build(p) {
  const { r, scene, rand, B, G, X, Y, folk, inst, drift } = p;
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };
  const strip = (off, wide, y, colour, s0, s1, step = 2) => { for (let s = s0; s < s1; s += step) { const a = X(s, off), b = X(s + step, off); B.quad([a, y, -s], [a + wide, y, -s], [b + wide, y, -s - step], [b, y, -s - step], colour); } };
  /* the boardwalk: planks that rise and fall like small waves where the canoe stops */
  for (let s = 66; s < 200; s += 0.55) { const wave = s > 92 && s < 128 ? Math.max(0, Math.sin(s * 0.5)) * 0.35 : 0, x = X(s, 1.6); B.box(5.2, 0.14, 0.5, Math.floor(s / 0.55) % 2 ? '#b5835a' : '#a5744e', x + 1.6, FLAT - 0.1 + wave, -s); }
  for (let s = 68; s < 200; s += 4.4) { const x = X(s, 0.6); B.rod([x, -1.5, -s], [x, FLAT + 0.1, -s], 0.14, '#5a4030'); B.box(0.3, 0.4, 0.3, '#3a4150', x, FLAT, -s); }
  strip(8.5, 3.4, FLAT + 0.06, '#c9bfb4', 62, 204); strip(1.0, 0.25, FLAT + 0.45, '#3a4150', 130, 200);
  strip(12, 6, FLAT + 0.09, '#e8cf9c', 96, 124);

  /* pink umbrellas and low chairs on the sand */
  for (const [s, off] of [[99, 13.6], [103.5, 16], [108.5, 13.4], [113, 16.4], [118, 13.8], [121.5, 16.6]]) { const [x, , z] = at(s, off); B.rod([x, FLAT, z], [x, FLAT + 2.7, z], 0.07, '#f4efe2').at(new THREE.ConeGeometry(1.55, 0.7, 10), '#f27aa6', x, FLAT + 2.95, z).ball(0.13, '#ffffff', x, FLAT + 3.35, z); for (const q of [-0.9, 0.9]) B.box(0.8, 0.12, 0.7, '#f4efe2', x, FLAT + 0.35, z + q).box(0.14, 0.8, 0.7, '#f4efe2', x + 0.45, FLAT + 0.4, z + q, { rz: -0.35 }); }
  /* benches and lamps */
  for (const s of [88, 95, 130, 140, 150]) { const [x, , z] = at(s, 6.6); B.box(0.5, 0.09, 1.9, '#a4774a', x, FLAT + 0.48, z).box(0.09, 0.5, 1.9, '#a4774a', x + 0.28, FLAT + 0.6, z).box(0.4, 0.5, 0.1, '#3a4150', x, FLAT, z - 0.75).box(0.4, 0.5, 0.1, '#3a4150', x, FLAT, z + 0.75); }
  for (let s = 78; s < 196; s += 12) { const [x, , z] = at(s, 7.8); B.rod([x, FLAT, z], [x, FLAT + 3.8, z], 0.07, '#3a4150', 0.05).box(0.5, 0.08, 0.5, '#3a4150', x, FLAT + 4.05, z); G.box(0.34, 0.32, 0.34, '#ffdf9a', x, FLAT + 3.72, z, { boost: 1.7 }); }
  const crowns = []; for (const s of [84, 92, 100.5, 111, 125, 135, 146, 158, 170]) { const [x, , z] = at(s, 20); B.rod([x, FLAT, z], [x, FLAT + 2, z], 0.13, '#6a4a34'); for (let i = 0; i < 7; i++) crowns.push([x + Math.cos(i * 2.4) * 0.8, FLAT + 2.4 + (i % 3) * 0.55, z + Math.sin(i * 2.4) * 0.8, 0.8 + rand() * 0.3]); }
  inst(new THREE.IcosahedronGeometry(1, 1), MAT.leaf, crowns, (o, [x, y, z, q], c, i) => { o.position.set(x, y, z); o.scale.setScalar(q); c.set(['#4f9a48', '#6fae4a', '#3f8a4a'][i % 3]); });

  /* apartment and office towers, glass that takes the colour of the evening */
  const glass = ['#6f86b0', '#5f9a9c', '#8a7fa8', '#7794bc', '#a08478'];
  const row = [[80, 27, 6, 11], [91, 33, 5, 17], [101, 29, 6, 10], [112, 37, 5.5, 14], [124, 28, 5, 12], [135, 36, 6, 18], [146, 28, 5.5, 13], [157, 33, 6, 16], [168, 27, 5, 10], [180, 34, 6, 13], [106, 48, 7, 17], [128, 50, 6, 20], [92, 50, 6, 13], [180, 48, 7, 18], [200, 30, 7, 14]];
  row.forEach(([s, off, w, h], i) => { const [x] = at(s, off); tower(p, x, FLAT - 0.4, -s, w, h, 5, { glass: glass[i % 5], band: i % 3 ? '#d9cfd0' : '#5a5a72', share: 0.16 }); });

  /* the CN Tower: a ribbed concrete shaft, the round pod, the small one above, and the mast */
  { const s = 178, [x] = at(s, 9.5), z = -s, y = FLAT, c = '#d9cdc4', tall = new Bag(), cyl = (r0, r1, h, y0, colour, n = 18) => tall.at(new THREE.CylinderGeometry(r1, r0, h, n), colour, 0, y0 + h / 2, 0);
    for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5; tall.rod([Math.cos(a) * 2.6, 0, Math.sin(a) * 2.6], [Math.cos(a) * 0.55, 17, Math.sin(a) * 0.55], 0.55, '#c2b4ae', 0.22); }
    cyl(1.55, 0.85, 19, 0, c, 6); cyl(1.1, 2.6, 0.9, 18.4, '#e8ded6'); cyl(2.7, 2.7, 0.55, 19.3, '#4a5a7a'); cyl(2.6, 1.5, 0.8, 19.85, '#e8ded6'); cyl(0.75, 0.6, 6, 20.6, c, 6); cyl(1, 1, 0.7, 25.6, '#8f8a9a'); cyl(0.28, 0.1, 6.5, 26.3, '#d9d2d0', 6); tall.ball(0.16, '#c92a24', 0, 32.8, 0);
    const m = tall.mesh(); m.position.set(x, y, z); m.scale.set(1, 0.82, 1); scene.add(m);
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; G.box(0.18, 0.22, 0.18, '#ffd58a', x + Math.cos(a) * 2.72, y + 19.4 * 0.82, z + Math.sin(a) * 2.72, { boost: 1.8 }); } }
  /* the domed stadium */
  { const s = 140, [x] = at(s, 19), z = -s; B.at(new THREE.CylinderGeometry(6.4, 6.6, 4.4, 24), '#b9aeb4', x, FLAT + 2.2, z); const d = new THREE.SphereGeometry(6.4, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2); d.userData.soft = true; B.at(d, '#f4efe8', x, FLAT + 4.3, z, { s: [1, 0.62, 1] }); for (let i = 0; i < 6; i++) B.at(new THREE.TorusGeometry(6.43, 0.07, 4, 28, Math.PI), '#b9aeb4', x, FLAT + 4.3, z, { ry: (i / 6) * Math.PI, s: [1, 0.62, 1] }); }

  /* the ferry, coming and going off the shore */
  { const b = new Bag(), hullC = '#8a2f2a', white = '#f4efe2';
    b.box(3.4, 0.9, 7.4, hullC, 0, 0, 0).at(new THREE.CylinderGeometry(1.7, 1.7, 0.9, 14), hullC, 0, 0.45, 3.7).at(new THREE.CylinderGeometry(1.7, 1.7, 0.9, 14), hullC, 0, 0.45, -3.7).box(3.5, 0.14, 9.6, white, 0, 0.9, 0);
    b.box(2.7, 1.1, 6.4, white, 0, 1.04, 0).box(3.2, 0.14, 8.2, white, 0, 2.14, 0).box(2.2, 0.95, 4.6, white, 0, 2.28, 0).box(2.6, 0.12, 6, white, 0, 3.23, 0).box(1.2, 0.8, 1.2, '#24466e', 0, 3.35, 0).box(0.5, 1.1, 0.5, hullC, 0, 3.35, 1.5);
    for (let i = -5; i <= 5; i++) for (const q of [-1.36, 1.36]) b.box(0.05, 0.5, 0.36, '#35506a', q, 1.4, i * 0.55);
    for (let i = -3; i <= 3; i++) for (const q of [-1.11, 1.11]) b.box(0.05, 0.45, 0.36, '#35506a', q, 2.55, i * 0.62);
    const m = b.mesh(MAT.moving); scene.add(m); r.updates.push((t) => { const s = 136 + Math.sin(t * 0.05) * 9, x = r.c(s) + 3; m.position.set(x, 0.05 + Math.sin(t * 1.2) * 0.05, -s); m.rotation.y = 0.12; }); }

  people(p, [[93, 3.4], [94.2, 4], [99, 5.8, { legs: 'shorts' }], [103, 3, { legs: 'skirt' }], [104.2, 3.4], [104.8, 3, {}, 1.25], [109, 9.2], [110.4, 9.8, { legs: 'shorts' }], [114, 3.2], [116.5, 5.4, { pack: '#35558a' }], [117.6, 5.6], [122, 3.6, { legs: 'skirt' }], [126, 9.4], [129, 2.8, { legs: 'shorts' }], [132, 5], [133.2, 5.4, {}, 1.3], [101, 14.6], [111, 14.8, { legs: 'shorts' }], [119.5, 15], [138, 8.8], [142, 3.4], [148, 9.2], [88, 9], [86, 3.2]].slice(0, LITE ? 20 : 24));
  birds(r, scene, [r.c(120) + 8, 11, -130], [[0, 0, 0], [3, 1.2, -4], [-4, 2, -8], [6, -0.5, 3], [-2, 3, 5]], { size: 0.8, path: (t) => [Math.sin(t * 0.22) * 8, Math.sin(t * 0.4), Math.cos(t * 0.22) * 12, t * 0.22 + Math.PI / 2], flap: 6 });
  drift(few(60), { colours: ['#ffd9a0', '#ffc0c8'], size: 0.09, vel: [0.3, 0.05, 0.1], box: [46, 14, 46], sway: 1.6 });
}
