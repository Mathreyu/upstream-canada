/**
 * One thing to notice on each stretch of chapter 6. The hard stops get something small and quiet. What each one rests on:
 * - 1914, harbour porpoises roll at the surface: they live close to shore along the coast of British Columbia: COSEWIC status report (search text). Not recorded in Burrard Inlet that July;
 * - 1915, a harbour tug passes: a working boat of any large port, drawn from general knowledge and not from a source about that day;
 * - 1916, an osprey takes a fish: it hovers at 10 to 30 m, then dives: Hinterland Who's Who, "Osprey"; the bird of Nova Scotia since 1994: Wikipedia, "Osprey". Not recorded at Pictou that evening;
 * - 1917, the ferry to Lévis comes through the ice: winter ferries built in 1910 linked Quebec and Lévis all year: Ville de Québec, "Traverse Québec-Lévis" (search text). How she looked is a choice;
 * - 1922, long-tailed ducks dive one after another and come up again: great numbers of them winter on Lake Ontario, and they dive for their food: Sea Duck Joint Venture, "Atlas of Sea Duck Key Habitat Sites", western Lake Ontario; Toronto Field Naturalists, winter ducks. Not recorded in the harbour that week;
 * - 1931, a beaver swims home with a branch: beavers live on woody stems in winter: Hinterland Who's Who, "Beaver". That one lived below Parliament that year is not recorded;
 * - 1939, an eider with ducklings: eiders nest on the islands of Nova Scotia's Atlantic coast in May and June: FACETS, 2023; Nova Scotia Department of Natural Resources (search text);
 * - 1941, a Canso flying boat passes over: the air force's flying boats were based at Dartmouth, across the harbour: Wikipedia, "RCAF Station Dartmouth" and "Consolidated PBY Catalina". No marks, no bombs;
 * - 1942, a cormorant comes up with a fish: cormorants live on the coast of British Columbia: Wikipedia, "Double-crested cormorant";
 * - 1945, children run along the quay with a flag: crowds waved Dutch flags: Legion Magazine (see chapters/6/holland.js);
 * - 1948, a humpback whale jumps: they feed off Newfoundland in summer, on capelin that come in to spawn: Wikipedia, "Humpback whale" and "Capelin". Not in this harbour, which is not a real one.
 * All distances are measured back from the stop, g.
 */
import { THREE, MAT } from './view.js';
import { Bag, mix, smooth } from './kit.js';
import { bird, fish, heading, leaps, once, puffs, sailBy, splash, upright, wake } from './moment-kit.js';
import { fisher } from './moments-4-5.js';
import { figure, flags, stand, steamer } from '../chapters/6/parts.js';

const { sin, cos, PI } = Math;

function porpoises(r) {
  const g = r.stop, up = upright(), one = () => { const b = new Bag(); b.ball(0.36, '#4a4e58', 0, 0, 0, [0.85, 0.9, 2.5]).ball(0.33, '#c4c8cc', 0, -0.09, -0.05, [0.85, 0.85, 2.3]).rod([0, 0, 0.7], [0, 0.03, 1.35], 0.17, '#44484f', 0.05, 7).quad([0, 0.02, 1.2], [-0.42, 0.05, 1.55], [0, 0.04, 1.42], [0.42, 0.05, 1.55], '#3a3d45').quad([0, 0.26, -0.12], [0, 0.62, 0.22], [0, 0.6, 0.27], [0, 0.26, 0.38], '#3a3d45'); return b.mesh(MAT.moving); };
  for (const i of [0, 1]) { const m = one(), x = (up ? -2.6 : -4.4) - i * 1.7; m.scale.setScalar(1.35); leaps(r, { at: g - 47, secs: 9, size: 0.7, wet: 0.09 }, m, [0, 1, 2].map((k) => ({ p: 0.02 + i * 0.07 + k * 0.29, d: 0.17, s: g - 24 + k * 10 + i * 1.5, lat: x - k * 0.5, yaw: 0.12, high: 0.24, deep: 0.75, far: 6.4 }))); }
}

