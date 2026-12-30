// @vitest-environment jsdom
import { test, expect, vi } from 'vitest';
import facts from '../src/data/facts.json';
import { STOPS, WORDS } from '../src/data/stops.js';
import { PLACES } from '../src/places.js';
import { STORY } from '../src/story.js';
import { chapterStart, endCard, firstCard, guessCard, laterCard } from '../src/ui/stopCards.js';
import { showTitle } from '../src/ui/title.js';
import { readFileSync } from 'node:fs';
import { drive, nextStep, safeDt } from '../src/journey/steps.js';

const fact = (id) => facts.find((f) => f.id === id);
const text = (node) => node.textContent.replace(/\s+/g, ' ');
const CHAPTERS = [...new Set(STOPS.map((s) => s.chapter))];
const of = (n) => STOPS.filter((s) => s.chapter === n);
const numbers = (s) => (s.match(/\d[\d,.]*\d|\d/g) ?? []).map((n) => Number(n.replace(/,/g, '')));
const key = (g) => g.options[g.right].toLowerCase().split(' ').at(-1); // "a town" is about "town"
const nop = () => {};
/** Every card of a stop after the guess, as the trip shows them. */
const cards = (stop, guess = null, next = nop) => [firstCard(stop, guess, fact(stop.factIds[0]), next), ...stop.factIds.slice(1).map((id, i) => laterCard(stop, i + 1, fact(id), next))];

