/**
 * One thing to notice on each stretch of chapters 7 and 8. The hard stop, 1970, gets something quiet. What each one rests on:
 * - 1958, a man and a girl row over the drowned street and rest their oars there: some people came back every day to see how far the water had come: The Canadian Encyclopedia, "The Lost Villages" (search text). The boat and the two people are invented;
 * - 1962, a child flies a kite: an ordinary summer thing, drawn from general knowledge. (No pelicans: they came to Saskatoon only in the late 1970s);
 * - 1963, logs drift down: logs were floated down the Saint-Maurice until the 1990s; a photograph shows them at Shawinigan in 1994: Wikipedia, "Saint-Maurice River";
 * - 1967 Expo, a hovercraft: two of the type SR.N6 carried visitors between the fair and the city: Wikipedia, "SR.N6". Its paint is a guess;
 * - 1967 Vancouver, a floatplane takes off: floatplanes used the river beside the airport (see chapters/7/1967.js);
 * - 1970, lights go on in the windows and on the bridge, one by one: dusk in October, nothing more;
 * - 1973, two otters slide down the snow: river otters live along the coast of British Columbia and slide on snow: The Canadian Encyclopedia, "Otter"; CTV News (search text). Not recorded on the Nass that day;
 * - 1980, a moose swims to the bank: a strong swimmer, with full antlers from September to about November: Hinterland Who's Who, "Moose";
 * - 1982, Canada geese come in to land: they come back in flocks in spring: Hinterland Who's Who, "Canada Goose";
 * - 1988, the road is lifted and the lake ship comes out under it, with gulls behind her: that is how the lift bridges of this canal work: Historical Marker Project, "Vertical Lift Bridges, St. Catharines" (see chapters/7/1988.js);
 * - 1995, snow geese rise from the water: thousands rest along this shore in autumn (see chapters/7/1995.js);
 * - 1997, a child is pulled on a sled: an ordinary winter thing, drawn from general knowledge;
 * - 2021 river town, painted turtles slide off a log: they bask for hours on logs: Wikipedia, "Painted turtle";
 * - 2021 Toronto, a dragon boat: the city's dragon boat festival began in 1989 and is held by the Toronto Islands: Wikipedia (search text). An evening practice is likely, not sourced;
 * - 2023, a raccoon on the shore: very common in many Canadian cities: Hinterland Who's Who, "Raccoon";
 * - 2025 Windsor, a lake freighter: they sail from late March to mid-January, and past Windsor: Wikipedia, "Lake freighter" and "Detroit River". No ship in particular;
 * - 2025 Chilcotin, red salmon jump: sockeye come up this river in August: Tŝilhqot'in National Government, fisheries bulletins of August 2026 (search text);
 * - 2026 Iqaluit, a ringed seal looks up between the ice: it keeps holes open in the ice to breathe: Wikipedia, "Ringed seal";
 * - 2026 Calgary, a surfer on a standing wave: people surf the Bow downtown, by the 10 Street bridge: CBC News, 2014 and 2017; City of Calgary (search text). The wave here is moved closer to the other bridge;
 * - 2026 Edmonton, wind takes the gold leaves: aspens turn gold here in autumn (see chapters/8/edmonton.js).
 * All distances are measured back from the stop, g.
 */
import { THREE, MAT, LITE } from './view.js';
import { Bag, dark, few, hull, mix, smooth, wrap } from './kit.js';
import { bank, beast, bird, fish, flock, giveWay, heading, leaps, once, pace, sailBy, sealHead, splash, upright, wake } from './moment-kit.js';
import { steamer } from '../chapters/6/parts.js';
import { standAt } from '../chapters/7/parts.js';
import { rowboat } from '../chapters/7/1958.js';
import { BRIDGE, SHIP, laker as lakeShip, span } from '../chapters/7/1988.js';

const { sin, cos, PI } = Math;

function kite(r) {
  const g = r.stop, up = upright(), S = g + (up ? 14 : 2), [x, y, z] = bank(r, -1, S, 1.6), kid = standAt({ scene: r.scene, r }, x, y, z, { skin: '#c08a60', hair: '#2a1e1a', top: '#d8433a', low: '#35558a', legs: 'shorts' }, 1.5), b = new Bag(), G = new THREE.Group();
  b.quad([0, 1.5, 0], [0.95, 0.35, 0], [0, 0.35, 0.12], [0, 1.5, 0], '#ffc23d').quad([0, 1.5, 0], [0, 0.35, 0.12], [-0.95, 0.35, 0], [0, 1.5, 0], '#d8433a').quad([0.95, 0.35, 0], [0, -1.3, 0], [0, 0.35, 0.12], [0.95, 0.35, 0], '#2f7fc4').quad([-0.95, 0.35, 0], [0, 0.35, 0.12], [0, -1.3, 0], [-0.95, 0.35, 0], '#ffffff'); const cloth = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }); G.add(b.mesh(cloth)); G.scale.setScalar(1.7);
  const bows = Array.from({ length: 6 }, (_, i) => { const m = new Bag().quad([-0.24, 0.13, 0], [0, 0, 0], [0, 0, 0], [-0.24, -0.13, 0], i % 2 ? '#ffc23d' : '#d8433a').quad([0.24, 0.13, 0], [0.24, -0.13, 0], [0, 0, 0], [0, 0, 0], i % 2 ? '#ffc23d' : '#d8433a').mesh(cloth); r.scene.add(m); return m; }), line = new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array(9).fill(0), 3)), new THREE.LineBasicMaterial({ color: '#ffffff' })); line.frustumCulled = false; r.scene.add(line);
  once(r, { at: g - 51, secs: 5, hide: false }, [G], (p, t) => {
    const k = 0.25 + smooth(0, 1, p) * 0.75, X = x + (up ? 5 : 6.5) * k + sin(t * 0.9) * 1.5, Y = y + 1.5 + k * (up ? 4.6 : 5) + sin(t * 1.7) * 0.8, Z = z - 3 + cos(t * 0.9) * 0.6; G.position.set(X, Y, Z); G.rotation.z = cos(t * 0.9) * -0.4; kid.rotation.z = sin(t * 1.7) * 0.05;
    bows.forEach((m, i) => { m.position.set(X + sin(t * 3 - i * 0.7) * 0.3 * (1 + i * 0.25) - i * 0.12, Y - 2.4 - i * 0.55, Z); m.rotation.z = sin(t * 4 + i) * 0.5; m.scale.setScalar(1.4); }); const a = line.geometry.attributes.position; a.setXYZ(0, x + 0.3, y + 1.1, z + 0.1); a.setXYZ(1, mix(x, X, 0.55), mix(y + 1, Y, 0.42), mix(z, Z, 0.5)); a.setXYZ(2, X, Y + 0.4, Z); a.needsUpdate = true;
  });
}