function tug(r) {
  const g = r.stop, m = steamer({ len: 13, beam: 4, free: 1.5, sheer: 1.3, colour: '#23262e', boot: '#7a2f2a', line: '#d8a83a', deck: '#8a7050', house: [{ z0: -0.36, z1: 0.3, w: 2.3, h: 2, colour: '#9a4a34' }, { z0: -0.34, z1: -0.04, w: 1.9, h: 1.7, y: 2.1, colour: '#efe6d2' }], funnels: [{ z: 0.12, h: 4.2, r: 0.5, y: 1.9, colour: '#d8a83a' }], masts: [-0.52], mast: 6 }), smoke = puffs(r, '#6a6668');
  { const b = new Bag(); for (let i = 0; i < 9; i++) { const a = PI + (i / 8) * PI; b.at(new THREE.TorusGeometry(0.34, 0.15, 5, 8), '#2c2a2c', cos(a) * 1.5, 1.7, -5.2 + sin(a) * 1.1, { ry: a }); } m.add(b.mesh(MAT.moving)); }
  sailBy(r, m, { at: g - 49, secs: 15, from: g + 12, lat: upright() ? -7.4 : -9, half: 2.1, long: 6.5 }, (p, t, s, b) => smoke(m.position.x, 7.6, m.position.z, t, -1, m.visible && p < 1 && s > b.s - 22));
  r.updates.push((t) => { if (!m.visible) smoke(0, 0, 0, t, 0, false); });
}

function osprey(r) {
  const g = r.stop, m = bird({ size: 1.45, wing: ['#6a5240', '#3c3028'], span: 1.75, chord: 0.62 }, (b) => b.ball(0.22, '#f4f1ea', 0, -0.03, 0, [0.85, 0.85, 2]).ball(0.21, '#5a4636', 0, 0.05, 0.05, [0.85, 0.75, 2]).ball(0.14, '#f7f4ee', 0, 0.09, -0.48, [0.9, 0.85, 1.2]).box(0.3, 0.05, 0.14, '#4a382c', 0, 0.09, -0.48).at(new THREE.ConeGeometry(0.045, 0.14, 5), '#2a2a30', 0, 0.06, -0.68, { rx: -PI / 2 - 0.3 }).quad([-0.1, 0.02, 0.35], [0.1, 0.02, 0.35], [0.24, 0.03, 0.86], [-0.24, 0.03, 0.86], '#8a7460').rod([0.07, -0.14, 0.05], [0.05, -0.4, 0], 0.035, '#c8c4b8').rod([-0.07, -0.14, 0.05], [-0.05, -0.4, 0], 0.035, '#c8c4b8'));
  fisher(r, m, { at: g - 50, secs: 9.5, s0: g - 12, lat: upright() ? -2.6 : -5, from: -10, hover: true });
}

function ferry(r) {
  const g = r.stop, m = steamer({ len: 24, beam: 5.6, free: 2.1, sheer: 0.9, colour: '#2a2c34', boot: '#7a2f2a', line: '#e8dcc4', house: [{ z0: -0.6, z1: 0.62, w: 4.2, h: 2.4 }, { z0: -0.46, z1: -0.24, w: 2.4, h: 1.8, y: 2.5, colour: '#f2ead8' }], funnels: [{ z: 0.02, h: 5.6, r: 0.75, y: 2.4, colour: '#23242a' }], masts: [-0.72], mast: 6, ports: 8, lit: true }), smoke = puffs(r, '#6f6678');
  sailBy(r, m, { at: g - 50, secs: 17, from: g + 24, lat: upright() ? -9.4 : -10.6, half: 2.8, long: 12, bob: 0.02 }, (p, t, s, b) => { m.position.y -= 0.1; smoke(m.position.x, 10.4, m.position.z, t, -1, m.visible && p < 1 && s > b.s - 24); });
  r.updates.push((t) => { if (!m.visible) smoke(0, 0, 0, t, 0, false); });
}

