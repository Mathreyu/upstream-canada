/** The saved trip: what is kept, and what is ignored. */
import { test, expect } from 'vitest';
import { STOPS } from '../src/data/stops.js';
import { KEY, clear, empty, furthest, load, pack, parse, save } from '../src/journey/progress.js';

const memory = (at = {}) => ({ at, getItem: (k) => at[k] ?? null, setItem: (k, v) => { at[k] = String(v); }, removeItem: (k) => { delete at[k]; } });
const trip = () => ({ reach: 'c4-1867', stickers: new Set(['1535', '1666']), tiles: new Map([['1535', new Set(['Coda', 'Canisa'])]]), guesses: new Map([['1535', 1], ['1639', null], ['1666', 5000]]) });

test('a trip is saved under one key and comes back the same', () => {
  const m = memory(), store = () => m; save(trip(), store);
  expect(Object.keys(m.at)).toEqual([KEY]); expect(KEY).toBe('upstream-trip'); expect(JSON.parse(m.at[KEY]).version).toBe(1);
  expect(Object.keys(JSON.parse(m.at[KEY])).sort()).toEqual(['guesses', 'reach', 'stickers', 'tiles', 'version']);
  expect(load(STOPS, store)).toEqual(trip()); clear(store); expect(m.at).toEqual({}); expect(load(STOPS, store)).toEqual(empty());
});
test('damaged, old or missing data is ignored', () => {
  for (const text of [null, '', '{', 'null', '5', '"x"', '[]', '{}', JSON.stringify({ version: 0, reach: '1535' }), JSON.stringify({ version: 1, stickers: 5, tiles: 'x', guesses: null, reach: 7 })]) expect(parse(text, STOPS), String(text)).toEqual(empty());
});
test('unknown stops, words and impossible guesses are dropped', () => {
  const text = JSON.stringify({ version: 1, reach: 'nowhere', stickers: ['1535', 'nowhere', '1639', 'toString'], tiles: { 1535: ['Coda', 'Nothing'], nowhere: ['Coda'], 1639: ['Coda'], 1666: 'Wheat' }, guesses: { 1535: 7, 1639: 30, 1666: 'many', 1701: 2, 1709: 1, nowhere: 1, 'c4-1867': null } });
  expect(parse(text, STOPS)).toEqual({ reach: null, stickers: new Set(['1535']), tiles: new Map([['1535', new Set(['Coda'])]]), guesses: new Map([['1639', 30], ['1701', 2], ['c4-1867', null]]) });
});
test('storage that fails or is not allowed does not stop the trip', () => {
  const broken = () => { throw new Error('SecurityError'); }, full = () => ({ getItem: broken, setItem: broken, removeItem: broken });
  for (const store of [broken, full]) { expect(load(STOPS, store)).toEqual(empty()); expect(() => save(trip(), store)).not.toThrow(); expect(() => clear(store)).not.toThrow(); }
  expect(pack(empty())).toBe('{"version":1,"reach":null,"stickers":[],"tiles":{},"guesses":{}}');
});
test('the furthest stop reached is kept when the visitor goes back', () => {
  const i = (r) => STOPS.findIndex((s) => s.reach === r);
  expect(furthest(STOPS, null, 0)).toBe('1535'); expect(furthest(STOPS, '1666', i('1701'))).toBe('1701'); expect(furthest(STOPS, 'c4-1867', i('1535'))).toBe('c4-1867');
});
