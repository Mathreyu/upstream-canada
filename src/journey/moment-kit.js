/** What the things to notice on the way are made of: birds, animals, splashes, and boats that pass. See moments.js. */
import { THREE, MAT, LITE } from './view.js';
import { Bag, dark, mix, smooth } from './kit.js';

const { sin, cos, PI } = Math;

/** A bird with two wings that beat. wing: [colour near the body, colour at the tip], span: the length of one wing. */
export function bird({ size = 1, wing, span = 1, chord = 0.5 }, draw) {
  const g = new THREE.Group(), b = new Bag(); draw(b); g.add(b.mesh(MAT.moving));
  const wings = [-1, 1].map((q) => {
    const h = new THREE.Group(), w = new Bag();
    w.quad([0, 0, -chord * 0.6], [q * span * 0.55, 0.06, -chord * 0.5], [q * span * 0.55, 0.06, chord * 0.45], [0, 0, chord * 0.6], wing[0]).quad([q * span * 0.55, 0.06, -chord * 0.5], [q * span, 0, chord * 0.1], [q * span * 0.95, 0, chord * 0.45], [q * span * 0.55, 0.06, chord * 0.45], wing[1]);
    h.add(w.mesh(MAT.moving)); g.add(h); return h;
  });
  g.scale.setScalar(size);
  /** a: how far the wings are up. open: 0 is folded against the body. */
  g.userData.beat = (a, open = 1) => wings.forEach((h, i) => { const q = i ? 1 : -1; h.visible = open > 0.05; h.scale.set(open, 1, 1); h.rotation.z = a * q; });
  return g;
}

/** Many small birds in one mesh. The wings beat because the whole bird is stretched up and down. put(i, x, y, z, yaw, a) */
export function flock(scene, n, { back, front, tip, size }) {
  const b = new Bag(); b.ball(0.13, back, 0, 0, 0, [0.9, 0.9, 2.4]).ball(0.1, front, 0, -0.03, -0.26, [0.9, 0.8, 1.2]).quad([-0.05, 0, 0.2], [0.05, 0, 0.2], [0.09, 0, 0.6], [-0.09, 0, 0.6], back);
  for (const q of [-1, 1]) b.quad([0, 0, -0.16], [q * 0.4, 0.3, -0.18], [q * 0.4, 0.3, 0.1], [0, 0, 0.16], back).quad([q * 0.4, 0.3, -0.18], [q * 0.85, 0.42, 0.1], [q * 0.8, 0.42, 0.22], [q * 0.4, 0.3, 0.1], tip);
  const m = new THREE.InstancedMesh(b.mesh().geometry, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }), n), o = new THREE.Object3D(); m.frustumCulled = false; m.visible = false; scene.add(m);
  return { m, put(i, x, y, z, yaw, a) { o.position.set(x, y, z); o.rotation.set(0, yaw, 0); o.scale.set(size, size * (Math.abs(a) < 0.2 ? 0.2 : a), size); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }, done() { m.instanceMatrix.needsUpdate = true; } };
}

/** How far an event is, 0 to 1. It starts when the canoe passes s = at, takes secs, and goes faster when the canoe does. Someone who joins the stretch later does not see it. */
export function pace(at, secs) { let p = 0, late; return (dt, b) => { late ??= b.s > at + 12; if (late) return 1; if (b.s >= at && p < 1) p = Math.min(1, p + (dt / secs) * Math.max(1, (b.v ?? 0) / 7.2)); return p; }; }
/** Upright phones show less of the sides, so things come closer to the middle there. */
export const upright = () => innerWidth < innerHeight;

/** Runs once. step gets how far it is, 0 to 1, and the clock. */
export function once(r, { at, secs, hide = true }, things, step) {
  const go = pace(at, secs); for (const m of things) r.scene.add(m);
  r.updates.push((t, cam, dt, b) => { const p = go(dt, b); for (const m of things) m.visible = !(hide && p >= 1); if (p < 1 || !hide) step(p, t, b, dt); });
}

/** The direction of the river at s, as a turn for something that faces upstream. */
export const heading = (r, s) => -Math.atan2(r.c(s + 2) - r.c(s - 2), 4);
/** A place on a bank: off is the distance from the water's edge. */
export const bank = (r, side, s, off) => { const x = r.c(s) + side * (r.w(s) + off); return [x, Math.max(0, r.height(x, s)), -s]; };

