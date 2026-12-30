// @vitest-environment jsdom
/** What chapter 8 promises: its facts, the four approved guesses, a picture that gives nothing away, and its exact new wording. */
import { test, expect, vi } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import facts from '../src/data/facts.json';
import { GUESSES } from '../src/data/guesses.js';
import { PLACES, STOPS } from '../src/chapters/8/stops.js';
import { STORY } from '../src/story.js';
import { firstCard, guessCard, laterCard } from '../src/ui/stopCards.js';
import { renderFallback } from '../src/ui/fallback.js';

const fact = (id) => facts.find((f) => f.id === id);
const numbers = (s) => (s.match(/\d[\d,.]*\d|\d/g) ?? []).map((n) => Number(n.replace(/,/g, '')));
const APPROVED = ['immigrant-share', 'poverty-rate', 'us-export-share', 'alberta-vote-2026']; // in the order of their years on the river
const cards = (s) => [firstCard(s, null, fact(s.factIds[0]), () => {}), ...s.factIds.slice(1).map((id, i) => laterCard(s, i + 1, fact(id), () => {}))];

test('every fact of the chapter is at exactly one stop, in the order of the text version', () => {
  const ids = STOPS.flatMap((s) => s.factIds);
  expect(ids).toEqual(PLACES.flatMap((p) => p.factIds));
  expect([...ids].sort()).toEqual(facts.filter((f) => f.chapter === 8 && f.role !== 'reserve').map((f) => f.id).sort());
  expect(ids).toHaveLength(18);
  for (const s of STOPS) { expect(s.chapter).toBe(8); expect(s.factIds.length).toBeLessThanOrEqual(3); expect(Boolean(s.factIds[1])).toBe(Boolean(s.second)); expect(Boolean(s.factIds[2])).toBe(Boolean(s.third)); }
});
test('eight stops, years never go back, and every new name starts with c8-', () => {
  expect(STOPS[0]).toMatchObject({ year: 2021, reach: 'today', sticker: 'canoe', factIds: ['indigenous-people-2021', 'indigenous-languages-2021'] }); // approved with chapter 1, moved here on 2026-12-27
  expect(STOPS.map((s) => s.year)).toEqual([2021, 2021, 2023, 2025, 2025, 2026, 2026, 2026]);
  for (const s of STOPS.slice(1)) { expect(s.reach).toMatch(/^c8-/); if (s.sticker) expect(s.sticker).toMatch(/^c8-/); }
});
test('the four approved guesses, and no other, each about the first fact of its stop', () => {
  const made = STOPS.slice(1).filter((s) => s.guess);
  expect(made.map((s) => s.factIds[0])).toEqual(APPROVED);
  for (const s of made) {
    const g = GUESSES.find((q) => q.factId === s.factIds[0]);
    for (const k of ['question', 'min', 'max', 'step', 'start', 'answer', 'near', 'better']) expect(s.guess[k], `${g.factId} ${k}`).toBe(g[k]);
  }
  expect(made.map((s) => s.guess.label)).toEqual(['in every 100 people', 'in every 100 people', 'of every 100 dollars', 'in every 100 votes']);
});
test('nothing said or shown before a guess gives its answer away', () => {
  let before = '';
  for (const [i, s] of STOPS.entries()) {
    const asked = `${before} ${s.year} ${s.place} ${PLACES[i].title} ${PLACES[i].hint} ${s.guess?.question ?? ''} ${s.guess?.label ?? ''}`;
    if (s.guess) expect(numbers(asked), s.factIds[0]).not.toContain(s.guess.answer);
    before = `${asked} ${cards(s).map((c) => c.textContent).join(' ')}`;
  }
});
test('the pictures hold no writing and no numbers, so they cannot answer a question', () => {
  const dir = 'src/chapters/8';
  for (const f of readdirSync(dir)) expect(readFileSync(`${dir}/${f}`, 'utf8'), f).not.toMatch(/fillText|strokeText|TextGeometry/);
  for (const p of PLACES) { expect(p.alt).not.toBe('Not drawn yet.'); expect(numbers(p.alt)).toEqual([]); }
});
test('the slider changes what it shows, and the answer card says where the guess stood', () => {
  const s = STOPS[1]; const done = vi.fn(); const card = guessCard(s, done); document.body.replaceChildren(card);
  const input = card.querySelector('input'); input.value = 40; input.dispatchEvent(new Event('input'));
  expect(input.getAttribute('aria-valuetext')).toBe('40 in every 100 people'); card.requestSubmit(); expect(done).toHaveBeenCalledWith(40);
  expect(firstCard(s, 40, fact('immigrant-share'), () => {}).querySelector('.said').textContent).toBe('You guessed 40 in every 100 people. The answer: 23 in every 100 people.');
  expect(firstCard(STOPS[2], 25, fact('poverty-rate'), () => {}).querySelector('.said').textContent).toBe('You guessed 25 in every 100 people. The answer: 10.4 in every 100 people.');
});
test('the chapter wording', () => {
  expect(STOPS.map((s) => [s.place, s.line, s.second, s.third])).toEqual([
    ['A river town in our time', undefined, 'The languages', undefined],
    ['Toronto, on Lake Ontario', undefined, 'Everyone, in 2026', 'New permanent residents, and people on temporary permits'],
    ['A river city', undefined, 'A year later: homes', undefined],
    ['Windsor, on the Detroit River', undefined, 'The same year: tariffs', undefined],
    ['Chilcotin country, British Columbia', 'Two court rulings about who holds title to land', 'Across Canada: drinking water on reserves', undefined],
    ['Iqaluit, on Frobisher Bay', 'In 1999, in the North', undefined, undefined],
    ['Calgary, on the Bow River', 'In October 2026, Alberta held a vote. First, three facts from before it.', 'How the question came to a vote', 'A poll two months before the vote'],
    ['Edmonton, on the North Saskatchewan', undefined, 'In Quebec, two weeks before the Alberta vote', 'A court ruling on a Quebec law, November 2026'],
  ]);
  expect(PLACES.map((p) => [p.title, p.hint])).toEqual([
    ['Still here', 'The nations of the first chapters are part of the present as well as the past.'],
    ['Who comes, and how many', 'People disagree about how many immigrants Canada should admit each year.'],
    ['Money and homes', 'People disagree about why homes cost so much, and what to do about it.'],
    ['Trade with one neighbour', 'People disagree about how much Canada should rely on the United States.'],
    ['Land and water', 'Questions about land, and about water on reserves, are not settled.'],
    ['Nunavut', 'Inuit worked for a territory with its own assembly.'],
    ['Alberta before the vote', 'People in Alberta disagree about whether the province gets a fair deal from Canada.'],
    ['Quebec, Alberta and Canada', 'Some people in Quebec and Alberta want more power for their province, or a country of their own.'],
  ]);
});
test('a line shown at a stop is also in the text version, which holds every fact and four questions', () => {
  const root = document.createElement('div'); renderFallback(root, facts, PLACES);
  for (const s of STOPS) if (s.line) expect(root.textContent).toContain(s.line);
  expect(root.querySelectorAll('.fact')).toHaveLength(18); expect(root.querySelectorAll('.question')).toHaveLength(4);
});
test('no alarm words, and nothing that praises, blames or tells the reader what to do', () => {
  const all = JSON.stringify([STOPS, PLACES]);
  expect(all.match(new RegExp(`\\b(${STORY.bannedWords.join('|')})\\b`, 'gi'))).toBeNull();
  expect(all.match(/\b(proud|shame\w*|sadly|finally|victory|triumph|unfortunately|you should|must)\b/gi)).toBeNull();
});
test('each stop has its own scene and music; one to three stickers, each with a picture', async () => {
  const { REACHES, MOODS, ICONS } = await import('../src/chapters/8/scenes.js');
  for (const s of STOPS.slice(1)) { expect(typeof REACHES[s.reach]?.build, s.reach).toBe('function'); expect(MOODS[s.reach].chords.every((c) => c.length === 5) && MOODS[s.reach].line.length === 8).toBe(true); }
  const stickers = STOPS.slice(1).flatMap((s) => s.sticker ?? []); expect(stickers.length).toBeGreaterThan(0); expect(stickers.length).toBeLessThanOrEqual(3);
  for (const k of stickers) expect(typeof ICONS[k], k).toBe('function');
  expect(STOPS.filter((s) => s.floating)).toEqual([]);
});