function logs(r) {
  const all = Array.from({ length: LITE ? 13 : 20 }, (_, i) => { const b = new Bag(), l = 3.4 + ((i * 0.37) % 1) * 2.6, k = 0.24 + ((i * 0.618) % 1) * 0.12, c = ['#8a6444', '#74523a', '#9a7450'][i % 3]; b.rod([0, 0, -l / 2], [0, 0, l / 2], k, c, k * 0.88, 8); for (const q of [-1, 1]) b.at(new THREE.CylinderGeometry(k * 0.86, k * 0.86, 0.04, 8), '#e4c492', 0, 0, (q * l) / 2, { rx: PI / 2 }); b.rod([0, k * 0.6, l * 0.2], [0, k * 1.5, l * 0.24], 0.05, c, 0.03, 4); const m = b.mesh(MAT.moving); m.rotation.order = 'YXZ'; r.scene.add(m); return { m, i, half: l / 2, lat: (i % 2 ? 1 : -1) * (2.2 + ((i * 0.618) % 1) * (upright() ? 5 : 8.4)), s0: i * 7.4 }; });
  r.updates.push((t, cam, dt, b) => all.forEach(({ m, i, half, lat, s0 }) => { const s = r.stop - 70 + wrap(s0 - t * (1.5 + (i % 4) * 0.14), 148), close = smooth(half + 3.5, half + 0.5, Math.abs(s - b.s)), gap = lat - b.lat, push = close * Math.max(0, 1.7 - Math.abs(gap)) * (gap < 0 ? -1 : 1); m.position.set(r.c(s) + lat + push, 0.02 + sin(t * 1.3 + i) * 0.04, -s); m.rotation.set(0, heading(r, s) + sin(i * 5.1) * 0.5 + sin(t * 0.2 + i) * 0.12, sin(t * 0.5 + i * 2) * 0.7); }));
}

function hovercraft(r) {
  const g = r.stop, up = upright(), b = new Bag(), w = '#f4f2ea', skirt = '#25272e', n = 12, ringAt = (y, kx, kz) => Array.from({ length: n * 2 }, (_, i) => { const a = (i / (n * 2)) * PI * 2; return [Math.sign(cos(a)) * Math.abs(cos(a)) ** 0.45 * 2.5 * kx, y, Math.sign(sin(a)) * Math.abs(sin(a)) ** 0.6 * 5.6 * kz]; });
  const R = [ringAt(0.02, 0.96, 0.97), ringAt(0.55, 1.05, 1.04), ringAt(0.95, 1, 1), ringAt(1.2, 0.97, 0.98)]; for (let k = 0; k < 3; k++) for (let i = 0; i < n * 2; i++) { const j = (i + 1) % (n * 2); b.quad(R[k][i], R[k + 1][i], R[k + 1][j], R[k][j], k < 2 ? (i % 2 ? skirt : dark(skirt, 1.35)) : '#c8322c'); } for (let i = 0; i < n * 2; i++) b.quad([0, 1.2, 0], R[3][(i + 1) % (n * 2)], R[3][i], [0, 1.2, 0], '#dcdad0');
  b.box(3.5, 1.35, 6.4, w, 0, 1.2, -1.2).box(3.1, 0.3, 6, dark(w, 0.95), 0, 2.55, -1.1).box(2.9, 0.7, 0.1, '#24384c', 0, 1.65, -4.42); for (const q of [-1, 1]) { for (let i = 0; i < 6; i++) b.box(0.08, 0.62, 0.78, '#24384c', q * 1.76, 1.72, -3.7 + i * 0.98); b.box(0.08, 0.2, 6.4, '#c8322c', q * 1.76, 1.3, -1.2).box(0.14, 2.1, 1.1, w, q * 1.5, 1.2, 4.7).box(0.16, 0.4, 1.12, '#c8322c', q * 1.5, 3, 4.7); } b.box(1, 1.5, 1.8, w, 0, 1.2, 3).rod([0, 3, 2.5], [0, 3, 3.9], 0.32, dark(w, 0.85), 0.22, 8);
  const G = new THREE.Group(), prop = new Bag().box(0.18, 2.7, 0.06, '#33373f', 0, -1.35, 0).box(2.7, 0.18, 0.06, '#33373f', 0, -0.09, 0).mesh(MAT.moving); prop.position.set(0, 3, 4); G.add(b.mesh(MAT.moving), prop); const mist = Array.from({ length: LITE ? 8 : 14 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.6, 7, 5), new THREE.MeshBasicMaterial({ color: '#f4fbff', transparent: true, opacity: 0.32, depthWrite: false })); r.scene.add(m); return m; });
  sailBy(r, G, { at: g - 49, secs: 8, from: g + 52, to: g - 100, lat: up ? -6.6 : -9, half: 2.6, long: 6, bob: 0.03 }, (p, t, s) => { G.position.y += 0.12; G.rotation.y += sin(t * 0.9) * 0.05; prop.rotation.z = t * 27; mist.forEach((m, i) => { const q = (t * 1.5 + i * 0.37) % 1, k = i % 2 ? 1 : -1; m.visible = G.visible && p < 1; m.position.set(G.position.x + k * (2.5 + q * 1.6), 0.15 + q * 0.7, -s - 4 + ((i * 0.618) % 1) * 11 - q * 2); m.scale.setScalar(0.5 + q * 1.3); }); });
  r.updates.push(() => { if (!G.visible) for (const m of mist) m.visible = false; });
}