/** Drakes in winter: white and dark brown, with a long thin tail. They cross in a loose group, dive in turn and come up a little further on. */
function longTails(r) {
  const g = r.stop, near = upright(), one = (i) => { const b = new Bag(), w = '#f4f1ea', d = '#4a342a'; b.ball(0.3, w, 0, 0.07, 0.04, [0.9, 0.72, 1.6]).ball(0.27, d, 0, 0.12, -0.24, [0.95, 0.76, 0.95]).box(0.2, 0.06, 0.72, d, 0, 0.27, 0.12).rod([0, 0.16, -0.38], [0, 0.44, -0.44], 0.11, w, 0.1).ball(0.165, w, 0, 0.52, -0.5, [0.9, 0.95, 1.15]).ball(0.08, '#6a4a3a', 0.1, 0.48, -0.44, [0.6, 1.1, 1.1]).ball(0.08, '#6a4a3a', -0.1, 0.48, -0.44, [0.6, 1.1, 1.1]).at(new THREE.ConeGeometry(0.06, 0.2, 5), '#d88a94', 0, 0.49, -0.74, { rx: -PI / 2 }).ball(0.022, '#1a1614', 0.12, 0.57, -0.58).ball(0.022, '#1a1614', -0.12, 0.57, -0.58); if (i % 3 !== 2) b.rod([0, 0.13, 0.44], [0, 0.42, 1.12], 0.04, d, 0.014, 4); const m = b.mesh(MAT.moving); m.scale.setScalar(1.5); return m; };
  const n = 7, all = Array.from({ length: n }, (_, i) => one(i)), rings = all.map(() => splash(r, 0.55)), at = all.map(() => null);
  once(r, { at: g - 48, secs: 13, hide: false }, all, (p, t, b) => all.forEach((m, i) => {
    const s = g - 24 + p * 9 + i * 1.9, want = (near ? -3.3 : -5.8) - (i % 3) * (near ? 1.3 : 1.9), lat = Math.abs(s - b.s) < 5 ? Math.min(want, b.lat - 2.8) : want; at[i] = at[i] === null ? lat : at[i] + (lat - at[i]) * 0.06;
    const q = p * 2.3 - 0.35 - i * 0.075, u = q - Math.floor(q), under = q > 0 && q < 2 ? smooth(0, 0.07, u) * (1 - smooth(0.4, 0.47, u)) : 0, X = r.c(s) + at[i];
    m.visible = under < 0.97; m.position.set(X, 0.03 + sin(t * 2 + i) * 0.03 - under * 1.3, -s); m.rotation.set(u < 0.4 ? -under * 1.2 : under * 0.5, heading(r, s) - 0.35 + sin(i * 5) * 0.2, 0, 'YXZ'); rings[i](X, -s - 0.4, q > 0 && q < 2 ? (u < 0.4 ? u / 0.16 : (u - 0.41) / 0.16) : 0);
  }));
}

function beaver(r) {
  const g = r.stop, near = upright(), G = new THREE.Group(), b = new Bag(), c = '#6a4228'; b.ball(0.36, c, 0, 0, 0, [0.92, 0.62, 1.55]).ball(0.24, '#7a5032', 0, 0.16, -0.62, [0.95, 0.85, 1.15]).ball(0.08, '#241a18', 0, 0.17, -0.89).ball(0.065, '#4a2e1e', 0.16, 0.34, -0.52).ball(0.065, '#4a2e1e', -0.16, 0.34, -0.52).ball(0.028, '#0e0e10', 0.13, 0.26, -0.8).ball(0.028, '#0e0e10', -0.13, 0.26, -0.8);
  b.rod([-0.9, 0.09, -0.82], [1.5, 0.13, -0.55], 0.055, '#8a6a48', 0.035, 5); for (let i = 0; i < 9; i++) b.ball(0.15, i % 2 ? '#d8a03a' : '#8fa84a', 0.7 + (i % 5) * 0.22, 0.18 + (i % 3) * 0.12, -0.72 + (i % 4) * 0.12, [1.3, 0.4, 1]);
  const tail = new THREE.Group(); tail.add(new Bag().ball(0.24, '#2c2624', 0, 0, 0.42, [0.8, 0.22, 1.9]).mesh(MAT.moving)); tail.position.set(0, 0.02, 0.5); const v = wake(5, 1.4); G.add(b.mesh(MAT.moving), tail, v); G.scale.setScalar(1.35); const hit = splash(r, 1.5);
  once(r, { at: g - 48, secs: 11 }, [G], (p, t) => {
    const q = Math.min(1, p / 0.62), s = g - 24 + q * 19, lat = (near ? -2.4 : -4.4) - q * 1.6, d = smooth(0.66, 0.8, p), slap = smooth(0.56, 0.62, p) - smooth(0.62, 0.65, p) * 1.5; G.position.set(r.c(s) + lat, 0.04 + sin(t * 2.6) * 0.02 - d * 1.5, -s); G.rotation.set(-d * 1.1, heading(r, s) + 0.18, 0, 'YXZ'); tail.rotation.x = slap * 1.15; v.visible = p < 0.6;
    hit(r.c(s) + lat, -s + 1, (p - 0.645) / 0.13);
  });
}

