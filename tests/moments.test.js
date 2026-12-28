// @vitest-environment jsdom
/** One thing to notice on each stretch. */
import { test, expect, vi } from 'vitest';
import { THREE } from '../src/journey/view.js';
import { MOMENTS } from '../src/journey/moments.js';
import { STOPS } from '../src/data/stops.js';

HTMLCanvasElement.prototype.getContext = () => new Proxy({}, { get: () => vi.fn(() => ({ data: new Uint8ClampedArray(4), addColorStop() {} })), set: () => true }); // people are painted on a canvas, which jsdom does not have

test('every stretch after 1535 has one', () => {
  expect(new Set(Object.keys(MOMENTS))).toEqual(new Set(STOPS.filter((s) => s.reach !== '1535').map((s) => s.reach)));
});
test.each(Object.keys(MOMENTS))('%s runs from the start of the stretch to the stop without a broken position', (reach) => {
  const scene = new THREE.Scene(), up = [], r = { scene, updates: up, people: [], stop: 106, side: 1, c: () => 0, w: () => 13, height: (x) => (Math.abs(x) - 13) * 0.2, near: { net: new THREE.Group(), up: 0 }, first: new THREE.Group() }; scene.add(r.near.net, r.first);
  MOMENTS[reach](r); expect(up.length).toBeGreaterThan(0);
  for (const from of [4, 56, 94]) { const b = { s: from, lat: 0 }, cam = new THREE.Vector3(0, 5, -from + 10); for (let t = 0; t < 25; t += 0.1) { b.s = Math.min(108, b.s + 0.7); cam.z = 10 - b.s; for (const u of up) u(t, cam, 0.1, b); } }
  scene.traverse((o) => { for (const n of [...o.position.toArray(), ...o.scale.toArray(), o.rotation.x, o.rotation.y, o.rotation.z]) expect(Number.isFinite(n)).toBe(true); if (o.isInstancedMesh) expect([...o.instanceMatrix.array].every(Number.isFinite)).toBe(true); });
});
test('someone who joins a stretch near the stop sees no bird crossing the picture there', () => {
  for (const reach of ['1639', '1666', 'c3-1755', 'c3-1793']) {
    const scene = new THREE.Scene(), up = [], r = { scene, updates: up, people: [], stop: 106, side: 1, c: () => 0, w: () => 13, height: () => 0.4 }; MOMENTS[reach](r); const b = { s: 94, lat: 0, v: 7 }, cam = new THREE.Vector3(0, 5, -84);
    for (let t = 0; t < 3; t += 0.1) for (const u of up) u(t, cam, 0.1, b); expect(scene.children.some((m) => m.visible), reach).toBe(false);
  }
});