function takeOff(r) {
  const g = r.stop, up = upright(), G = new THREE.Group(), b = new Bag(), y = '#e4e8ea', red = '#c8322c'; b.rod([0, 1.75, -2.2], [0, 1.75, 0.8], 0.62, y, 0.62, 10).rod([0, 1.75, 0.8], [0, 1.95, 4.2], 0.62, y, 0.14, 10).rod([0, 1.75, -2.75], [0, 1.75, -2.2], 0.5, '#5a6470', 0.62, 10).box(1.02, 0.6, 1.9, '#35506a', 0, 1.95, -0.9).box(9.6, 0.16, 1.5, red, 0, 2.62, -0.8).box(3.4, 0.1, 0.9, red, 0, 1.95, 3.9).box(0.1, 1.5, 1, red, 0, 1.95, 3.9);
  for (const q of [-1, 1]) { hull(b, { len: 5.6, w: 0.34, h: 0.42, lift: 0.14, n: 10, colour: '#c4ccd2', inside: '#aab4bc', x0: q * 1.15 }); b.box(0.5, 0.06, 4.4, '#dfe3e6', q * 1.15, 0.36, 0).box(0.12, 0.3, 4.2, red, q * 0.6, 1.62, 0).rod([q * 0.55, 1.5, -0.8], [q * 3, 2.64, -0.8], 0.06, y, 0.06, 4); for (const k of [-1.2, 0.9]) b.rod([q * 1.15, 0.4, k], [q * 0.45, 1.3, k * 0.8], 0.06, '#8f98a2', 0.06, 4); }
  const prop = new Bag().box(2.4, 0.16, 0.06, '#2c2a30', 0, -0.08, 0).mesh(MAT.moving); prop.position.set(0, 1.75, -2.84); G.add(b.mesh(MAT.moving), prop); G.rotation.order = 'YXZ'; const spray = Array.from({ length: LITE ? 8 : 14 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.32, 6, 5), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55, depthWrite: false })); r.scene.add(m); return m; });
  once(r, { at: g - 50, secs: 9 }, [G], (p, t) => { const s = g - 7 + p * 9 + p ** 2.4 * 84, off = smooth(0.42, 1, p), lat = (up ? -5.6 : -8.6) + off * 5; G.position.set(r.c(Math.min(s, g + 10)) + lat, off ** 1.5 * 21 + sin(t * 7) * 0.05 * (1 - off), -s); G.rotation.set(smooth(0.15, 0.5, p) * 0.2, -off * 0.12, -off * 0.14); prop.rotation.z = t * 29; spray.forEach((m, i) => { const q = (t * 1.9 + i * 0.29) % 1, k = i % 2 ? 1 : -1; m.visible = p > 0.04 && p < 0.46; m.position.set(G.position.x + k * (1.1 + q * 0.9), 0.1 + sin(q * PI) * 0.7, -s + 2 + q * 4.5); m.scale.setScalar((0.5 + q) * (0.6 + p * 1.6)); }); });
  r.updates.push(() => { if (!G.visible) for (const m of spray) m.visible = false; });
}

function windows(r) {
  const g = r.stop, all = (r.unlit ?? []).filter(([, , z]) => -z > g - 34 && -z < g + 42).sort((a, b) => ((a[2] * 7.3 + a[1] * 3.1) % 1) - ((b[2] * 7.3 + b[1] * 3.1) % 1)).slice(0, 26).sort((a, b) => b[2] - a[2]).map(([x, y, z, w, h], i) => { const m = new Bag().at(new THREE.BoxGeometry(0.16, h * 0.94, w * 0.94), ['#ffb860', '#ffcf86', '#ffa850'][i % 3], x - 0.1, y + h / 2, z, { boost: 1.7 }).box(0.2, h, 0.05, '#cfc4b4', x - 0.11, y, z).mesh(MAT.glow); m.visible = false; r.scene.add(m); return m; });
  const lamps = Array.from({ length: 9 }, (_, i) => { const x = r.c(g + 86) + (i - 4) * 3.1, m = new Bag().ball(0.62, '#ffd070', x, 9.9, 3.2 - g - 86).mesh(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })); m.visible = false; r.scene.add(new Bag().rod([x, 8, 3.2 - g - 86], [x, 9.7, 3.2 - g - 86], 0.07, '#3a4048', 0.06, 4).mesh(MAT.moving), m); return m; }); // on the bridge in front, the one thing a narrow screen shows
  const go = pace(g - 48, 9); r.updates.push((t, cam, dt, b) => { const p = go(dt, b); for (const list of [all, lamps]) list.forEach((m, i) => { m.visible = p > 0.04 + (i / list.length) * 0.8; }); });
}

function otters(r) {
  const g = r.stop, up = upright(), S = g + (up ? 12 : 6), make = () => { const G = new THREE.Group(), b = new Bag(), c = '#5a3e2e'; b.ball(0.2, c, 0, 0.18, 0, [0.95, 0.85, 2.9]).ball(0.15, c, 0, 0.27, -0.66, [1, 0.85, 1.2]).ball(0.1, '#c4a888', 0, 0.21, -0.77, [1.1, 0.75, 1]).ball(0.035, '#1c1618', 0, 0.26, -0.88).rod([0, 0.16, 0.5], [0, 0.1, 1.35], 0.12, c, 0.03, 6); for (const q of [-1, 1]) b.ball(0.035, '#3a2a22', q * 0.12, 0.38, -0.6).rod([q * 0.16, 0.1, -0.3], [q * 0.3, 0.05, -0.05], 0.05, '#4a3224', 0.04, 4).ball(0.022, '#0e0e10', q * 0.08, 0.31, -0.78); G.add(b.mesh(MAT.moving)); G.scale.setScalar(2.1); return G; };
  const slide = new Bag(), top = (off) => 0.1 + smooth(-0.6, 1.4, off) * 0.75 + Math.max(0, off) * 0.4, X = (s, off) => r.c(s) - r.w(s) - off, side = (q) => 1 - Math.abs(q) ** 3 * 0.5; for (let j = 0; j < 9; j++) for (let k = -4; k < 4; k++) { const P = (o, q) => { const off = o - 0.6, s = S + 1 + q * 1.15; return [X(s, off), top(off) * side(q / 4) - (Math.abs(q) === 4 ? 1.2 : 0), -s]; }; slide.quad(P(j, k), P(j, k + 1), P(j + 1, k + 1), P(j + 1, k), k === -1 || k === 0 ? '#d4e4f4' : '#f6faff'); } r.scene.add(slide.mesh(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }))); // a slide of snow over the rocks
  [0, 1].forEach((i) => { const m = make(), hit = splash(r, 1.2), go = 0.17 + i * 0.25; m.rotation.order = 'YXZ'; once(r, { at: g - 47, secs: 9 }, [m], (p, t) => {
    const q = (p - go) / 0.24, run = smooth(-0.3, 0, q), k = smooth(0, 1, q), s = S + 0.6 + i * 0.8, off = 7.5 - run * 1 - k * 8.4, x = r.c(s) - r.w(s) - off, y = top(off), swim = smooth(1.2, 1.6, q), out = Math.max(0, q - 1.2) * 2.6;
    const near = up ? smooth(1.2, 2.1, q) * 10 : 0; m.position.set(x + out * 0.8 + near, off < -0.6 ? -0.75 + swim * 0.72 + sin(t * 3) * 0.03 : y + 0.04, -s - out * 1.3); m.rotation.set(q < 1 ? -0.4 : 0, -PI / 2 + swim * 0.9, q > 0 && q < 1 ? sin(t * 9) * 0.12 : 0); hit(r.c(s) - r.w(s) + 0.9, -s, (q - 0.88) / 0.6);
  }); });
}