/** A white ring on the water, and drops. show(x, z, q): q is 0 when it starts and 1 when it is over. */
export function splash(r, size = 1) {
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 22).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false })), b = new Bag(), n = Math.round(9 + size * 7);
  for (let i = 0; i < n; i++) { const a = i * 2.4, k = 0.35 + ((i * 0.37) % 1) * 0.65; b.ball((0.09 + (i % 3) * 0.035) / Math.max(1, size * 0.75), '#f4fbff', cos(a) * k, ((i * 0.618) % 1) * 0.9, sin(a) * k); }
  const drops = b.mesh(new THREE.MeshBasicMaterial({ color: '#ffffff' })); drops.castShadow = false; for (const m of [ring, drops]) { m.visible = false; r.scene.add(m); }
  return (x, z, q) => {
    ring.visible = q > 0 && q < 1; drops.visible = q > 0 && q < 0.6; if (!ring.visible) return; const k = size * (0.4 + q * 2);
    ring.position.set(x, 0.1, z); ring.scale.set(k, 1, k); ring.material.opacity = 0.75 * (1 - q); const d = q / 0.6; drops.position.set(x, size * 3.4 * d * (1 - d) - 0.1, z); drops.scale.set(size * (0.5 + d), size * (1 - d * 0.4), size * (0.5 + d));
  };
}

/**
 * Something that leaves the water in arcs: a fish that jumps, a whale that rolls. It faces -z. hops: { p: when it starts, d: how long, s, lat, yaw, high, deep, far, roll }.
 * high: how far its middle rises above the water. deep: how far below it starts. far: the length of the arc.
 */
export function leaps(r, { at, secs, size = 1, wet = 0.13 }, m, hops) {
  m.rotation.order = 'YXZ'; const out = splash(r, size * 0.6), back = splash(r, size);
  once(r, { at, secs }, [m], (p) => {
    const h = hops.findLast((e) => p >= e.p) ?? hops[0], q = (p - h.p) / h.d, k = h.deep / (h.high + h.deep), q0 = (1 - Math.sqrt(1 - k)) / 2, at2 = (u) => [r.c(h.s) + h.lat - sin(h.yaw) * (u - 0.5) * h.far, -h.s - cos(h.yaw) * (u - 0.5) * h.far];
    m.visible = q > 0 && q < 1; const [x, z] = at2(q); m.position.set(x, (h.high + h.deep) * 4 * q * (1 - q) - h.deep, z); m.rotation.set(Math.atan2((h.high + h.deep) * 4 * (1 - 2 * q), h.far), h.yaw, (h.roll ?? 0) * smooth(q0, 0.8, q));
    out(...at2(q0), (p - h.p - q0 * h.d) / wet); back(...at2(1 - q0), (p - h.p - (1 - q0) * h.d) / wet);
  });
}

/** A fish, facing -z. */
export function fish({ back, belly, size = 1, long = 2.6, fin = back, head }) {
  const b = new Bag(); b.ball(0.2, belly, 0, 0, 0, [0.62, 1, long]).ball(0.185, back, 0, 0.05, 0.02, [0.62, 0.95, long]).quad([0, 0, long * 0.17], [0, 0.3, long * 0.17 + 0.36], [0, 0, long * 0.17 + 0.24], [0, -0.3, long * 0.17 + 0.36], fin).quad([0, 0.14, -0.08], [0, 0.34, 0.12], [0, 0.3, 0.2], [0, 0.14, 0.22], fin);
  if (head) b.ball(0.17, head, 0, 0.01, -long * 0.13, [0.66, 0.95, 1.3]); for (const q of [-1, 1]) b.ball(0.03, '#15181c', q * 0.1, 0.05, -long * 0.15); const m = b.mesh(MAT.moving); m.scale.setScalar(size); return m;
}

