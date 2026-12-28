/**
 * Iqaluit on Frobisher Bay, an October night. What the picture rests on:
 * - rolling hills of rock with no trees, on a bay (The Canadian Encyclopedia, "Iqaluit"; Wikipedia, "Iqaluit");
 * - houses raised on posts or piles above the frozen ground, many of them brightly coloured (accounts of building on permafrost in Iqaluit);
 * - October is below freezing, with some snow (the climate table in Wikipedia), and the northern lights are seen there from autumn to spring (travel guides).
 * Which house stands where is invented. The thin new ice and the parked snow machine are ordinary for the season, not copied from a record.
 * People are townspeople in warm coats. No ceremony, no inuksuk, no igloo, no writing.
 */
import { THREE, MAT, LITE } from '../../journey/view.js';
import { Bag, bend, few, noise, smooth } from '../../journey/kit.js';
import { people } from './parts.js';

export default {
  len: 208, stop: 106, side: 1, view: { from: [-6.5, 7, 13], look: [13.5, 4.8, -15] }, tall: { from: [-4.5, 7.4, 13], look: [14.5, 5.8, -13] },
  c: bend(4, 2, 5.3), w: () => 14, hill: 7, hills: 0.55, seed: 99, trees: 0, ever: 0, lamp: 20, rocks: 420, snow: true,
  clear: () => 0,
  raise: (dx, s, d) => (dx > 0 ? smooth(7, 40, d) * 9 * (0.7 + noise(s * 0.045, 7) * 0.6) : smooth(10, 40, d) * 3),
  leaf: ['#8a7a5c'], spruce: '#40584a',
  ground: ['#5c5a66', '#6e6258', '#dce6f4', '#4c4a58'], grass: ['#9a7a50', '#8a6a48', '#a89a7c'],
  water: ['#04101e', '#0e2a44', '#4cc8a0', '#2a4050'], sky: ['#030818', '#0c1c3c', '#2a4866'], sun: [-0.34, 0.36, '#dce8ff'], disc: 0.022,
  cloud: ['#3a4c70', '#101c36'], cover: 0.82, range: '#182a44', shafts: 0, lift: '#1c3c58', light: ['#b4ccf4', 1.35, [-8, 13, 8]], fill: ['#6c90bc', '#3c3a4c', 1.55], fog: '#1e3450',
  build,
};

