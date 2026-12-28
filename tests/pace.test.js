/** Drawing speed: less detail on slow devices, full detail where the phone itself limits the speed. */
import { test, expect } from 'vitest';
import { calmEnough, makePace } from '../src/journey/pace.js';

const run = (p, frames, ms) => { for (let i = 0; i < frames; i++) p.feed(typeof ms === 'function' ? ms(p.level, i) : ms); return p.level; };

test('a fast device keeps the full detail, also after one long pause or a few slow frames', () => {
  const p = makePace(); expect(run(p, 600, 16.7)).toBe(0); p.feed(5000); p.feed(-3); p.feed(NaN); expect(run(p, 20, 60)).toBe(0); expect(run(p, 300, 16.7)).toBe(0);
});
test('a slow device steps down until it keeps up, and stays there', () => {
  const p = makePace(); expect(run(p, 1500, (l) => [70, 45, 24, 18][l])).toBe(2);
});
test('a very slow device gets the least detail', () => { const p = makePace(); expect(run(p, 1500, (l) => [160, 130, 110, 90][l])).toBe(3); });
test('a phone that holds every page at 30 a second gets its full detail back, and keeps it', () => {
  const p = makePace(); expect(run(p, 400, 33.3)).toBe(0); expect(run(p, 3000, 33.3)).toBe(0);
});
test('it still steps down later if that phone really becomes slow', () => { const p = makePace(); run(p, 600, 33.3); expect(run(p, 400, (l) => (l ? 35 : 60))).toBe(1); });
test('half speed only on phones, at a stop, once the view has come to rest', () => {
  expect(calmEnough({ lite: true, phase: 'stop', since: 3000 })).toBe(true);
  for (const x of [{ lite: false }, { phase: 'travel' }, { phase: 'ask' }, { phase: 'mist' }, { since: 1000 }]) expect(calmEnough({ lite: true, phase: 'stop', since: 3000, ...x })).toBe(false);
});
