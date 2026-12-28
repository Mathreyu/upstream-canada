import { test, expect } from 'vitest';
import facts from '../src/data/facts.json';
import lock from './facts.lock.json';
import { seen } from '../scripts/lock-facts.mjs';

test('every fact still reads as the user approved it', () => {
  expect(facts.filter((f) => lock[f.id] !== seen(f)).map((f) => f.id)).toEqual([]);
  expect(Object.keys(lock).filter((id) => !facts.some((f) => f.id === id))).toEqual([]);
});
test('a reworded catch breaks the lock, a better source does not', () => {
  const f = facts[0]; expect(seen({ ...f, catch: `${f.catch} More.` })).not.toBe(lock[f.id]); expect(seen({ ...f, sources: [], evidence: 'x' })).toBe(lock[f.id]);
});