/** A curtain of light: bright at its lower edge, in folds that move. */
function aurora({ r, scene }, x, y, z, wide, high, colour, phase) {
  const g = new THREE.PlaneGeometry(wide, high, 90, 1), uni = { t: { value: 0 }, k: { value: new THREE.Color(colour) } };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: uni, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `varying vec2 u;uniform float t;void main(){u=uv;vec3 p=position;p.y+=sin(uv.x*9.+t*.12+${phase.toFixed(1)})*4.+sin(uv.x*23.-t*.2)*1.4;p.z+=sin(uv.x*14.+t*.15)*6.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader: 'varying vec2 u;uniform float t;uniform vec3 k;void main(){float ray=.55+.45*sin(u.x*160.+sin(u.x*31.+t*.4)*3.)*sin(u.x*67.-t*.3);float a=smoothstep(0.,.07,u.y)*pow(1.-u.y,1.8)*smoothstep(0.,.18,u.x)*smoothstep(1.,.82,u.x)*(.55+.45*sin(u.x*11.-t*.17))*ray;gl_FragColor=vec4(mix(k,vec3(.55,.3,.75),smoothstep(.35,.9,u.y))*a*1.15,1.);}' }));
  m.position.set(x, y, z); m.frustumCulled = false; scene.add(m); r.updates.push((t) => { uni.t.value = t; });
}

function build(p) {
  const { r, scene, rand, B, G, X, Y, inst, drift, smoke } = p;
  const at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };
  aurora(p, 30, 33, -(r.stop + 140), 230, 38, '#38f09a', 0); aurora(p, 70, 43, -(r.stop + 152), 180, 30, '#2cc8b4', 2.4);

  /* a house raised on steel posts, with a stair to the door */
  const house = (s, off, wall, { w = 4.8, d = 3.8, h = 2.6, up = 1.1, flat = false } = {}) => { const x = X(s, off), y = Math.max(Y(x - d / 2, s), Y(x + d / 2, s)) + up * 0.5, z = -s, f = x - d / 2;
    for (const a of [-d / 2 + 0.3, d / 2 - 0.3]) for (const q of [-w / 2 + 0.3, 0, w / 2 - 0.3]) B.rod([x + a, Y(x + a, s - q) - 0.3, z + q], [x + a, y, z + q], 0.11, '#2a2c36', 0.11, 5);
    B.box(d + 0.1, 0.18, w + 0.1, '#3a3440', x, y - 0.05, z).box(d, h, w, wall, x, y + 0.1, z);
    if (flat) B.box(d + 0.3, 0.3, w + 0.3, '#e4ecf8', x, y + h + 0.1, z); else { B.box(d * 0.62, 0.12, w + 0.4, '#dce6f4', x - d * 0.23, y + h + 0.55, z, { rz: 0.5 }).box(d * 0.62, 0.12, w + 0.4, '#b8c6dc', x + d * 0.23, y + h + 0.55, z, { rz: -0.5 }); for (let i = 0; i < 5; i++) B.box(d * (1 - i * 0.2), 0.18, w - 0.05, wall, x, y + h + 0.05 + i * 0.18, z); }
    for (const q of [-w * 0.28, w * 0.26]) { B.box(0.08, 0.95, 1, '#f4f0e8', f - 0.02, y + 1.05, z + q); G.at(new THREE.BoxGeometry(0.1, 0.72, 0.78), '#ffc466', f - 0.05, y + 1.53, z + q, { boost: rand() < 0.8 ? 1.8 : 0.35 }); B.box(0.12, 0.72, 0.07, '#f4f0e8', f - 0.07, y + 1.17, z + q); }
    G.at(new THREE.BoxGeometry(0.8, 0.7, 0.1), '#ffc466', x, y + 1.6, z + w / 2 + 0.04, { boost: 1.7 });
    B.box(0.1, 1.7, 0.85, '#e8e4da', f - 0.04, y + 0.1, z); for (let i = 0; i < 5; i++) B.box(0.4, 0.1, 0.9, '#8a7460', f - 0.25 - i * 0.36, y - i * 0.28, z);
    if (rand() < 0.5) { B.rod([x + 0.7, y + h, z - 1], [x + 0.7, y + h + 1.3, z - 1], 0.1, '#5a5a66'); smoke(x + 0.7, y + h + 1.4, z - 1, LITE ? 3 : 5, '#c8d4e8', 0.8); } };
  const colours = ['#c23a34', '#2f62b0', '#e0a82c', '#2f8a68', '#8a3f78', '#d86830', '#3f8fb4', '#e8e4dc'];
  [[76, 9], [84, 10.4], [92, 8.4], [100, 11], [108.5, 9], [117, 10.6], [126, 8.6], [135, 10], [145, 9], [156, 11], [168, 9], [180, 10], [80, 18], [89, 19.5], [98, 18], [112, 18.6], [122, 20], [131, 17.6], [141, 19], [152, 18], [164, 20], [87, 28], [105, 29], [120, 30], [138, 28], [158, 29], [130, 39], [96, 39], [150, 40]].slice(0, LITE ? 23 : 29).forEach(([s, off], i) => house(s, off, colours[(i * 3) % 8], { flat: i % 7 === 5, w: 4.4 + (i % 3) * 0.7 }));
  /* two larger buildings: a long low one and a taller block on the hill */
  house(174, 21, '#d8dce4', { w: 14, d: 5.5, h: 3.6, flat: true }); house(146, 33, '#b4bcc8', { w: 9, d: 5, h: 8, flat: true });
  for (let q = 0; q < 3; q++) for (let i = -3; i <= 3; i++) { const x = X(146, 33) - 2.6, y = Math.max(Y(x, 146), Y(x + 5, 146)) + 3 + q * 2; G.box(0.1, 0.8, 0.7, '#ffd58a', x, y, -146 + i * 1.2, { boost: rand() < 0.6 ? 1.6 : 0.3 }); }

  /* street lamps along the shore road */
  for (let s = 74; s < 188; s += 11) { const [x, y, z] = at(s, 5.6); B.rod([x, y - 0.2, z], [x, y + 4, z], 0.08, '#3a3c48', 0.06).box(0.7, 0.1, 0.3, '#3a3c48', x - 0.3, y + 4, z); G.box(0.34, 0.2, 0.26, '#ffcf80', x - 0.5, y + 3.82, z, { boost: 2.8 }); }
  /* boats pulled up for the winter, and a snow machine */
  for (const [s, off, c, turn] of [[95, 2.2, '#e8e4dc', 1.2], [100.5, 2.8, '#c23a34', 0.9], [119, 2.4, '#2f62b0', 1.35], [130, 2.6, '#e8e4dc', 1.0]]) { const [x, y, z] = at(s, off), b = new Bag(); b.box(1.4, 0.6, 3.4, c, 0, 0.15, 0.3).at(new THREE.ConeGeometry(0.72, 1.5, 4), c, 0, 0.45, -2.1, { rx: -Math.PI / 2, ry: 0 }).box(1.2, 0.1, 3.2, '#4a4450', 0, 0.75, 0.35).box(1.3, 0.12, 0.3, '#8a7460', 0, 0.82, 0.6).box(0.3, 0.7, 0.3, '#22242c', 0, 0.7, 2.1); const m = b.mesh(MAT.moving); m.position.set(x, y, z); m.rotation.y = turn; scene.add(m); }
  { const [x, y, z] = at(110, 4), b = new Bag(); b.box(0.7, 0.45, 1.7, '#c23a34', 0, 0.3, 0).box(0.55, 0.2, 0.9, '#22242c', 0, 0.75, 0.3).box(0.6, 0.45, 0.4, '#22242c', 0, 0.65, -0.55, { rx: -0.5 }).box(0.5, 0.18, 1.5, '#33354a', 0, 0.06, 0.35); for (const q of [-0.45, 0.45]) b.box(0.12, 0.08, 1.1, '#c9ccd2', q, 0, -0.75); const m = b.mesh(MAT.moving); m.position.set(x, y, z); m.rotation.y = 0.8; scene.add(m); }

  /* thin new ice on the bay */
  const ice = []; for (let i = 0; i < few(130, 0.55); i++) { const s = 30 + rand() * 170, side = rand() < 0.6 ? 1 : -1; ice.push([r.c(s) + side * (3.5 + rand() * 10), s, 0.4 + rand() ** 2 * 1.8]); }
  inst(new THREE.CylinderGeometry(1, 1.05, 0.08, 6), MAT.rock, ice, (o, [x, s, q], c, i) => { o.position.set(x, 0.04, -s); o.scale.set(q, 1, q * (0.55 + (i % 3) * 0.2)); c.set(['#c8dcf4', '#9ab4d8', '#dcecfc'][i % 3]); }, { shadow: false });

  people(p, [[93, 4], [94.3, 4.3, {}, 1.3], [106.5, 3.4], [112, 3.2], [113.3, 3.8], [123, 4.4], [124, 4.8, {}, 1.2], [137, 3.6], [103, 7]].map(([s, off, m, size], i) => [s, off, { ...m, cap: ['#c92a24', '#24466e', '#e8e4da', '#2f7f5f'][i % 4], shoes: '#3a2c28', skin: ['#a8704a', '#c08a60', '#b57a50', '#d8a27a'][i % 4], hair: '#1a1418', style: i % 3 ? 'short' : 'long' }, size]));
  drift(few(120, 0.5), { colours: ['#ffffff', '#c8dcf8'], size: 0.08, vel: [0.7, -0.45, 0.2], box: [50, 18, 46], sway: 1.3 });
}