function moose(r) {
  const g = r.stop, up = upright(), c = '#4a3426', m = beast({ l: 2.7, leg: 1.55, w: 0.56, colour: c, foot: '#a8988a', thick: 0.13 }, (b, y) => {
    b.ball(0.5, c, 0, y + 0.3, -0.75, [0.8, 0.95, 1.2]).rod([0, y + 0.3, -1.1], [0, y + 0.55, -1.7], 0.34, c, 0.24, 8).ball(0.24, c, 0, y + 0.6, -1.92, [0.85, 0.95, 1.5]).ball(0.21, '#6a5040', 0, y + 0.42, -2.36, [0.9, 0.95, 1.25]).rod([0, y + 0.3, -1.75], [0, y - 0.02, -1.7], 0.09, '#33241c', 0.03, 5);
    for (const q of [-1, 1]) { b.ball(0.1, c, q * 0.26, y + 0.82, -1.68, [1.5, 0.8, 0.6]).ball(0.035, '#0e0e10', q * 0.19, y + 0.68, -2.08).rod([q * 0.12, y + 0.82, -1.86], [q * 0.62, y + 1.0, -1.8], 0.06, '#ecd6a8', 0.07, 5); const P = [[0.55, 0.95, -2.15], [0.6, 0.95, -1.35], [1.25, 1.4, -1.25], [1.35, 1.45, -1.9]].map(([a, h, z]) => [q * a, y + h, z]); b.quad(P[0], P[1], P[2], P[3], '#ecd6a8').quad(P[3], P[2], P[1], P[0], '#b09068'); for (let i = 0; i < 5; i++) { const z = -2.05 + i * 0.2; b.rod([q * 1.28, y + 1.4, z], [q * (1.5 + (i % 2) * 0.1), y + 1.72, z], 0.05, '#f4e4c0', 0.02, 4); } b.rod([q * 0.56, y + 0.96, -2.1], [q * 0.66, y + 1.2, -2.5], 0.05, '#f4e4c0', 0.02, 4); }
  }); m.rotation.order = 'YXZ'; let was;
  once(r, { at: g - 50, secs: 12 }, [m], (p, t) => { const s = g - 17 + p * 6, lat = mix(up ? -0.6 : -3.4, -r.w(s) - 13, p), x = r.c(s) + lat, floor = r.height(x, s), y = Math.max(-1.62, floor), dry = smooth(-1.6, 0.1, floor); m.position.set(x, y + sin(t * 2.4) * 0.05 * (1 - dry), -s); const yaw = was ? Math.atan2(was[0] - x, was[1] - -s) : 0; if (was && Math.hypot(was[0] - x, was[1] + s) > 0.005) m.rotation.y += (yaw - m.rotation.y) * 0.12; was = [x, -s]; m.rotation.x = 0.05 * (1 - dry); m.userData.walk(t * 5, 0.42); });
}

function geeseLand(r) {
  const g = r.stop, up = upright(), all = Array.from({ length: LITE ? 5 : 7 }, (_, i) => ({ i, hit: splash(r, 0.9), m: bird({ size: 1.35, wing: ['#8a7660', '#4a4038'], span: 1.25, chord: 0.55 }, (b) => b.ball(0.26, '#8f7a64', 0, 0, 0, [0.95, 0.85, 1.9]).ball(0.2, '#e8e0d2', 0, -0.05, 0.3, [0.9, 0.75, 1.3]).rod([0, 0.1, -0.38], [0, 0.5, -0.62], 0.09, '#1c1c20', 0.065, 6).ball(0.1, '#1c1c20', 0, 0.54, -0.7, [0.85, 0.85, 1.3]).ball(0.075, '#f7f4ee', 0, 0.5, -0.67, [1.15, 0.75, 0.75]).at(new THREE.ConeGeometry(0.035, 0.14, 4), '#1c1c20', 0, 0.53, -0.88, { rx: -PI / 2 })) }));
  once(r, { at: g - 50, secs: 9, hide: false }, all.map((e) => e.m), (p, t, b) => all.forEach(({ i, m, hit }) => { const q = Math.min(1, Math.max(0, (p * 1.2 - i * 0.035) / 0.62)), end = g - 12 + ((i * 5) % 7) * 1.7, x0 = (up ? -2.4 : -4.4) - ((i * 3) % 7) * (up ? 0.45 : 0.75), s = end + (1 - q) ** 1.5 * 62, down = q >= 1, near = smooth(3, 1.5, Math.abs(s - b.s)), lat = x0 - (1 - q) * 6 - near * Math.max(0, x0 - b.lat + 2.2); m.rotation.order = 'YXZ'; m.position.set(r.c(Math.min(s, g + 20)) + lat, down ? 0.14 + sin(t * 1.6 + i) * 0.04 : 0.2 + (1 - q) ** 1.35 * 15, -s); m.rotation.set(down ? 0 : 0.38 * smooth(0.4, 0.95, q), down ? PI + sin(i * 3 + t * 0.15) * 0.8 : PI + 0.12, 0); m.userData.beat(down ? 0 : q < 0.6 ? sin(t * 6 + i) * 0.5 : 0.5 + sin(t * 12 + i) * 0.3, down ? 0 : 1); hit(m.position.x, -s, (p * 1.2 - i * 0.035 - 0.6) / 0.2); }));
}

