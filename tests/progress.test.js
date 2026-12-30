/** The saved trip: what is kept, and what is ignored. */
import { test, expect } from 'vitest';
import { STOPS } from '../src/data/stops.js';
import { KEY, clear, empty, furthest, load, pack, parse, save } from '../src/journey/progress.js';

const memory = (at = {}) => ({ at, getItem: (k) => at[k] ?? null, setItem: (k, v) => { at[k] = String(v); }, removeItem: (k) => { delete at[k]; } });
const trip = () => ({ route: 'short', ended: false, reach: 'c4-1867', stickers: new Set(['1535', '1666']), tiles: new Map([['1535', new Set(['Coda', 'Canisa'])]]), guesses: new Map([['1535', 1], ['1639', null], ['1666', 5000]]) });

test('a trip is saved under one key and comes back the same', () => {
  const m = memory(), store = () => m; save(trip(), STOPS, store);
  expect(Object.keys(m.at)).toEqual([KEY]); expect(KEY).toBe('upstream-trip'); expect(JSON.parse(m.at[KEY]).version).toBe(2);
  expect(Object.keys(JSON.parse(m.at[KEY])).sort()).toEqual(['ended', 'guesses', 'reach', 'route', 'stickers', 'tiles', 'version']);
  expect(load(STOPS, store)).toEqual(trip()); clear(store); expect(m.at).toEqual({}); expect(load(STOPS, store)).toEqual(empty());
});
test('damaged, old or missing data is ignored', () => {
  for (const text of [null, '', '{', 'null', '5', '"x"', '[]', '{}', JSON.stringify({ version: 0, reach: '1535' }), JSON.stringify({ version: 1, stickers: 5, tiles: 'x', guesses: null, reach: 7 })]) expect(parse(text, STOPS), String(text)).toEqual(empty());
});
test('unknown stops, words and impossible guesses are dropped', () => {
  const text = JSON.stringify({ version: 1, reach: 'nowhere', stickers: ['1535', 'nowhere', '1639', 'toString'], tiles: { 1535: ['Coda', 'Nothing'], nowhere: ['Coda'], 1639: ['Coda'], 1666: 'Wheat' }, guesses: { 1535: 7, 1639: 30, 1666: 'many', 1701: 2, 1709: 1, nowhere: 1, 'c4-1867': null } });
  expect(parse(text, STOPS)).toEqual({ route: 'full', ended: false, reach: null, stickers: new Set(['1535']), tiles: new Map([['1535', new Set(['Coda'])]]), guesses: new Map([['1639', 30], ['1701', 2], ['c4-1867', null]]) });
});
test('storage that fails or is not allowed does not stop the trip', () => {
  const broken = () => { throw new Error('SecurityError'); }, full = () => ({ getItem: broken, setItem: broken, removeItem: broken });
  for (const store of [broken, full]) { expect(load(STOPS, store)).toEqual(empty()); expect(() => save(trip(), STOPS, store)).not.toThrow(); expect(() => clear(store)).not.toThrow(); }
  expect(pack(empty(), STOPS)).toBe('{"version":2,"route":"full","ended":false,"reach":null,"stickers":[],"tiles":{},"guesses":{}}');
});
test('the furthest stop reached is kept when the visitor goes back', () => {
  const i = (r) => STOPS.findIndex((s) => s.reach === r);
  expect(furthest(STOPS, null, 0)).toBe('1535'); expect(furthest(STOPS, '1666', i('1701'))).toBe('1701'); expect(furthest(STOPS, 'c4-1867', i('1535'))).toBe('c4-1867');
});
test('the route is saved, and an old save without one is the full trip', () => {
  for (const route of ['short', 'full']) expect(parse(pack({ ...trip(), route }, STOPS), STOPS).route).toBe(route);
  expect(parse(JSON.stringify({ version: 1, reach: '1701' }), STOPS)).toMatchObject({ reach: '1701', route: 'full', ended: false }); expect(parse(JSON.stringify({ version: 2, reach: '1701', route: 'moon' }), STOPS).route).toBe('full');
});
test('a trip that has ended comes back to the end, but not without a stop', () => {
  expect(parse(pack({ ...trip(), ended: true }, STOPS), STOPS).ended).toBe(true); expect(parse(JSON.stringify({ version: 2, ended: true, reach: 'nowhere' }), STOPS).ended).toBe(false);
});
test('a chosen answer is saved by its words, so a new order of the answers cannot change it', () => {
  const saved = pack(trip(), STOPS); expect(JSON.parse(saved).guesses).toEqual({ 1535: 'A town', 1639: null, 1666: 5000 });
  const turned = STOPS.map((s) => (s.reach === '1535' ? { ...s, guess: { ...s.guess, options: ['A town', 'Our land', 'A great river'], right: 0 } } : s)); expect(parse(saved, turned).guesses.get('1535')).toBe(0);
  expect(parse(JSON.stringify({ version: 2, guesses: { 1535: 'A castle', 1701: 1, 1639: 'A town' } }), STOPS).guesses).toEqual(new Map()); // words that are gone, or a number where words belong
  expect(parse(JSON.stringify({ version: 1, guesses: { 1535: 1 } }), STOPS).guesses.get('1535')).toBe(1);
});