test('the chapters are in order, and every later card has a line above it', () => {
  expect(STOPS.map((s) => s.chapter)).toEqual(STOPS.map((s) => s.chapter).sort()); expect(of(1)).toHaveLength(2); expect(of(2)).toHaveLength(4);
  for (const s of STOPS) { expect(s.factIds.length).toBeLessThanOrEqual(3); expect(Boolean(s.factIds[1])).toBe(Boolean(s.second)); expect(Boolean(s.factIds[2])).toBe(Boolean(s.third)); }
});
test('every fact of a built chapter is at exactly one stop, in the order of the text version', () => {
  for (const n of CHAPTERS) {
    const ids = of(n).flatMap((s) => s.factIds);
    expect(ids).toEqual(PLACES.filter((p) => p.chapter === n).flatMap((p) => p.factIds));
    expect([...ids].sort()).toEqual(facts.filter((f) => f.chapter === n && f.role !== 'reserve').map((f) => f.id).sort());
  }
});
test('the river never goes back in time, not even from one chapter to the next', () => {
  STOPS.forEach((s, i) => { if (i) expect(s.year, s.place).toBeGreaterThanOrEqual(STOPS[i - 1].year); });
});
test('each answer is in the fact it belongs to', () => {
  for (const { guess: g, factIds } of STOPS) {
    if (!g) continue; const f = fact(factIds[0]);
    if (g.options) expect(f.claim.toLowerCase()).toContain(key(g)); else expect(numbers(`${f.value} ${f.claim}`)).toContain(g.answer);
  }
});
test('nothing before a guess gives its answer away', () => {
  // a word can give an answer away from anywhere earlier, a bare number only from the same chapter: "23 July" in 1962 is no clue in 2021
  let before = `${STORY.title} ${WORDS.map((w) => w.means).join(' ')}`, far = '', chapter = 1;
  for (const stop of STOPS) {
    if (stop.chapter !== chapter) { far += before; before = ''; chapter = stop.chapter; }
    const g = stop.guess; const asked = `${before} ${stop.year} ${stop.place} ${g?.question ?? ''} ${JSON.stringify(stop.floating?.items ?? '')}`;
    if (g?.options) expect(`${far} ${asked}`.toLowerCase()).not.toMatch(new RegExp(`\\b${key(g)}\\b`));
    else if (g) { expect(numbers(asked)).not.toContain(g.answer); expect(Math.abs(g.start - g.answer)).toBeGreaterThan(g.near); expect(g.min).toBeLessThan(g.answer - g.near); expect(g.max).toBeGreaterThan(g.answer + g.near); }
    before = `${asked} ${cards(stop).map(text).join(' ')}`;
  }
});
test('the guess card hides the fact; the answer cards show claim, figure, catch and source together', () => {
  for (const stop of STOPS) {
    if (stop.guess) {
      const done = vi.fn(); const card = guessCard(stop, done); document.body.replaceChildren(card);
      expect(text(card)).not.toContain(fact(stop.factIds[0]).claim); expect(card.querySelector('h2').tabIndex).toBe(-1);
      if (stop.guess.options) { card.querySelectorAll('[data-pick]')[0].click(); expect(done).toHaveBeenCalledWith(0); }
      else { const s = card.querySelector('input'); s.value = stop.guess.max; s.dispatchEvent(new Event('input')); expect(numbers(text(card.querySelector('output')))).toContain(stop.guess.max); card.requestSubmit(); expect(done).toHaveBeenCalledWith(stop.guess.max); }
      card.querySelector('.skip').click(); expect(done).toHaveBeenLastCalledWith(null);
    }
    const next = vi.fn();
    for (const all of [cards(stop, null, next), stop.guess ? cards(stop, 1, next) : []]) all.forEach((node, i) => {
      const f = fact(stop.factIds[i]);
      for (const part of [f.claim, f.value, f.catch]) expect(node.textContent).toContain(part);
      for (const s of f.sources) expect(node.querySelector(`a[href="${s.url}"]`)).not.toBeNull();
      expect(node.querySelector('h2').tabIndex).toBe(-1); next.mockClear(); node.querySelector('button.go').click(); expect(next).toHaveBeenCalledTimes(1);
    });
  }
});
test('a slider with a wide range moves in useful steps, and big numbers have commas', () => {
  for (const { guess: g } of STOPS) if (g?.max) { const step = g.step ?? 1; expect((g.max - g.min) / step).toBeLessThanOrEqual(1000); const k = (g.start - g.min) / step; expect(Math.abs(k - Math.round(k))).toBeLessThan(1e-9); }
  const stop = STOPS.find((s) => s.year === 1840); const card = guessCard(stop, nop);
  expect(text(card.querySelector('output'))).toContain('900,000'); expect(card.querySelector('input').getAttribute('aria-valuetext')).toContain('900,000');
  const answered = firstCard(stop, 1200000, fact('metis-2021'), nop); expect([...answered.querySelectorAll('.tag')].map(text)).toEqual(['You guessed 1,200,000 people. The answer: 624,220 people.', 'Their descendants today']);
  expect([...firstCard(stop, null, fact('metis-2021'), nop).querySelectorAll('.tag')].map(text)).toEqual(['The answer: 624,220 people.', 'Their descendants today']);
});
const at = (year, reach) => STOPS.find((s) => s.year === year && (!reach || s.reach === reach));
const said = (stop, guess) => text(firstCard(stop, guess, fact(stop.factIds[0]), nop).querySelector('.said'));
test('the line above the answer card gives the answer, whatever was guessed', () => {
  expect(said(at(1535), 1)).toBe('Yes: a town.');
  expect(said(at(1535), 0)).toBe('You guessed “A great river”. The answer: a town.');
  expect(said(at(1535), null)).toBe('The answer: a town.');
  const expo = at(1967, 'c7-1967expo');
  expect(said(expo, 10)).toBe('You guessed 10 million admissions. The answer: 50 million admissions.');
  expect(said(expo, 48)).toBe('Close. You guessed 48 million admissions. The answer: 50 million admissions.');
  expect(said(expo, null)).toBe('The answer: 50 million admissions.');
  expect(said(at(1639), 1)).toBe('You guessed 1 village or hamlet. The estimate: 32 villages and hamlets.');
  expect(said(at(1639), 30)).toBe('Close. You guessed 30 villages and hamlets. The estimate: 32 villages and hamlets.');
  expect(said(at(1639), null)).toBe('The estimate: 32 villages and hamlets.');
  expect(said(at(1915), 80)).toBe('You guessed 80 in every 100 people. The answer: 51 in every 100 people.');
  expect(said(at(1911), 600000)).toBe('You guessed 600,000 people. The answer: 1,328,121 people.');
});
test('every question has its answer in that line, with its own unit or words', () => {
  for (const s of STOPS) {
    if (!s.guess) continue; const g = s.guess, lead = fact(s.factIds[0]).basis === 'estimate' ? 'The estimate' : 'The answer';
    const right = g.options ? g.options[g.right][0].toLowerCase() + g.options[g.right].slice(1) : `${g.answer.toLocaleString('en-CA')} ${g.label}`;
    expect(said(s, null)).toBe(`${lead}: ${right}.`);
  }
});
test('every sticker has a short plain name', () => {
  const names = STOPS.filter((s) => s.sticker).map((s) => s.stickerName);
  for (const n of names) expect(n).toMatch(/^[A-Z][A-Za-z ]{2,17}$/);
  expect(new Set(names).size).toBe(names.length); expect(STOPS.filter((s) => s.stickerName && !s.sticker)).toEqual([]);
});
test('each chapter is introduced: the first on the way, the others at the end of the one before', () => {
  const box = document.createElement('div'); box.append(...chapterStart());
  expect([...box.children].map(text)).toEqual(['Chapter 1: Before the name', STORY.chapters[0].intro]);
  for (let n = 1; n < 8; n++) {
    const card = endCard({ chapter: n, stops: of(n + 1), onNext: nop, onAgain: nop, onText: nop }), all = [...card.querySelectorAll('p')].map(text);
    expect(all.indexOf(STORY.chapters[n].intro)).toBeGreaterThan(-1); expect(all[all.indexOf(STORY.chapters[n].intro) + 1]).toBe(`${of(n + 1).length} more stops, from ${of(n + 1)[0].year} to ${of(n + 1).at(-1).year}.`);
  }
});
test('the title card says how long the trip is, and offers to carry on a saved one', () => {
  document.body.innerHTML = readFileSync('index.html', 'utf8').split(/<body[^>]*>/)[1].split('<script')[0];
  const start = document.querySelector('#start'), fresh = document.querySelector('#fresh');
  showTitle({ saved: null, ready: false }); expect(text(document.querySelector('#length'))).toBe(`${STOPS.length} stops, about 45 minutes. You can stop and come back later.`); expect(STOPS).toHaveLength(52);
  expect([start.disabled, text(start), fresh.hidden]).toEqual([true, 'Loading the river…', true]);
  showTitle({ saved: null, ready: true }); expect([start.disabled, text(start), fresh.hidden]).toEqual([false, 'Get in the canoe', true]);
  showTitle({ saved: 'c4-1867', ready: true }); expect([text(start), fresh.hidden, text(fresh)]).toEqual(['Carry on from 1867', false, 'Start from the beginning']);
});
test('hard stops have no guess, no sticker and nothing floating', () => {
  for (const id of ['wendat-epidemics', 'slavery-new-france']) { const s = STOPS.find((x) => x.factIds.includes(id)); expect([s.guess, s.sticker, s.floating]).toEqual([undefined, undefined, undefined]); expect(s.quiet).toBe(true); }
  const peace = STOPS.find((x) => x.year === 1701); expect([peace.sticker, peace.floating]).toEqual([undefined, undefined]);
});
test('a stop without a guess opens on its fact, under its own line', () => {
  const s = STOPS.find((x) => x.year === 1709); const card = firstCard(s, null, fact(s.factIds[0]), nop);
  expect(text(card.querySelector('.said'))).toBe('In 1709 an official order made slavery legal here.'); expect(text(card.querySelector('.go'))).toBe('Paddle on');
});
test('an estimate is never called data, news or real', () => {
  for (const stop of STOPS) { const f = fact(stop.factIds[0]); if (stop.guess && f.basis === 'estimate') for (const g of [stop.guess.min, stop.guess.answer, stop.guess.max]) expect(text(firstCard(stop, g, f, () => {}).querySelector('.said'))).not.toMatch(/\b(data|news|real)\b/i); }
});
test('no sticker is given where the card is about people who died', () => {
  for (const stop of STOPS) if (stop.factIds.includes('population-before-contact')) { expect(stop.sticker).toBeUndefined(); expect(stop.quiet).toBe(true); }
});
test('the end card leads into the next chapter, or says it is not built', () => {
  const on = vi.fn(); const one = endCard({ chapter: 1, stops: of(2), onNext: on, onAgain: nop, onText: nop });
  expect(text(one)).toContain('End of chapter 1'); expect(text(one)).toContain(STORY.chapters[1].title); expect(text(one.querySelector('.go'))).toBe('Paddle on to 1640'); one.querySelector('.go').click(); expect(on).toHaveBeenCalledTimes(1);
  const two = endCard({ chapter: 2, stops: [], onNext: nop, onAgain: nop, onText: nop });
  expect(text(two)).toContain('End of chapter 2'); expect(text(two)).toContain(STORY.chapters[2].title); expect(text(two)).toMatch(/not built yet/);
  const again = vi.fn(); const end = endCard({ chapter: 8, stops: [], onNext: nop, onAgain: nop, onStart: again, onText: nop }); expect(text(end)).toContain(STORY.quizClosing); end.querySelector('.go').click(); expect(again).toHaveBeenCalledTimes(1);
});
test('no trip text uses alarm wording', () => {
  const all = [JSON.stringify(STOPS), JSON.stringify(WORDS), text(endCard({ chapter: 2, stops: [], onNext: nop, onAgain: nop, onText: nop }))].join(' ');
  expect(all.match(new RegExp(`\\b(${STORY.bannedWords.join('|')})\\b`, 'gi'))).toBeNull();
});
test('a negative, missing or very long time step is made safe', () => {
  expect(safeDt(-500)).toBe(0); expect(safeDt(NaN)).toBe(0); expect(safeDt(undefined)).toBe(0); expect(safeDt(60000)).toBeLessThanOrEqual(0.05);
});
const boat = () => ({ s: 0, lat: 0, v: 0, vx: 0 });
test('the canoe reaches every stop by itself, whatever the visitor steers, and stays on the water', () => {
  for (const dir of [0, -1, 1]) for (const fast of [false, true]) {
    const b = boat(); let arrived = false;
    for (let i = 0; i < 60 * 60 && !arrived; i++) { arrived = drive(b, { go: true, goal: 150, dir, fast, room: 8, side: 1 }, 1 / 60); expect(Math.abs(b.lat)).toBeLessThanOrEqual(8); expect(b.s).toBeLessThan(151); }
    expect(arrived).toBe(true);
  }
});
test('with reduced motion the canoe is at the stop at once', () => { const b = boat(); expect(drive(b, { go: true, goal: 150, dir: 0, room: 8, side: 1, calm: true }, 0)).toBe(true); expect(b.s).toBe(150); });
test('following the steps shows every card of every stop once, chapter by chapter', () => {
  let step = { phase: 'title', i: 0 }; const seen = [], ends = [];
  for (let n = 0; n < 999 && ends.length < CHAPTERS.length; n++) { step = nextStep(step, STOPS); if (['guess', 'first', 'second', 'third'].includes(step.phase)) seen.push(`${STOPS[step.i].year} ${step.phase}`); if (step.phase === 'end') ends.push(STOPS[step.i].chapter); }
  expect(ends).toEqual(CHAPTERS); expect(seen).toEqual(STOPS.flatMap((s) => [...(s.guess ? ['guess'] : []), ...['first', 'second', 'third'].slice(0, s.factIds.length)].map((p) => `${s.year} ${p}`)));
});
test('every floating word and sticker has a picture, and a tile picked up shows its word', async () => {
  await import('../src/journey/scenes.js'); const { ICON } = await import('../src/journey/kit.js'); const { wordAt } = await import('../src/journey/steps.js');
  for (const k of STOPS.flatMap((s) => [...(s.floating?.items.map((w) => w.icon) ?? []), ...(s.sticker ? [s.sticker] : [])])) expect(typeof ICON[k], k).toBe('function');
  expect(wordAt(WORDS, new Set(), { s: 100.5, lat: -1 })).toBe(3); expect(WORDS[3]).toMatchObject({ word: 'Canocha', icon: 'house' });
  expect(wordAt(WORDS, new Set([3]), { s: 100.5, lat: -1 })).toBe(-1); expect(wordAt(WORDS, new Set(), { s: 100.5, lat: 5 })).toBe(-1);
});
test('chapter 1, and the river town that moved to chapter 8, keep the wording the user approved on 2026-12-26', () => {
  expect(WORDS.map((w) => `${w.word}: ${w.means}`)).toEqual(['Coda: waves of the sea', 'Cohena: an island', 'Azista: fire', 'Canocha: a house', 'Canisa: snow']);
  expect([...of(1), STOPS.find((s) => s.reach === 'today')].map((s) => [s.year, s.place, s.guess.question, s.guess.label ?? s.guess.options, s.factIds, s.second])).toEqual([
    [1535, 'Stadacona, today Quebec City', 'The people who lived here used the word “Canada”. What did it mean?', ['A great river', 'A town', 'Our land'], ['word-canada', 'norse-1021'], 'About 500 years earlier'],
    [1639, 'Wendat country, today Ontario', 'French missionaries counted the villages and hamlets in this country. How many did they count?', 'villages and hamlets', ['wendat-villages', 'population-before-contact'], 'Across all of today’s Canada'],
    [2021, 'A river town in our time', 'Think of 100 people in Canada in 2021. How many said they were First Nations, Métis or Inuit?', 'in every 100 people', ['indigenous-people-2021', 'indigenous-languages-2021'], 'The languages'],
  ]);
});
test('chapter 2 keeps the wording the user approved on 2026-12-26', () => {
  expect(of(2).map((s) => [s.year, s.guess?.question, s.guess?.options ?? (s.guess && [s.guess.min, s.guess.start, s.guess.max]), s.line, s.second, s.factIds])).toEqual([
    [1640, undefined, undefined, undefined, 'Nine years later', ['wendat-epidemics', 'wendat-dispersal-1649']],
    [1666, 'How many colonists did the census list?', [0, 10000, 20000], undefined, undefined, ['census-1666']],
    [1701, '200 canoes of nations allied with the French landed here in July 1701. Why did they come?', ['To sell their land', 'To make peace', 'To attack the English'], undefined, undefined, ['great-peace-1701']],
    [1709, undefined, undefined, 'In 1709 an official order made slavery legal here.', undefined, ['slavery-new-france']],
  ]);
  expect(STOPS.find((s) => s.year === 1666).floating.items.map((x) => x.word)).toEqual(['Wheat', 'Oats', 'Buckwheat', 'Pigs', 'Cattle']);
  expect(STOPS.find((s) => s.year === 1666).floating.items.map((x) => x.means)).toEqual(['in the new fields', 'in the new fields', 'in the new fields', 'on some farms', 'on some farms']);
  expect(PLACES.filter((p) => p.chapter === 2).map((p) => [p.title, p.hint])).toEqual([
    ['Sickness in Wendat country', 'Diseases from Europe and long wars changed the balance between nations.'], ['A small colony', 'New France was a thin line of farms and towns along the St. Lawrence.'],
    ['The Great Peace', 'After a long war, many nations met at Montreal.'], ['Slavery in the colony', 'Some of the people in New France were enslaved.'],
  ]);
});
test('every stop has its own music and its own scene', async () => {
  const { REACHES } = await import('../src/journey/scenes.js'); const { MOOD } = await import('../src/journey/sound.js');
  for (const s of STOPS) { const M = MOOD[s.reach]; expect(M, s.reach).toBeDefined(); expect(typeof REACHES[s.reach]?.build, s.reach).toBe('function'); expect(M.chords.every((c) => c.length === 5) && M.line.length === 8).toBe(true); }
  expect(new Set(STOPS.map((s) => s.reach)).size).toBe(STOPS.length);
});

test('a line shown at a stop is also in the text version', async () => {
  const { STOPS } = await import('../src/data/stops.js'); const { PLACES } = await import('../src/places.js');
  const { renderFallback } = await import('../src/ui/fallback.js'); const { readFileSync } = await import('node:fs');
  const root = document.createElement('div'); renderFallback(root, JSON.parse(readFileSync('src/data/facts.json', 'utf8')), PLACES);
  const lines = STOPS.filter((s) => s.line).map((s) => s.line); expect(lines.length).toBeGreaterThan(0);
  for (const line of lines) expect(root.textContent).toContain(line);
});
