// @vitest-environment jsdom
import { test, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import facts from '../src/data/facts.json';
import { STOPS, PLACES } from '../src/chapters/6/stops.js';
import { STOPS as ALL } from '../src/data/stops.js';
import { firstCard, guessCard, laterCard } from '../src/ui/stopCards.js';

const fact = (id) => facts.find((f) => f.id === id), stopOf = (id) => STOPS.find((s) => s.factIds.includes(id));
const HARD = ['komagata-maru-1914', 'ww1-kept-out', 'st-louis-1939', 'japanese-canadians-1942'];

test('every approved fact of chapter 6 is at exactly one stop, and the text version has the same order', () => {
  const ids = STOPS.flatMap((s) => s.factIds); expect(new Set(ids).size).toBe(ids.length);
  expect([...ids].sort()).toEqual(facts.filter((f) => f.chapter === 6 && f.role !== 'reserve').map((f) => f.id).sort());
  expect(PLACES.map((p) => p.factIds)).toEqual(STOPS.map((s) => s.factIds)); expect(ALL.filter((s) => s.chapter === 6)).toEqual(STOPS);
});
test('the years go forward, no stop has more than three cards, and names cannot clash with other chapters', () => {
  STOPS.forEach((s, i) => { expect(s.factIds.length).toBeLessThanOrEqual(3); if (i) expect(s.year).toBeGreaterThan(STOPS[i - 1].year); expect(s.reach).toBe(`c6-${s.year}`); if (s.sticker) expect(s.sticker).toMatch(/^c6-/); });
});
test('hard stops are quiet, with no guess, sticker or floating thing', () => {
  for (const id of HARD) { const s = stopOf(id); expect([s.quiet, s.guess, s.sticker, s.floating], id).toEqual([true, undefined, undefined, undefined]); }
});
test('no guess is about deaths, and no sticker follows a card about a battle', () => {
  for (const s of STOPS) if (s.guess) expect(s.guess.question).not.toMatch(/\b(die|died|dead|deaths?|killed|wounded)\b/i);
  expect(STOPS.filter((s) => s.sticker).map((s) => [s.year, s.sticker])).toEqual([[1922, 'c6-vial'], [1945, 'c6-tulip'], [1948, 'c6-dory']]);
});
test('the cards on the wars show the dead, and the text version keeps every line', () => {
  for (const id of ['ww1-served', 'vimy-1917', 'hundred-days-1918', 'ww2-served', 'juno-1944', 'netherlands-1945']) { const f = fact(id); expect(`${f.value} ${f.catch}`).toMatch(/killed|died/); }
  for (const s of STOPS) if (s.line) expect(PLACES.find((p) => p.factIds[0] === s.factIds[0]).line).toBe(s.line);
});
test('every picture is described, and the 1945 description does not give the answer of its question away in the picture', () => {
  for (const p of PLACES) { expect(p.alt.length, p.id).toBeGreaterThan(60); expect(p.alt).not.toMatch(/not drawn/i); }
  expect(PLACES.find((p) => p.id === 'liberation').alt).not.toMatch(/tulip/i);
  expect(readFileSync('src/chapters/6/holland.js', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')).not.toMatch(/tulip/i);
});
test('guess cards ask without telling, and answer cards show their fact under the right line', () => {
  for (const s of STOPS) {
    if (s.guess) expect(guessCard(s, () => {}).textContent).not.toContain(fact(s.factIds[0]).claim);
    else expect(firstCard(s, null, fact(s.factIds[0]), () => {}).textContent).toContain(s.line ?? `${s.year} · ${s.place}`);
    s.factIds.slice(1).forEach((id, i) => { const t = laterCard(s, i + 1, fact(id), () => {}).textContent; expect(t).toContain([s.second, s.third][i]); expect(t).toContain(fact(id).claim); });
  }
});
test('the stop about insulin gives its answer only after the guess, and its picture shows the harbour, not the answer', () => {
  const s = stopOf('insulin-1922'), f = fact('insulin-1922'), place = PLACES.find((p) => p.id === 'insulin-1922'), ask = guessCard(s, () => {}).textContent;
  expect([s.year, s.quiet, s.stickerName]).toEqual([1922, undefined, 'Medicine bottle']); expect(ask).not.toMatch(/insulin|diabetes/i);
  expect(place.alt).not.toMatch(/dollar|insulin|patent|medicine/i); expect(place.alt).toMatch(/January/); const card = firstCard(s, 0, f, () => {}).textContent; expect(card).toContain(f.claim); expect(card).toContain(f.catch);
});
test('no scene draws the maple leaf flag, which dates from 1965', () => {
  for (const f of readdirSync('src/chapters/6')) expect(readFileSync(`src/chapters/6/${f}`, 'utf8'), f).not.toMatch(/ICON\.flag|LEAF\b/);
});
test('every stop has its own scene, light, music and sticker picture', async () => {
  const { REACHES, MOODS, ICONS } = await import('../src/chapters/6/scenes.js');
  for (const s of STOPS) { expect(typeof REACHES[s.reach]?.build, s.reach).toBe('function'); expect(MOODS[s.reach], s.reach).toBeDefined(); if (s.sticker) expect(typeof ICONS[s.sticker]).toBe('function'); }
  const looks = STOPS.map((s) => REACHES[s.reach].sky.join()); expect(new Set(looks).size).toBe(STOPS.length);
  for (const k of [...Object.keys(REACHES), ...Object.keys(MOODS), ...Object.keys(ICONS)]) expect(k).toMatch(/^c6-/);
});
test('the new wording of chapter 6 is what the plan lists', () => {
  expect(STOPS.map((s) => [s.year, s.place, s.line, s.guess?.question, s.guess?.options ?? (s.guess && [s.guess.min, s.guess.start, s.guess.max]), s.second, s.third])).toEqual([
    [1914, 'Vancouver harbour', 'The ship lay here from May to July 1914.', undefined, undefined, undefined, undefined],
    [1915, 'Halifax, Nova Scotia', undefined, 'Think of 100 people in Canada’s army when the First World War ended. How many of them had been born in Canada?', [0, 80, 100], 'Two years later, in France', 'The last months of the war, 1918'],
    [1916, 'Pictou, Nova Scotia', 'The battalion for Black soldiers was formed here in 1916.', undefined, undefined, 'A soldier from Ontario', undefined],
    [1917, 'Quebec City', undefined, 'Most women could vote in federal elections from 1918. From which year could all adult First Nations people with Indian status vote?', ['From 1953', 'From 1960', 'From 1982'], 'The main issue in the election of December 1917', undefined],
    [1922, 'Toronto harbour, on Lake Ontario', undefined, 'Three researchers gave their university the patent (legal rights) to a new medicine. What price did the agreement name?', ['A million dollars', 'One dollar', 'Ten thousand dollars'], undefined, undefined],
    [1931, 'The Ottawa River below Parliament', undefined, undefined, undefined, 'Two years later', 'Nine years later, in 1940'],
    [1939, 'The Atlantic coast, Nova Scotia', 'On this voyage, the ship never reached Canada’s coast.', undefined, undefined, undefined, undefined],
    [1941, 'Bedford Basin, Halifax', undefined, 'Supply ships met here before they crossed the Atlantic together. How many fighting ships did Canada’s navy run in this war?', [0, 60, 800], 'Training air crews in Canada', 'Three years later, in France'],
    [1942, 'Steveston, on the Fraser River', 'These boats belonged to Japanese Canadian fishermen. The navy took them.', undefined, undefined, undefined, undefined],
    [1945, 'A canal town in the Netherlands', undefined, 'People in the Netherlands still send something to Ottawa every year. What do they send?', ['Thousands of tulips', 'Thousands of candles', 'Thousands of letters'], undefined, undefined],
    [1948, 'A fishing village in Newfoundland', undefined, 'In July 1948 the people of Newfoundland voted on joining Canada. Of every 100 votes, how many were for joining?', [0, 75, 100], undefined, undefined],
  ]);
});