function eiders(r) {
  const g = r.stop, near = upright(), hen = new Bag(), c = '#7a5638'; hen.ball(0.32, c, 0, 0.06, 0, [0.95, 0.72, 1.75]).ball(0.17, '#8a6444', 0, 0.42, -0.5, [0.85, 0.9, 1.25]).rod([0, 0.1, -0.4], [0, 0.36, -0.48], 0.13, c, 0.11).at(new THREE.ConeGeometry(0.075, 0.3, 5), '#5a5a54', 0, 0.38, -0.78, { rx: -PI / 2 - 0.2 }); for (let i = 0; i < 12; i++) hen.box(0.2, 0.03, 0.04, '#4a3424', ((i % 3) - 1) * 0.17, 0.27 - Math.abs((i % 3) - 1) * 0.05, -0.25 + Math.floor(i / 3) * 0.17);
  const chick = () => { const b = new Bag(); b.ball(0.14, '#5a4434', 0, 0.05, 0, [0.95, 0.8, 1.3]).ball(0.09, '#6a5240', 0, 0.2, -0.13).ball(0.045, '#c8b494', 0, 0.17, -0.2).at(new THREE.ConeGeometry(0.03, 0.09, 4), '#3a3a3a', 0, 0.19, -0.26, { rx: -PI / 2 }); return b.mesh(MAT.moving); }, all = [hen.mesh(MAT.moving), ...Array.from({ length: 6 }, chick)]; for (const m of all) m.scale.setScalar(1.6);
  once(r, { at: g - 48, secs: 13, hide: false }, all, (p, t, b) => all.forEach((m, i) => { const back = i ? 1.3 + i * 0.72 : 0, q = p * 15 - back, s = g - 15 + q * 0.62 + (i ? sin(t * 1.3 + i) * 0.14 : 0), lat = Math.min((near ? -5.4 : -9.5) + q * (near ? 0.42 : 0.72), Math.abs(s - b.s) < 4 ? b.lat - 2.4 : 9); m.position.x += (r.c(s) + lat - m.position.x) * (m.userData.on ? 0.15 : 1); m.userData.on = true; m.position.y = 0.05 + sin(t * 1.7 - i * 0.6) * 0.05; m.position.z = -s; m.rotation.y = -0.86 + (i ? sin(t * 2.3 + i * 2) * 0.25 : 0); }));
}

function flyingBoat(r) {
  const g = r.stop, up = upright(), G = new THREE.Group(), b = new Bag(), top = '#8f9ba2', low = '#e4e8ea', n = 12;
  const ring = (i) => { const t = i / n, w = 0.95 * Math.min(1, 0.45 + t * 3) * (1 - smooth(0.5, 1, t) * 0.82), y0 = -0.95 + smooth(0.45, 1, t) * 1.5 + (1 - smooth(0, 0.16, t)) * 0.7, y1 = 0.75 - (1 - smooth(0, 0.14, t)) * 0.45 + smooth(0.6, 1, t) * 0.25, z = -5.4 + t * 13; return [[0, y0, z], [w, y0 + 0.45, z], [w, y1 - 0.3, z], [0, y1, z], [-w, y1 - 0.3, z], [-w, y0 + 0.45, z]]; };
  for (let i = 0; i < n; i++) { const A = ring(i), C = ring(i + 1); for (let k = 0; k < 6; k++) b.quad(A[k], C[k], C[(k + 1) % 6], A[(k + 1) % 6], k === 2 || k === 3 ? top : low); } { const A = ring(0); b.quad(A[0], A[1], A[2], A[3], low).quad(A[0], A[3], A[4], A[5], low); }
  b.box(0.7, 1.15, 2.4, top, 0, 0.6, -0.6).box(17, 0.24, 2.5, top, 0, 1.75, -0.5).box(16.8, 0.05, 2.45, low, 0, 1.7, -0.5).box(5.4, 0.14, 1.5, top, 0, 1.85, 6.6).box(0.16, 2.6, 1.8, top, 0, 0.6, 6.7).box(1.3, 0.45, 1, '#3f5668', 0, 0.42, -3.4); for (const q of [-1, 1]) { b.rod([q * 2.1, 1.85, -2.7], [q * 2.1, 1.85, -0.2], 0.55, '#6f7a82', 0.42, 9).rod([q * 0.9, 0.1, -0.5], [q * 4, 1.72, -0.5], 0.07, '#8f9ba2', 0.07, 4).ball(0.5, '#9cc0d0', q * 0.75, 0.3, 2.4, [0.8, 0.8, 1.5]).box(0.3, 0.35, 1.5, low, q * 8.4, 1.45, -0.5); }
  G.add(b.mesh(MAT.moving)); const props = [-1, 1].map((q) => { const m = new Bag().box(2.9, 0.16, 0.05, '#23262e', 0, -0.08, 0).box(0.16, 2.9, 0.05, '#23262e', 0, -1.45, 0).ball(0.18, '#2c3038', 0, 0, 0).mesh(MAT.moving); m.position.set(q * 2.1, 1.85, -2.85); G.add(m); return m; }); G.scale.setScalar(0.78); G.rotation.order = 'YXZ';
  once(r, { at: g - 49, secs: 8.5 }, [G], (p, t) => { const s = g + 72 - p * 142, x = r.c(g) + mix(-26, up ? -3 : -6, smooth(0, 0.55, p)); G.position.set(x, mix(17, 10.5, smooth(0, 0.5, p)) + smooth(0.55, 1, p) * 5, -s); G.rotation.set(-0.03 + smooth(0.5, 0.9, p) * 0.12, PI - 0.24 * (1 - smooth(0.2, 0.6, p)), 0.16 * (1 - smooth(0.15, 0.6, p))); for (const m of props) m.rotation.z = t * 31; });
}