function geeseRise(r) {
  const g = r.stop, up = upright(), n = few(110, 0.5), f = flock(r.scene, n, { back: '#ffffff', front: '#fffaf0', tip: '#2c2c34', size: 1.15 }), x0 = up ? -5 : -9;
  once(r, { at: g - 51, secs: 9.5 }, [f.m], (p, t) => { for (let i = 0; i < n; i++) { const a = (i * 0.618) % 1, d = (i * 0.7549) % 1, q = Math.max(0, p - 0.05 - a * 0.16) / 0.79, up2 = smooth(0, 1, q), s = g - 14 + a * 30 + q * 24, turn = q * 1.7; f.put(i, r.c(g - 6) + x0 + (d - 0.5) * (up ? 6 : 9) - sin(turn) * 7 + q * q * 30, 0.25 + up2 * (9 + d * 6) + sin(t * 2 + i) * 0.15 * up2, -s, q > 0 ? 0.6 - turn * 1.1 + sin(i) * 0.2 : i * 2.4, q > 0 ? sin(t * 11 + i * 1.9) * 1.1 : 0.15); } f.done(); });
}

function sled(r) {
  const g = r.stop, up = upright(), S = g + (up ? 8 : -20), pull = standAt({ scene: r.scene, r }, 0, 0, 0, { skin: '#8a5a3c', hair: '#1a1418', top: '#2f7f8a', low: '#33384a', coat: true, toque: '#ffc23d' }, 1.95), kid = standAt({ scene: r.scene, r }, 0, 0, 0, { skin: '#8a5a3c', hair: '#1a1418', top: '#d8433a', low: '#35558a', coat: true, toque: '#ffffff' }, 1.25), b = new Bag(), side = 1;
  for (const q of [-0.32, 0, 0.32]) b.box(0.24, 0.07, 1.7, '#c08a4a', q, 0.24, 0); for (const q of [-0.36, 0.36]) b.rod([q, 0.06, 0.85], [q, 0.06, -0.75], 0.05, '#c8322c', 0.05, 4).rod([q, 0.06, -0.75], [q, 0.36, -1.05], 0.05, '#c8322c', 0.05, 4); b.rod([0, 0.34, -0.95], [0, 1.05, -2.35], 0.025, '#efe6d2', 0.025, 3); const m = b.mesh(MAT.moving);
  once(r, { at: g - 51, secs: 11, hide: false }, [m], (p, t) => { const s = S + p * 40, at = (d) => bank(r, side, s + d, 1.5), [x, y, z] = at(0), [u, v, w] = at(2.7), [k, h, l] = at(-0.15); m.position.set(x, y + 0.02 + Math.abs(sin(t * 5)) * 0.03, z); m.rotation.y = heading(r, s); pull.position.set(u, 0, w); pull.userData.y = v + 0.92 + Math.abs(sin(t * 5)) * 0.07; pull.rotation.z = sin(t * 5) * 0.05; kid.position.set(k, 0, l); kid.userData.y = h + 0.72; for (const e of [pull, kid]) e.position.y = e.userData.y; });
}

function turtles(r) {
  const g = r.stop, near = upright(), G = new THREE.Group(), b = new Bag(), S = g - 17; b.rod([-2.6, -0.12, 0.3], [2.5, 0.3, -0.3], 0.34, '#7a6450', 0.26, 9).rod([1.2, 0.2, -0.15], [1.9, 1.1, -0.5], 0.1, '#7a6450', 0.04, 5).rod([-1, 0, 0.1], [-1.6, 0.75, 0.5], 0.08, '#6a5644', 0.03, 5); for (let i = 0; i < 6; i++) b.ball(0.16, '#7a9a4a', -2 + i * 0.75, 0.18 + i * 0.06, (i % 2) * 0.1, [1.4, 0.4, 1]); G.add(b.mesh(MAT.moving)); G.scale.setScalar(1.25); r.scene.add(G);
  const all = Array.from({ length: 4 }, (_, i) => { const q = new Bag(); q.ball(0.3, '#3a4a34', 0, 0.08, 0, [0.95, 0.55, 1.2]).ball(0.29, '#d8923a', 0, 0.02, 0, [0.98, 0.3, 1.22]).rod([0, 0.06, -0.3], [0, 0.2, -0.52], 0.07, '#4a5a34', 0.075, 6).ball(0.085, '#4a5a34', 0, 0.22, -0.56, [0.9, 0.85, 1.2]); for (const k of [-1, 1]) q.ball(0.02, '#f0d040', k * 0.07, 0.25, -0.6).ball(0.08, '#4a5a34', k * 0.27, 0.0, -0.2, [1.4, 0.5, 0.8]).ball(0.07, '#4a5a34', k * 0.25, 0, 0.24, [1.3, 0.5, 0.8]).rod([k * 0.06, 0.13, -0.33], [k * 0.07, 0.24, -0.52], 0.012, '#c8322c', 0.012, 3); const m = q.mesh(MAT.moving), k = 1.15 - i * 0.13; m.scale.setScalar(k); m.rotation.order = 'YXZ'; G.add(m); return { m, i, hit: splash(r, 0.6) }; });
  const go = pace(g - 47, 8.5); let lat = near ? -3.4 : -5.6; r.updates.push((t, cam, dt, c) => { const p = go(dt, c); const want = Math.min(near ? -3.4 : -5.6, Math.abs(c.s - S) < 7 ? c.lat - 4.2 : 9); lat += (want - lat) * Math.min(1, dt * 2); G.position.set(r.c(S) + lat, sin(t * 1.2) * 0.04, -S); all.forEach(({ m, i, hit }) => { const q = Math.max(0, (p - 0.24 - (3 - i) * 0.12) / 0.09), x = 1.7 - i * 1.05, y = 0.46 + x * 0.082, k = Math.min(1, q); m.visible = q < 1; m.position.set(x, y + sin(k * PI) * 0.22 - k * k * 1.1, 0.1 + k * 1.15); m.rotation.set(-k * 0.9, PI - 0.25 + (i % 2) * 0.5, 0); hit(G.position.x + x * 1.25, -S + 1.3, (q - 0.8) / 2.6); }); });
}