/** An animal on four legs, facing -z. l: length, leg: length of the legs, w: half its width. draw adds the rest. userData.walk(a, k): a moves on as it walks, k is how far the legs swing. */
export function beast({ l, leg, w, colour, foot = dark(colour, 0.6), thick = 0.2 }, draw) {
  const g = new THREE.Group(), b = new Bag(), y = leg + w * 0.75; b.ball(w, colour, 0, y, 0, [0.86, 0.95, l / w / 2]); draw(b, y); g.add(b.mesh(MAT.moving));
  const legs = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([q, f]) => { const m = new Bag().rod([0, 0, 0], [0, -leg - w * 0.3, 0], w * thick * 1.4, foot, w * thick, 5).mesh(MAT.moving); m.position.set(q * w * 0.5, leg + w * 0.3, f * l * 0.32); g.add(m); return m; });
  g.userData.walk = (a, k = 0.6) => legs.forEach((m, i) => { m.rotation.x = sin(a + (i === 0 || i === 3 ? 0 : PI)) * k; }); return g;
}

/** The head of a seal: it looks along -z. */
export function sealHead(colour, spot, size = 1) {
  const b = new Bag(); b.ball(0.3, colour, 0, 0, 0, [0.95, 1, 1.1]).ball(0.17, dark(colour, 1.12), 0, -0.05, -0.27, [1.1, 0.8, 1]).ball(0.05, '#15161a', 0, 0.01, -0.44).ball(0.34, colour, 0, -0.36, 0.12, [1, 1, 1.2]);
  for (const q of [-1, 1]) { b.ball(0.06, '#0e0f12', q * 0.15, 0.08, -0.22); for (let i = 0; i < 3; i++) b.rod([q * 0.1, -0.05 - i * 0.03, -0.36], [q * 0.34, -0.08 - i * 0.05, -0.38], 0.009, '#e8e4da', 0.006, 3); }
  for (let i = 0; i < 14; i++) { const a = i * 2.4, h = 0.25 - i * 0.045; b.ball(0.035, spot, cos(a) * Math.sqrt(Math.max(0, 0.085 - h * h * 0.9)), h, Math.abs(sin(a)) * 0.27); } const m = b.mesh(MAT.moving); m.scale.setScalar(size); return m;
}

/** Two pale lines on the water behind something that swims. Add it to the thing itself. */
export function wake(long = 4, wide = 1.1) {
  const g = new THREE.BufferGeometry(), p = []; for (const q of [-1, 1]) p.push(q * 0.12, 0, 0, q * wide, 0, long, q * (wide - 0.16), 0, long, q * 0.12, 0, 0, q * (wide - 0.16), 0, long, q * 0.04, 0, 0.2); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide })); m.position.y = 0.07; return m;
}

/** Smoke or steam in round puffs. move(x, y, z, t, back): back is how fast it trails behind. */
export function puffs(r, colour, n = LITE ? 4 : 7, size = 1) {
  const all = Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 6), new THREE.MeshLambertMaterial({ color: colour, transparent: true, depthWrite: false })); r.scene.add(m); return m; });
  return (x, y, z, t, back, on = true) => all.forEach((m, i) => { const q = (t * 0.32 + i / n) % 1; m.visible = on; m.position.set(x + sin(i * 2 + t * 0.6) * q * 0.8, y + q * 3.6 * size, z + back * q * 7); m.scale.setScalar(size * (0.6 + q * 2.4)); m.material.opacity = 0.5 * (1 - q); });
}

/** The canoe gives way to something large: it is moved aside, gently, while the two are next to each other. half: half its width, long: half its length. */
export function giveWay(b, dt, s, lat, half, long) { if (Math.abs(b.s - s) > long + 4) return; const side = b.lat < lat ? -1 : 1, edge = lat + side * (half + 1.1); if ((b.lat - edge) * side < 0) b.lat += (edge - b.lat) * Math.min(1, dt * 3); }

/** A boat that comes down the river past the visitor. from, to: along the river. It goes on until it is behind. */
export function sailBy(r, m, { at, secs, from, to = from - 110, lat, half = 1, long = 4, bob = 0.04 }, more) {
  once(r, { at, secs }, [m], (p, t, b, dt) => { const s = mix(from, to, p); m.position.set(r.c(s) + lat, sin(t * 1.1) * bob, -s); m.rotation.set(0, PI + heading(r, s), sin(t * 0.8) * 0.012); m.visible = s > b.s - 30; giveWay(b, dt, s, lat, half, long); more?.(p, t, s, b); });
}