function cormorant(r) {
  const g = r.stop, near = upright(), G = new THREE.Group(), b = new Bag(), c = '#262a30'; b.ball(0.27, c, 0, -0.04, 0, [0.9, 0.62, 2]).rod([0, 0, -0.42], [0, 0.42, -0.6], 0.1, c, 0.075, 7).rod([0, 0.42, -0.6], [0, 0.66, -0.58], 0.075, c, 0.07, 7).ball(0.1, c, 0, 0.7, -0.64, [0.85, 0.85, 1.3]).ball(0.075, '#f0922c', 0, 0.65, -0.71).rod([0, 0.7, -0.74], [0, 0.78, -1.04], 0.03, '#c8b48a', 0.014, 4).quad([-0.07, 0.02, 0.45], [0.07, 0.02, 0.45], [0.12, 0.02, 0.95], [-0.12, 0.02, 0.95], '#1c1f24');
  const f = fish({ back: '#8fa3b0', belly: '#eef2f4', size: 0.75 }); f.position.set(0, 0.8, -1.02); f.rotation.y = PI / 2; G.add(b.mesh(MAT.moving), f); G.scale.setScalar(1.75); const ring = splash(r, 0.8), x = near ? -2.8 : -4.8;
  once(r, { at: g - 47, secs: 12 }, [G], (p, t) => { const s = g - 18 + p * 9, X = r.c(s) + x, up = smooth(0.02, 0.09, p) * (1 - smooth(0.86, 0.93, p)), gulp = smooth(0.36, 0.44, p); G.position.set(X, 0.03 - (1 - up) * 1.7 + sin(t * 1.6) * 0.03, -s); G.rotation.set(p > 0.8 ? -(1 - up) * 0.9 : sin(gulp * PI) * 0.35, heading(r, s) - 0.75, 0, 'YXZ'); f.visible = p < 0.42; f.rotation.set(sin(t * 16) * 0.35, PI / 2, -gulp * 1.4); ring(X, -s, p < 0.5 ? (p - 0.03) / 0.14 : (p - 0.88) / 0.11); });
}

