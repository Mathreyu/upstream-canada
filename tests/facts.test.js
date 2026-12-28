// @vitest-environment jsdom
import { test, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import facts from '../src/data/facts.json';
import { balance, validateFacts } from '../src/data/validateFacts.js';
import { PLACES } from '../src/places.js';
import { STORY } from '../src/story.js';
import { GUESSES } from '../src/data/guesses.js';
import { summaryCard } from '../src/ui/guessCard.js';
import { createOverlay } from '../src/ui/overlay.js';
import { renderFallback } from '../src/ui/fallback.js';

const ok = { id: 'a', chapter: 1, role: 'stop', claim: 'c', value: 'v', year: '2025', region: 'World', basis: 'measured', direction: 'better', catch: 'k', evidence: 'table 1', checkedBy: 'data', sources: [{ name: 's', url: 'https://x.org' }], checked: '2026-01-01' };
const check = (change) => validateFacts([{ ...ok, ...change }]);
test('a complete fact is valid', () => expect(check({})).toEqual([]));
test('gaps are named', () => { expect(check({ catch: '' })).toEqual(['a: missing catch']); expect(check({ sources: [] })).toEqual(['a: missing sources']); expect(check({ evidence: '' })).toEqual(['a: missing evidence']); });
test('sources are https and ids are unique', () => { expect(check({ sources: [{ name: 's', url: 'http://x.org' }] })).toEqual(['a: source must be https']); expect(validateFacts([ok, ok])).toEqual(['a: duplicate id']); });
test('a change over time must say what happened in between', () => {
  for (const year of ['1950 to 1989', '1950-1989', '1980s to 2010s']) expect(check({ year })).toEqual(['a: covers a period, so it needs "between"']);
  expect(check({ year: '1950 to 1989', between: 'It fell by 15 years in 1958-60, then recovered.' })).toEqual([]); expect(check({ year: 'Projection for 2100' })).toEqual([]);
});
test('a fact seen only in an excerpt stays off the site', () => { expect(check({ checkedBy: 'excerpt' })).toHaveLength(1); expect(check({ checkedBy: 'excerpt', role: 'reserve' })).toEqual([]); });
test('balance counts only shown facts', () => expect(balance([ok, { ...ok, direction: 'worse' }, { ...ok, role: 'reserve' }])).toEqual({ 1: { better: 1, worse: 1, neutral: 0 } }));

test('the real facts are valid', () => expect(validateFacts(facts)).toEqual([]));
test('every shown fact has a place, and no place shows a reserve fact', () => {
  const placed = [...new Set(PLACES.flatMap((p) => p.factIds))].sort(); expect(placed).toEqual(facts.filter((f) => f.role !== 'reserve').map((f) => f.id).sort());
});
test('claim, catch and sources appear together', () => {
  const root = document.createElement('div'); createOverlay(root).showFact(facts[0]);
  expect(root.textContent).toContain(facts[0].claim); expect(root.textContent).toContain(facts[0].catch); expect(root.querySelector(`a[href="${facts[0].sources[0].url}"]`)).not.toBeNull();
});
test('the text version holds every shown fact, catch and question', () => {
  const root = document.createElement('div'); renderFallback(root, facts, PLACES, { stills: Object.fromEntries(PLACES.map((p) => [p.id, 'x.webp'])) });
  for (const f of facts.filter((x) => x.role !== 'reserve')) { expect(root.textContent).toContain(f.claim); expect(root.textContent).toContain(f.catch); }
  for (const g of GUESSES) expect(root.textContent).toContain(g.question); expect(root.querySelectorAll('img[alt]:not([alt=""])')).toHaveLength(PLACES.length);
});
test('no visitor text uses alarm wording or steers the reader', () => {
  const root = document.createElement('div'); renderFallback(root, facts, PLACES); const page = new DOMParser().parseFromString(readFileSync('index.html', 'utf8'), 'text/html');
  const text = [root.textContent, page.body.textContent, page.querySelector('meta[name=description]').content, summaryCard(new Map()).textContent, JSON.stringify(facts.map((f) => [f.claim, f.value, f.catch]))].join(' ');
  expect(text.match(new RegExp(`\\b(${STORY.bannedWords.join('|')})\\b`, 'gi'))).toBeNull();
  const steer = /\b(we must|we should|we need to|governments? (must|should)|the world (must|should|needs to)|sadly|fortunately|thankfully|alarmingly|remarkably|make no mistake|the truth is)\b/gi;
  expect(facts.flatMap((f) => `${f.claim} ${f.catch}`.match(steer) ?? [])).toEqual([]);
});
test('the text version shows what happened in between, for every shown fact that covers a period', () => {
  const root = document.createElement('div'); renderFallback(root, facts, PLACES); const middle = facts.filter((f) => f.role !== 'reserve' && f.between);
  expect(middle.length).toBeGreaterThan(20); for (const f of middle) expect(root.textContent).toContain(f.between); expect(root.querySelectorAll('.between').length).toBe(middle.length);
});
