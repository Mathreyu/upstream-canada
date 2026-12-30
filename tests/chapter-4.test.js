// @vitest-environment jsdom
/** What chapter 4, "Who gets to govern", promises. Its new wording is written out here, so a change shows up as a failing test. */
import { readFileSync, readdirSync } from 'node:fs';
import { test, expect } from 'vitest';
import facts from '../src/data/facts.json';
import { STOPS, PLACES } from '../src/chapters/4/stops.js';
import { renderFallback } from '../src/ui/fallback.js';
import { firstCard, guessCard, laterCard } from '../src/ui/stopCards.js';

const fact = (id) => facts.find((f) => f.id === id);
const text = (node) => node.textContent.replace(/\s+/g, ' ');
const at = (year) => STOPS.find((s) => s.year === year);
const nop = () => {};
const DIR = 'src/chapters/4/', code = () => readdirSync(DIR).map((f) => readFileSync(DIR + f, 'utf8')).join('\n');

test('five stops go forward in time and hold the six facts, Durham second at the rebellion', () => {
  expect(STOPS.map((s) => [s.chapter, s.year, s.reach, s.factIds])).toEqual([
    [4, 1837, 'c4-1837', ['rebellions-lower-canada', 'durham-report-1839']], [4, 1840, '1840', ['metis-2021']], [4, 1847, 'c4-1847', ['famine-migration-1847']],
    [4, 1848, 'c4-1848', ['responsible-government-1848']], [4, 1867, 'c4-1867', ['confederation-1867']],
  ]);
});
test('the wording of the stops is the wording in the plan', () => {
  expect(STOPS.map((s) => [s.place, s.line, s.second, s.guess?.question, s.guess?.options])).toEqual([
    ['Saint-Denis, in today’s Quebec', 'In November 1837, rebels and British soldiers fought in this village.', 'Early in 1839, after both uprisings', undefined, undefined],
    ['Red River, today Winnipeg', 'Their descendants today', undefined, 'In the 2021 census, how many people in Canada said they were Métis?', undefined],
    ['Grosse Île, near Quebec City', 'Ships had to stop at this island, so that doctors could look for disease.', undefined, undefined, undefined],
    ['Montreal', undefined, undefined, 'In March 1848 a new government took office in Montreal. Who had chosen it?', ['The elected majority', 'The British Parliament', 'Church leaders']],
    ['Ottawa', undefined, undefined, 'In 1867 a law split the work of government between Ottawa and the provinces. Which of these went to the provinces?', ['The army', 'Hospitals', 'The post office']],
  ]);
});
test('the two hard stops have no guess, sticker or floating thing, and thin music', () => {
  for (const y of [1837, 1847]) expect([at(y).quiet, at(y).guess, at(y).sticker, at(y).floating]).toEqual([true, undefined, undefined, undefined]);
  for (const y of [1840, 1848, 1867]) expect(at(y).quiet).toBeUndefined();
});
test('the stickers are ordinary things', () => { expect(STOPS.flatMap((s) => s.sticker ?? [])).toEqual(['cart', 'c4-sleigh', 'c4-raft']); });
test('each guess has one right answer, and no earlier card or question of the chapter says it', () => {
  let before = '';
  for (const s of STOPS) {
    const g = s.guess?.options && s.guess, key = g?.options[g.right].toLowerCase().split(' ').at(-1);
    if (g) { expect(fact(s.factIds[0]).claim.toLowerCase()).toContain(key); expect(`${before} ${text(guessCard(s, nop).querySelector('h2'))} ${s.place}`.toLowerCase()).not.toContain(key); }
    before += s.factIds.map((id, i) => text(i ? laterCard(s, i, fact(id), nop) : firstCard(s, null, fact(id), nop))).join(' ') + (g?.question ?? '');
  }
});
test('a hard stop opens on its fact, under its own line', () => {
  for (const y of [1837, 1847]) { const s = at(y), card = firstCard(s, null, fact(s.factIds[0]), nop); expect(text(card.querySelector('.said'))).toBe(s.line); expect(card.textContent).toContain(fact(s.factIds[0]).catch); }
});
test('the text version has the same facts in the same order, every line, and a real picture description', () => {
  expect(PLACES.flatMap((p) => p.factIds)).toEqual(STOPS.flatMap((s) => s.factIds)); expect(PLACES).toHaveLength(5);
  const root = document.createElement('div'); renderFallback(root, facts, PLACES);
  for (const s of STOPS) { for (const id of s.factIds) for (const part of [fact(id).claim, fact(id).value, fact(id).catch]) expect(root.textContent).toContain(part); if (s.line) expect(root.textContent).toContain(s.line); }
  for (const p of PLACES) { expect(p.alt).not.toMatch(/not drawn/i); expect(p.alt.length).toBeGreaterThan(120); }
});
test('the titles and hints of the text version are the ones in the plan', () => {
  expect(PLACES.map((p) => [p.id, p.title, p.hint])).toEqual([
    ['rebellion', 'Rebellion, 1837 to 1839', 'Elected members could speak, but governors sent from Britain could ignore them.'],
    ['metis', 'A new people', 'Fur trade families in the West became a people of their own.'],
    ['famine-ships', 'The famine ships, 1847', 'In a famine, people do not have enough food. Many people left Ireland because of one.'],
    ['self-government', 'Self-government, 1848', 'The colony now made its own decisions on local matters.'],
    ['confederation', 'Confederation, 1867', 'Confederation is the name for the joining of the colonies into one country.'],
  ]);
});
test('every stop has a scene and music of its own, and all its own names start with c4-', async () => {
  const { REACHES, MOODS, ICONS } = await import('../src/chapters/4/scenes.js'), names = STOPS.map((s) => s.reach).filter((n) => n !== '1840'); // the Red River scene was built with chapter 2 and stays in src/journey
  expect(Object.keys(REACHES).sort()).toEqual([...names].sort()); expect(Object.keys(MOODS).sort()).toEqual([...names].sort()); expect(Object.keys(ICONS).sort()).toEqual(['c4-raft', 'c4-sleigh']);
  const look = names.map((n) => JSON.stringify([REACHES[n].sky, REACHES[n].ground, REACHES[n].water])); expect(new Set(look).size).toBe(4);
  expect(new Set(names.map((n) => JSON.stringify([MOODS[n].pace, MOODS[n].chords, MOODS[n].line]))).size).toBe(4);
  for (const n of names) { const R = REACHES[n]; expect(R.stop, n).toBeGreaterThan(60); expect(R.len, n).toBeGreaterThan(R.stop + 60); expect(R.tall, n).toBeDefined(); expect(Math.abs(R.side)).toBe(1); }
});
test('the scenes hold no writing, flag, borrowed file or shot', () => {
  const all = code(); expect(all).not.toMatch(/fillText|ICON\.flag|TextureLoader|\.(png|jpe?g|mp3|wav|glb)\b|gunshot/); expect(readFileSync(`${DIR}stops.js`, 'utf8')).not.toMatch(/from ['"]three|view\.js/);
});