function runners(r) {
  const g = r.stop, up = upright(), end = g + (up ? 32 : 1), far = up ? 17 : 34, TOP = 1.5, kids = [{ skin: '#e6b894', hair: '#c8a060', top: '#c0453a', low: '#33405c', legs: 'shorts', up: true }, { skin: '#e0ac84', hair: '#8a5a34', top: '#e8d8b8', low: '#4a6a9a', legs: 'skirt', style: 'long', up: true }, { skin: '#e6b894', hair: '#4a3426', top: '#f08a24', low: '#4a4a52', legs: 'shorts' }].map((k, i) => ({ i, m: stand({ r, scene: r.scene }, [0, TOP, 0], figure(k), [1.5, 1.4, 1.2][i]) })), cloth = flags({ r, scene: r.scene })('dutch', 0, 0, 0, up ? 2.7 : 1.1, up ? 1.8 : 0.72, 0), pole = new Bag().rod([0, 0, 0], [0, up ? 2.8 : 1.5, 0], 0.03, '#e8d8b0', 0.03, 4).mesh(MAT.moving); r.scene.add(pole);
  once(r, { at: g - 51, secs: 9, hide: false }, [], (p, t) => kids.forEach(({ i, m }) => { const q = smooth(0, 1, Math.min(1, p * 1.12 - i * 0.03)) * 0.4 + Math.min(1, p * 1.12) * 0.6, s = end - far * (1 - q) - i * 1.7, run = q < 0.97, off = 1.1 + (i % 2) * 0.7, x = r.c(s) - r.w(s) - off; m.position.x = x; m.position.z = -s; m.userData.y = TOP + m.geometry.parameters.height / 2 - 0.05 + Math.abs(sin(t * (run ? 9 : 5) + i * 1.3)) * (run ? 0.2 : 0.26); m.rotation.z = run ? sin(t * 9 + i) * 0.09 : 0; if (!i) { const y = m.userData.y + 0.45; pole.position.set(x + 0.34, y, -s + 0.05); cloth.position.set(x + 0.36, y + (up ? 1.9 : 1.12), -s + 0.05); } }));
}

function humpback(r) {
  const g = r.stop, up = upright(), b = new Bag(), k = '#2c323c', w = '#dfe4e6', n = 10; b.ball(0.95, k, 0, 0.05, 0, [0.95, 0.95, 2.7]).ball(0.9, w, 0, -0.14, -0.75, [0.9, 0.86, 2]).ball(0.72, k, 0, 0.12, -1.95, [0.95, 0.72, 1.55]).rod([0, 0.02, 1.9], [0, 0.1, 4], 0.55, k, 0.16, 9).quad([0, 0.1, 3.6], [-1.7, 0.2, 4.7], [0, 0.14, 4.3], [1.7, 0.2, 4.7], k).quad([0, 0.85, 0.9], [0, 1.2, 1.45], [0, 1.1, 1.6], [0, 0.6, 1.75], k);
  for (let i = 0; i < n; i++) { const a = -0.95 + (i / (n - 1)) * 1.9; b.rod([sin(a) * 0.84, -0.14 - cos(a) * 0.74, -1.9], [sin(a) * 0.8, -0.16 - cos(a) * 0.74, 0.3], 0.025, '#7f8890', 0.02, 3); } for (const q of [-1, 1]) b.quad([q * 0.75, -0.2, -0.95], [q * 2.9, -0.75, 0.35], [q * 2.7, -0.75, 0.75], [q * 0.8, -0.2, -0.2], w).quad([q * 0.8, -0.2, -0.2], [q * 2.7, -0.73, 0.75], [q * 2.9, -0.73, 0.35], [q * 0.75, -0.18, -0.95], k).ball(0.06, '#0e1014', q * 0.72, 0, -1.7); for (let i = 0; i < 7; i++) b.ball(0.06, '#4a525c', sin(i * 2.4) * 0.35, 0.56, -2.2 - (i % 4) * 0.2);
  const m = b.mesh(MAT.moving); leaps(r, { at: g - 47, secs: 10, size: 3.4, wet: 0.2 }, m, [{ p: 0.03, d: 0.24, s: g - 6, lat: up ? -3.4 : -7, yaw: -0.9, high: 0.7, deep: 2.4, far: 9 }, { p: 0.36, d: 0.27, s: g + 9, lat: up ? -3 : -6.4, yaw: -1.15, high: 3.7, deep: 3.4, far: 6, roll: 1.5 }]);
}

export const SIX = { 'c6-1914': porpoises, 'c6-1915': tug, 'c6-1916': osprey, 'c6-1917': ferry, 'c6-1922': longTails, 'c6-1931': beaver, 'c6-1939': eiders, 'c6-1941': flyingBoat, 'c6-1942': cormorant, 'c6-1945': runners, 'c6-1948': humpback };
