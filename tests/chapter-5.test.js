// @vitest-environment jsdom
import { readFileSync, readdirSync } from 'node:fs';
import { test, expect, vi } from 'vitest';
import facts from '../src/data/facts.json';
import { STOPS, PLACES } from '../src/chapters/5/stops.js';
import { STORY } from '../src/story.js';
import { firstCard, guessCard, laterCard } from '../src/ui/stopCards.js';
import { renderFallback } from '../src/ui/fallback.js';

const fact = (id) => facts.find((f) => f.id === id);
const text = (n) => n.textContent.replace(/\s+/g, ' ');
const at = (id) => STOPS.find((s) => s.factIds.includes(id));
const HARD = ['resistance-1885', 'indian-act-bans', 'head-tax', 'residential-schools', 'bryce-1907'];

test('seven stops from 1870 to 1911 hold the ten facts, once each', () => {
  expect(STOPS.map((s) => s.year)).toEqual([1870, 1876, 1885, 1885, 1904, 1907, 1911]);
  expect(STOPS.flatMap((s) => s.factIds)).toEqual(['ruperts-land', 'manitoba-act-1870', 'treaty-6-1876', 'resistance-1885', 'indian-act-bans', 'railway-1885', 'head-tax', 'residential-schools', 'bryce-1907', 'prairie-growth']);
  expect(PLACES.map((p) => p.factIds)).toEqual(STOPS.map((s) => s.factIds)); expect(STOPS.every((s) => s.chapter === 5 && s.reach.startsWith('c5-'))).toBe(true);
});
test('hard stops are quiet, with no guess, no sticker and nothing floating; the treaty is not a game either', () => {
  for (const id of HARD) { const s = at(id); expect([s.quiet, s.guess, s.sticker, s.floating], id).toEqual([true, undefined, undefined, undefined]); }
  const t = at('treaty-6-1876'); expect([t.guess, t.sticker, t.floating]).toEqual([undefined, undefined, undefined]);
  expect(STOPS.filter((s) => s.guess).map((s) => s.factIds[0])).toEqual(['ruperts-land', 'railway-1885', 'prairie-growth']);
});
test('a guess changes the answer card, and the question does not hold the answer', () => {
  const price = at('ruperts-land'), growth = at('prairie-growth'), rail = at('railway-1885'), said = (s, g) => text(firstCard(s, g, fact(s.factIds[0]), () => {}).querySelector('.said'));
  expect(said(price, 1000000)).toBe('You guessed 1,000,000 British pounds. The answer: 300,000 British pounds.'); expect(said(price, 310000)).toMatch(/^Close\. /);
  expect(said(growth, 600000)).toBe('You guessed 600,000 people. The answer: 1,328,121 people.'); expect(said(growth, 3000000)).toMatch(/^You guessed 3,000,000 people\. /);
  expect(said(rail, 2)).toBe('Yes: money, land and finished track.'); expect(said(rail, 0)).toBe('You guessed “Money, but no land”. The answer: money, land and finished track.');
  for (const [s, no] of [[price, '300,000'], [growth, '1,328,121'], [rail, '$25 million']]) expect(text(guessCard(s, vi.fn()))).not.toContain(no);
});
test('the treaty card gives both accounts and says that the two sides still disagree', () => {
  const s = at('treaty-6-1876'), card = text(firstCard(s, null, fact('treaty-6-1876'), () => {}));
  for (const part of ['cede, release, surrender and yield up', 'did not believe they were giving up the land', 'The two sides still disagree']) expect(card).toContain(part);
});
test('the text version shows every fact, line and hint of the chapter, and describes every picture', () => {
  const root = document.createElement('div'); renderFallback(root, facts, PLACES); const all = text(root);
  for (const s of STOPS) { for (const id of s.factIds) for (const part of [fact(id).claim, fact(id).catch]) expect(all).toContain(part); if (s.line) expect(all).toContain(s.line); }
  for (const p of PLACES) { expect(all).toContain(p.hint); expect(p.alt.length, p.id).toBeGreaterThan(80); expect(p.alt).not.toMatch(/TODO|not drawn/i); }
});
test('the new wording has no alarm words and never tells the reader what to feel or do', () => {
  const all = JSON.stringify([STOPS, PLACES]);
  expect(all).not.toMatch(new RegExp(`\\b(${STORY.bannedWords.join('|')})\\b`, 'i')); expect(all).not.toMatch(/\b(should|must|proud|asham\w*|shame|tragic|heroic|dark chapter)\b/i);
});
test('names for places, music and pictures start with c5-, and every one that is used exists', async () => {
  const { REACHES, MOODS, ICONS } = await import('../src/chapters/5/scenes.js');
  for (const k of [REACHES, MOODS, ICONS].flatMap(Object.keys)) expect(k).toMatch(/^c5-/);
  expect(Object.keys(REACHES).sort()).toEqual(STOPS.map((s) => s.reach).sort()); expect(Object.keys(MOODS).sort()).toEqual(STOPS.map((s) => s.reach).sort());
  expect(STOPS.filter((s) => s.sticker).map((s) => s.sticker).sort()).toEqual(Object.keys(ICONS).sort());
});
test('hard stops have slower and emptier music than the others, the school most of all', async () => {
  const { MOODS } = await import('../src/chapters/5/scenes.js'); const notes = (k) => MOODS[k].line.filter((n) => n !== null).length / MOODS[k].pace;
  const hard = ['c5-batoche', 'c5-1904', 'c5-1907'].map(notes), rest = ['c5-1870', 'c5-1885', 'c5-1911'].map(notes);
  expect(Math.max(...hard)).toBeLessThan(Math.min(...rest)); expect(Math.min(...hard)).toBe(notes('c5-1907'));
});
test('no person is drawn at Batoche or at the school', () => {
  for (const f of ['batoche', 'school']) expect(readFileSync(`src/chapters/5/${f}.js`, 'utf8')).not.toMatch(/folk\(|citizen|person\(/);
});
test('each scene says at the top what it rests on', () => {
  for (const f of readdirSync('src/chapters/5')) if (!['stops.js', 'scenes.js', 'parts.js'].includes(f)) expect(readFileSync(`src/chapters/5/${f}`, 'utf8').split('*/')[0], f).toMatch(/rests? on/);
});
test('chapter 5 wording, as sent to the user for approval', () => {
  expect(STOPS.map((s) => [s.place, s.guess?.question, s.guess?.options ?? s.guess?.label, s.line, s.second])).toEqual([
    ['Red River, today Winnipeg', 'The Hudson’s Bay Company claimed a huge part of today’s West and North. How much did Canada pay for this claim?', 'British pounds', undefined, 'The same year, at Red River'],
    ['Fort Carlton, Saskatchewan', undefined, undefined, 'A treaty is a formal agreement. This one was between the queen’s government and Cree and other nations.', undefined],
    ['Batoche, today Saskatchewan', undefined, undefined, 'A battle was fought at this Métis village in May 1885.', 'A ban made law one year earlier'],
    ['Fraser Canyon, British Columbia', 'Canada wanted a railway to the Pacific. What did it give a private company to get one?', ['Money, but no land', 'Land, but no money', 'Money, land and finished track'], undefined, undefined],
    ['Vancouver harbour', undefined, undefined, 'In 1904 Canada raised the tax on Chinese newcomers to $500.', undefined],
    ['A residential school on the prairies', undefined, undefined, 'A national commission said these schools were created to separate children from their families and their culture.', 'A doctor’s report from this year'],
    ['Farm country on the prairies', 'In 1901, Manitoba, Saskatchewan and Alberta had 419,512 people. How many did they have in 1911?', 'people', undefined, undefined],
  ]);
  expect(PLACES.map((p) => [p.title, p.hint])).toEqual([
    ['Red River, 1870', 'Canada bought a claim to land where other people already lived.'], ['Treaty 6', 'Cree and other nations made this treaty with the Crown: here, Canada’s government acting for the queen.'],
    ['1885 in the Northwest', 'Métis and First Nations fighters fought Canadian forces. A law also banned First Nations ceremonies.'], ['The railway', 'The railway joined eastern Canada to the Pacific coast.'],
    ['The head tax', 'Thousands of Chinese workers helped build the railway. The tax began in 1885, the year of the last spike.'], ['Residential schools', 'Schools like this ran for more than 100 years.'], ['The farm rush', 'People came from eastern Canada and from other countries to claim farms.'],
  ]);
});