function dragonBoat(r) {
  const g = r.stop, up = upright(), G = new THREE.Group(), b = new Bag(), red = '#c8282c', gold = '#ffc23d', L = 12.5, rows = LITE ? 6 : 8; hull(b, { len: L, w: 0.85, h: 0.62, lift: 0.4, n: LITE ? 14 : 20, colour: red, inside: '#d8b27a', stripe: gold });
  const skin = ['#8a5a3c', '#e0ac84', '#c89468', '#5f3c2a', '#e6b894', '#d8b08a'], hair = ['#1a1418', '#4a3426', '#1a1620', '#8a5a34']; for (let i = 0; i < rows; i++) for (const q of [-1, 1]) { const z = -3.6 + i * (7.2 / (rows - 1)), k = (i * 2 + (q > 0 ? 1 : 0)); b.ball(0.29, k % 5 ? '#1f7f8f' : '#24909f', q * 0.4, 0.92, z, [0.85, 1.2, 0.8]).ball(0.18, skin[(k * 5) % 6], q * 0.4, 1.45, z).ball(0.19, hair[k % 4], q * 0.4, 1.53, z + 0.04, [1, 0.75, 1]); }
  b.ball(0.29, gold, 0, 1.25, -4.7, [0.9, 1.25, 0.8]).ball(0.18, skin[1], 0, 1.8, -4.7).ball(0.19, hair[0], 0, 1.88, -4.72, [1, 0.75, 1]).at(new THREE.CylinderGeometry(0.34, 0.34, 0.5, 10), '#b8322c', 0, 1.05, -4.05).at(new THREE.CylinderGeometry(0.33, 0.33, 0.04, 10), '#f4ead0', 0, 1.32, -4.05).ball(0.3, '#f2efe6', 0, 1.75, 5, [0.9, 1.4, 0.8]).ball(0.18, skin[3], 0, 2.38, 5).ball(0.19, hair[0], 0, 2.46, 5.02, [1, 0.75, 1]).rod([0.2, 1.9, 5], [0.55, 0.1, 7.6], 0.05, '#e8c98a', 0.09, 5);
  b.rod([0, 0.8, -5.7], [0, 1.75, -6.5], 0.3, red, 0.24, 8).ball(0.36, red, 0, 1.95, -6.75, [0.85, 0.8, 1.35]).ball(0.24, gold, 0, 1.78, -7.2, [1, 0.5, 1]).ball(0.22, red, 0, 2.02, -7.2, [1, 0.6, 1.1]).box(0.36, 0.07, 0.3, '#ffffff', 0, 1.85, -7.3); for (const q of [-1, 1]) b.ball(0.11, '#ffffff', q * 0.2, 2.24, -6.95).ball(0.055, '#15161a', q * 0.22, 2.26, -7.04).rod([q * 0.16, 2.2, -6.6], [q * 0.4, 2.8, -6.2], 0.05, gold, 0.02, 5).rod([q * 0.12, 1.98, -7.35], [q * 0.6, 2.05, -7.75], 0.025, gold, 0.01, 4); for (let i = 0; i < 5; i++) b.at(new THREE.ConeGeometry(0.13, 0.36, 4), gold, 0, 2.25 - i * 0.27, -6.35 + i * 0.16, { rx: 0.9 }); b.rod([0, 0.8, 6], [0, 1.7, 6.9], 0.16, red, 0.05, 6).at(new THREE.ConeGeometry(0.22, 0.6, 4), gold, 0, 1.85, 7, { rx: 0.7 });
  G.add(b.mesh(MAT.moving)); const oars = [-1, 1].map((q) => { const o = new Bag(); for (let i = 0; i < rows; i++) { const z = -3.6 + i * (7.2 / (rows - 1)) - 0.35; o.rod([q * 0.55, 1.35, z], [q * 1.12, 0.05, z], 0.035, '#e8c98a', 0.035, 4).box(0.07, 0.42, 0.2, '#ffc23d', q * 1.16, -0.32, z).rod([q * 0.45, 1.1, z + 0.3], [q * 0.62, 1.2, z], 0.07, '#1f7f8f', 0.06, 4); } const m = o.mesh(MAT.moving); G.add(m); return m; });
  sailBy(r, G, { at: g - 49, secs: 12, from: g + 26, lat: up ? -5 : -7, half: 1.4, long: 7 }, (p, t) => oars.forEach((m) => { const a = t * 5.6; m.position.set(0, Math.max(0, sin(a)) * 0.32, cos(a) * 0.42); }));
}

function raccoon(r) {
  const g = r.stop, up = upright(), S = g + (up ? 6 : -14), c = '#7b7776', m = beast({ l: 0.95, leg: 0.3, w: 0.27, colour: c, foot: '#3a3638' }, (b, y) => {
    b.ball(0.22, '#7d7876', 0, y + 0.2, -0.56, [1.05, 0.85, 1]).box(0.36, 0.09, 0.1, '#1e1c20', 0, y + 0.17, -0.76).box(0.3, 0.05, 0.1, '#f4f1ea', 0, y + 0.28, -0.73).ball(0.1, '#f4f1ea', 0, y + 0.1, -0.76, [1, 0.8, 1.3]).ball(0.04, '#151416', 0, y + 0.13, -0.9); for (const q of [-1, 1]) b.ball(0.07, '#c8c4be', q * 0.17, y + 0.38, -0.5, [1, 1, 0.5]).ball(0.026, '#ffe9a0', q * 0.09, y + 0.21, -0.82); for (let i = 0; i < 6; i++) b.ball(0.15 - i * 0.008, i % 2 ? '#2a282c' : '#8a8581', 0, y + 0.02 + i * 0.05, 0.6 + i * 0.17, [0.95, 0.95, 0.85]);
  }); m.scale.setScalar(2.1); const glow = new THREE.PointLight('#ffd9a0', 4, 9, 1.6); r.scene.add(glow);
  once(r, { at: g - 49, secs: 11 }, [m], (p, t) => { const stop = smooth(0.42, 0.47, p) - smooth(0.62, 0.67, p), q = p < 0.45 ? p : p < 0.65 ? 0.45 : p - 0.2, s = S + q * 26, [x, y, z] = bank(r, -1, s, -0.7 + sin(q * 12) * 0.25 + smooth(0.66, 0.8, q) * 9); m.position.set(x, y + Math.abs(sin(t * 7)) * 0.05 * (1 - stop), z); m.rotation.y = heading(r, s) - stop * 2.1 + smooth(0.62, 0.72, q) * 0.8; m.userData.walk(t * 7, 0.5 * (1 - stop)); glow.position.set(x + 2.4, y + 2.2, z + 2.2); glow.intensity = p < 1 ? 4 : 0; });
}

function laker(r) {
  const g = r.stop, up = upright(), m = steamer({ len: LITE ? 40 : 46, beam: 6, free: 2.5, sheer: 0.7, colour: '#7a2c26', boot: '#4a1c1a', line: '#f0ece2', upper: '#f4f1e8', deck: '#8a4a3c', house: [{ z0: -0.93, z1: -0.79, w: 4.2, h: 2.5 }, { z0: -0.91, z1: -0.82, w: 4.8, h: 1.7, y: 2.6 }, { z0: 0.7, z1: 0.93, w: 4.6, h: 3 }], funnels: [{ z: 0.84, h: 4.6, r: 0.8, y: 3, colour: '#24262e' }], masts: [-0.7], mast: 6, holds: [-0.6, -0.45, -0.3, -0.15, 0, 0.15, 0.3, 0.45, 0.58] });
  sailBy(r, m, { at: g - 50, secs: 14, from: g + 40, to: g - 95, lat: up ? -9.6 : -11.4, half: 3, long: 22, bob: 0.01 });
}

function sockeye(r) {
  const g = r.stop, up = upright(), k = up ? 0.55 : 1; [0, 1, 2, 3].slice(0, LITE ? 3 : 4).forEach((i) => { const m = fish({ back: '#c8322c', belly: '#d8433a', head: '#5f7a4a', fin: '#a82a28', size: 1.7, long: 2.8 }), x = [-3.4, 3, -4.6, 3.8][i] * k; leaps(r, { at: g - 47, secs: 8.5, size: 0.9, wet: 0.09 }, m, [{ p: 0.03 + i * 0.1, d: 0.11, s: g - 25 + i * 3.4, lat: x, yaw: (i % 2 ? 1 : -1) * 0.5, high: 1.35, deep: 0.6, far: 3 }, { p: 0.48 + i * 0.11, d: 0.11, s: g - 9 + i * 3, lat: x * 0.9, yaw: (i % 2 ? 1 : -1) * 0.35, high: 1.5, deep: 0.6, far: 3 }]); });
}

function ringedSeal(r) {
  const g = r.stop, near = upright(), m = sealHead('#6a707c', '#c4c8cc', 1.55), S = g - 15, hole = new Bag(), ring = splash(r, 0.7); let lat = near ? -2.8 : -4.4;
  for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2 + 0.2, k = 1.5 + ((i * 0.37) % 1) * 0.5; hole.at(new THREE.CylinderGeometry(0.75, 0.8, 0.2, 5 + (i % 3)), i % 2 ? '#c4dcf4' : '#dcebfa', cos(a) * k, 0, sin(a) * k, { ry: i }); } const pan = hole.mesh(MAT.moving);
  once(r, { at: g - 48, secs: 10, hide: false }, [pan, m], (p, t, b) => { const want = Math.min(near ? -2.8 : -4.4, Math.abs(b.s - S) < 6 ? b.lat - 3.4 : 9); lat += (want - lat) * 0.05; const X = r.c(S) + lat, up = smooth(0.12, 0.2, p) * (1 - smooth(0.72, 0.8, p)); pan.position.set(X, 0.04 + sin(t * 1.1) * 0.03, -S); m.visible = up > 0; m.position.set(X, -0.75 + up * 1.05 + sin(t * 1.4) * 0.04, -S); m.rotation.set(-(1 - up) * 0.5, Math.atan2(X - r.c(b.s) - b.lat, b.s - S + 0.01) + sin(t * 0.9) * 0.25 * up, 0); ring(X, -S, (p - 0.12) / 0.14); });
}

function surfer(r) {
  const g = r.stop, up = upright(), S = g - 12, W = 6.4, b = new Bag(), face = (z) => 0.95 * Math.exp(-((z / 1.15) ** 2)), edge = (x) => Math.max(0, 1 - Math.abs(x / (W / 2)) ** 3); // the wave stays where it is, and the river runs through it
  const mat = new THREE.MeshLambertMaterial({ color: '#3fb4c4', emissive: '#1f6f80', emissiveIntensity: 0.35, side: THREE.DoubleSide }), geo = new THREE.PlaneGeometry(W, 5.4, 16, 18).rotateX(-PI / 2), foam = Array.from({ length: LITE ? 18 : 30 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.2, 6, 5), new THREE.MeshBasicMaterial({ color: '#ffffff' })); r.scene.add(m); return m; }), wave = new THREE.Mesh(geo, mat); r.scene.add(wave);
  const G = new THREE.Group(); b.at(new THREE.SphereGeometry(1, 12, 6), '#ffc23d', 0, 0.02, 0, { s: [0.3, 0.05, 1.05] }).box(0.06, 0.02, 1.7, '#d8433a', 0, 0.06, 0); const suit = '#23262e'; b.rod([-0.03, 0.08, -0.36], [0.08, 0.5, -0.26], 0.09, suit, 0.1, 6).rod([0.08, 0.5, -0.26], [0, 0.82, -0.02], 0.1, suit, 0.12, 6).rod([-0.03, 0.08, 0.4], [0.08, 0.48, 0.3], 0.09, suit, 0.1, 6).rod([0.08, 0.48, 0.3], [0, 0.82, 0.04], 0.1, suit, 0.12, 6).rod([0, 0.8, 0], [-0.08, 1.36, 0], 0.16, suit, 0.19, 8).rod([-0.08, 1.3, -0.14], [-0.02, 1.22, -0.78], 0.07, suit, 0.05, 5).rod([-0.08, 1.3, 0.14], [-0.02, 1.36, 0.78], 0.07, suit, 0.05, 5).ball(0.06, '#c89468', -0.02, 1.22, -0.84).ball(0.06, '#c89468', -0.02, 1.36, 0.84).box(0.38, 0.08, 0.42, '#2f9fb8', -0.06, 1.06, 0).ball(0.16, '#c89468', -0.1, 1.6, 0).ball(0.17, '#2a1e1a', -0.08, 1.67, 0.02, [1, 0.8, 1]);
  G.add(b.mesh(MAT.moving)); G.scale.setScalar(1.3); G.rotation.order = 'YXZ'; r.scene.add(G); let lat = up ? 3.6 : 6.6; const base = geo.attributes.position.array.slice();
  r.updates.push((t, cam, dt, c) => { const home = up ? 3.6 : 6.6, want = Math.max(home, Math.abs(c.s - S) < 9 ? c.lat + W / 2 + 1.6 : -9); lat += (Math.min(want, r.w(S) - 3) - lat) * Math.min(1, dt * 1.6); const x0 = r.c(S) + lat, a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const x = base[i * 3], z = base[i * 3 + 2]; a.setY(i, edge(x) * (face(z) + sin(z * 5 - t * 9) * 0.05 * Math.exp(-((z / 2) ** 2))) - 0.06 - (1 - edge(x)) * 0.2 - smooth(1.8, 2.7, Math.abs(z)) * 0.3); } a.needsUpdate = true; geo.computeVertexNormals(); wave.position.set(x0, 0.05, -S);
    foam.forEach((m, i) => { const q = (t * 1.3 + i * 0.37) % 1, x = (((i * 0.618) % 1) - 0.5) * W * 0.92; m.position.set(x0 + x, 0.05 + edge(x) * (0.85 * (1 - q * 0.8)) + sin(q * PI) * 0.22, -S + 0.35 + q * 1.7); m.scale.setScalar((1.2 - q * 0.8) * (0.7 + (i % 3) * 0.25)); });
    const go = sin(t * 1.15), x = go * W * 0.3, v = cos(t * 1.15); G.position.set(x0 + x, 0.12 + edge(x) * face(-0.75) + 0.12, -S - 0.8); G.rotation.set(-0.1, -v * 0.85, -v * 0.24); }); // carving from side to side, facing upstream
}

function goldLeaves(r) {
  const g = r.stop, n = few(260, 0.5), geo = new THREE.PlaneGeometry(0.3, 0.26), m = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), n), o = new THREE.Object3D(), k = new THREE.Color(); m.frustumCulled = false; for (let i = 0; i < n; i++) m.setColorAt(i, k.set(['#ffc83c', '#f0a824', '#ffdc70', '#d88a20'][i % 4]));
  once(r, { at: g - 50, secs: 10 }, [m], (p, t, b) => { for (let i = 0; i < n; i++) { const a = (i * 0.618) % 1, d = (i * 0.7549) % 1, e = (i * 0.5698) % 1, q = (p * 1.35 - a * 0.35) / 1, on = q > 0 && q < 1, s = b.s + 7 + d * 40, x = r.c(s) + 22 - q * 46, y = 1.2 + e * 7.5 + sin(q * 9 + i) * 1.5 + sin(q * PI) * 1.6; o.position.set(x, on ? y : -9, -s); o.rotation.set(t * (2 + e * 3) + i, t * (1.4 + a * 2), t * 2 + d * 6); o.scale.setScalar(0.8 + e * 0.7); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; });
}

function overTheStreet(r) {
  const g = r.stop, m = rowboat(), near = upright(), v = wake(4, 1.3), a = [g - 9, near ? -2.6 : -4.6], z = [g + 5.2, near ? 9 : 16]; v.position.z = 1.6; m.add(v); let lat = a[1];
  once(r, { at: g - 50, secs: 15, hide: false }, [m], (p, t, b, dt) => {
    const q = Math.min(1, p / 0.86), k = 1 - (1 - q) ** 1.5, s = mix(a[0], z[0], k), pull = 1 - smooth(0.7, 0.86, p); lat = mix(a[1], z[1], k);
    m.position.set(r.c(s) + lat, 0.02 + sin(t * 1.1) * 0.03, -s); m.rotation.set(0, -Math.atan2(z[1] - a[1], z[0] - a[0]) + heading(r, s), sin(t * 0.9) * 0.02); m.userData.row(t * 2.3, pull); v.visible = pull > 0.2; giveWay(b, dt, s, lat, 1.2, 1.4);
  });
}

function bridgeUp(r) {
  const g = r.stop, m = lakeShip(), deck = span(), up = BRIDGE.s - 106 + g, to = SHIP.to - 106 + g, from = SHIP.from - 106 + g, foam = wake(14, 7), birds = flock(r.scene, 6, { back: '#a4acb2', front: '#ffffff', tip: '#3a3c42', size: 1.15 }); foam.position.set(0, 0.07, -SHIP.long + 2); foam.rotation.y = PI; m.add(foam); birds.m.visible = true;
  once(r, { at: g - 51, secs: 17, hide: false }, [deck, m], (p, t, b, dt) => {
    const k = 1 - (1 - smooth(0, 1, p) * 0.35 - p * 0.65) ** 1.5, s = mix(from, to, k), x = r.c(s) + SHIP.lat; deck.position.set(r.c(up), mix(BRIDGE.low, BRIDGE.high, smooth(0, 0.2, p)), -up);
    m.position.set(x, sin(t * 0.6) * 0.03, -s); m.rotation.y = heading(r, s); foam.visible = p < 0.97; giveWay(b, dt, s, SHIP.lat, SHIP.half, SHIP.long);
    for (let i = 0; i < 6; i++) { const a = t * (0.5 + (i % 3) * 0.12) + i * 1.9; birds.put(i, x + cos(a) * (6 + i), 12 + (i % 3) * 2 + sin(t * 0.8 + i), -s + 14 + sin(a) * (7 + i), -a, 0.7 + sin(t * 7 + i * 2) * 0.6); } birds.done();
  });
}

export const SEVEN = { 'c7-1958': overTheStreet, 'c7-1962': kite, 'c7-1963': logs, 'c7-1967expo': hovercraft, 'c7-1967': takeOff, 'c7-1970': windows, 'c7-1973': otters, 'c7-1980': moose, 'c7-1982': geeseLand, 'c7-1988': bridgeUp, 'c7-1995': geeseRise, 'c7-1997': sled };
export const EIGHT = { today: turtles, 'c8-toronto': dragonBoat, 'c8-homes': raccoon, 'c8-windsor': laker, 'c8-chilcotin': sockeye, 'c8-iqaluit': ringedSeal, 'c8-calgary': surfer, 'c8-edmonton': goldLeaves };
