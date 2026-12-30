// @vitest-environment jsdom
import { test, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import facts from '../src/data/facts.json';
import { STOPS, PLACES } from '../src/chapters/7/stops.js';
import { firstCard, guessCard } from '../src/ui/stopCards.js';
import { renderFallback } from '../src/ui/fallback.js';
import { STORY } from '../src/story.js';

const stop = (id) => STOPS.find((s) => s.factIds.includes(id)), fact = (id) => facts.find((f) => f.id === id);
const nop = () => {};

test('chapter 7 has twelve stops, from 1958 to 1997, and each fact is at one of them', () => {
  expect(STOPS.map((s) => s.year)).toEqual([1958, 1962, 1963, 1967, 1967, 1970, 1973, 1980, 1982, 1988, 1995, 1997]);
  expect(STOPS.flatMap((s) => s.factIds)).toEqual(['seaway-1958', 'medicare-1962', 'quiet-revolution', 'expo-67', 'habitat-67', 'points-system-1967', 'immigrant-health-workers-2021', 'october-crisis-1970', 'nisgaa-1973', 'energy-program-1980', 'charter-1982', 'two-languages', 'free-trade-1988', 'quebec-referendum-1995', 'quebec-child-care']);
  expect(PLACES.flatMap((p) => p.factIds)).toEqual(STOPS.flatMap((s) => s.factIds));
});
test('the stop about the kidnapping is a hard stop, and has no card about language', () => {
  const s = stop('october-crisis-1970'); expect([s.guess, s.sticker, s.floating, s.quiet]).toEqual([undefined, undefined, undefined, true]);
  expect(s.factIds).toEqual(['october-crisis-1970']); expect(stop('two-languages').year).toBe(1982);
});
test('the stop about the flooded villages is quiet: no guess, no sticker, one line, and a picture with nobody moving house', () => {
  const s = stop('seaway-1958'), place = PLACES.find((p) => p.id === 'seaway-1958'), card = firstCard(s, null, fact('seaway-1958'), nop).textContent;
  expect([s.guess, s.sticker, s.floating, s.quiet]).toEqual([undefined, undefined, undefined, true]); expect(STOPS[0]).toBe(s); expect(place.line).toBe(s.line);
  expect(card).toContain(s.line); expect(card).toContain(fact('seaway-1958').claim); expect(place.alt).toMatch(/water/); expect(place.alt).not.toMatch(/Mohawk|Kahnawake|truck|on wheels|\d/i);
});
test('the free trade guess asks about votes without saying how many, and favours no side', () => {
  const s = stop('free-trade-1988'), card = guessCard(s, nop).textContent, alt = PLACES.find((p) => p.id === 'free-trade-1988').alt;
  expect(s.guess.better).toBe(0); expect(`${card} ${alt}`).not.toMatch(new RegExp(`\\b${s.guess.answer}\\b`)); expect(String(fact('free-trade-1988').value)).toContain(String(s.guess.answer));
  expect(alt).not.toMatch(/\b(lost|closed|empty|booming|rich|poor)\b/i);
});
test('the case about land has no guess and no sticker', () => { const s = stop('nisgaa-1973'); expect([s.guess, s.sticker]).toEqual([undefined, undefined]); });
test('stickers are for ordinary things only', () => { expect(STOPS.flatMap((s) => s.sticker ?? [])).toEqual(['c7-bulb', 'c7-dome', 'c7-plane', 'c7-laker']); });
test('the referendum guess does not say which side won, and its picture and words favour neither', () => {
  const s = stop('quebec-referendum-1995'), card = guessCard(s, nop).textContent;
  expect(card).toContain('separated Yes and No'); expect(card).not.toMatch(/\b(won|lost|win|close|narrow|only|just)\b/i); expect(s.guess.better).toBe(0);
  for (const g of [0, 200000, 400000]) expect(firstCard(s, g, fact('quebec-referendum-1995'), nop).querySelector('.said').textContent).not.toMatch(/better|worse|hopeful/i);
});
test('text descriptions do not give a guess away or call a scene a count', () => {
  for (const p of PLACES) { expect(p.alt.length).toBeGreaterThan(80); expect(p.alt).not.toMatch(/not drawn/i); }
  expect(PLACES.find((p) => p.id === 'doctors-1962').alt).not.toMatch(/strike/i); for (const id of ['expo-67', 'free-trade-1988', 'energy-program-1980', 'quebec-referendum-1995', 'quebec-child-care']) expect(PLACES.find((p) => p.factIds.includes(id)).alt).not.toMatch(/\d/);
  expect(PLACES.find((p) => p.id === 'oil-1980').alt).not.toMatch(/cut|less|stopp/i);
});
test('the text version holds every fact of the chapter with its catch', () => {
  const root = document.createElement('div'); renderFallback(root, facts, PLACES);
  for (const id of PLACES.flatMap((p) => p.factIds)) { expect(root.textContent).toContain(fact(id).claim); expect(root.textContent).toContain(fact(id).catch); }
});
test('no alarm words, and nothing written in the scenery', () => {
  expect(JSON.stringify([STOPS, PLACES]).match(new RegExp(`\\b(${STORY.bannedWords.join('|')})\\b`, 'gi'))).toBeNull();
  for (const f of ['1958', '1988', '1962', '1963', '1967expo', '1967', '1970', '1973', '1980', '1982', '1995', '1997', 'parts']) expect(readFileSync(`src/chapters/7/${f}.js`, 'utf8')).not.toMatch(/fillText|strokeText/);
});
test('every reach, sound and pixel picture is named for this chapter', async () => {
  const c = await import('../src/chapters/7/scenes.js'); for (const group of [c.REACHES, c.MOODS, c.ICONS]) for (const k of Object.keys(group)) expect(k).toMatch(/^c7-/);
  expect(Object.keys(c.REACHES)).toEqual(STOPS.map((s) => s.reach)); expect(Object.keys(c.MOODS)).toEqual(STOPS.map((s) => s.reach));
});
test('chapter 7 keeps its wording', () => {
  expect(STOPS.map((s) => [s.place, s.guess?.question, s.guess?.options ?? (s.guess && [s.guess.min, s.guess.start, s.guess.max]), s.second])).toEqual([
    ['Lake St. Lawrence, near Cornwall, Ontario', undefined, undefined, undefined],
    ['Saskatoon, Saskatchewan', 'Saskatchewan’s public insurance for doctors’ care was set to start on 1 July 1962. What did most doctors do that day?', ['They joined the plan', 'They lowered their fees', 'They went on strike'], undefined],
    ['Shawinigan, Quebec', 'In Quebec’s 1962 election, the Liberals’ slogan was “Maîtres chez nous”. What did they mean?', ['We are our own masters', 'French is our language', 'Lower taxes for all'], undefined],
    ['Expo 67, Montreal', 'In 1967, about 20 million people lived in Canada. How many paid admissions did the world’s fair in Montreal count in six months?', [0, 10, 100], 'A building at the fair, and the man who designed it'],
    ['Vancouver airport, on the Fraser River', 'From October 1967, Canada gave points to people who wanted to immigrate. Which of these gave points?', ['Their work skills', 'Their religion', 'Their country of birth'], 'In 2021: who works in health care'],
    ['Montreal, by the Lachine Canal', undefined, undefined, undefined], ['A Nisga’a village on the Nass River', undefined, undefined, undefined],
    ['Oil country, Alberta', 'In October 1980, Ottawa put new taxes on oil and gas, and Alberta’s oil was sold to the rest of Canada at a discount. What did Alberta’s premier do?', ['He raised the price of gas', 'He closed the border', 'He cut oil production'], undefined],
    ['Ottawa, on the Ottawa River', undefined, undefined, 'English and French, from 1961 to 2021'],
    ['The Welland Canal, Ontario', 'Free trade means few or no taxes on goods that cross a border. In 1988, one large party wanted it with the United States, and it won the election. Of every 100 votes, how many did it get?', [0, 60, 100], undefined],
    ['A village on the St. Lawrence, Quebec', 'On 30 October 1995, Quebec voted on becoming sovereign. How many votes separated Yes and No?', [0, 200000, 400000], undefined],
    ['A river town in Quebec', 'In 1997, about 60 in every 100 mothers of children under 6 in Quebec had a job. What was it in 2025?', [0, 60, 100], undefined],
  ]);
  expect(PLACES.map((p) => [p.title, p.hint])).toEqual([
    ['A river is flooded, 1958', 'A power dam and a ship route brought electricity and trade. Thousands of people had to move.'],
    ['Public insurance for doctors’ care', 'It started in one province. Later a federal law supported the same idea across Canada.'],
    ['Quebec changes', 'In the 1960s the government of Quebec took a much larger role in electricity, schools and hospitals.'],
    ['A fair for the world', 'Countries from around the world built pavilions on the river at Montreal.'],
    ['Points for newcomers', 'Canada changed how it chose who could come.'],
    ['October 1970', 'Some people in Quebec wanted independence. A small group turned to violence.'],
    ['The Nisga’a in court', 'Nisga’a elders asked the courts about title to their land.'],
    ['Oil, Alberta and Ottawa', 'Alberta and the federal government disagreed about the price of oil and who should get the money from it.'],
    ['The Charter, 1982', 'The constitution gained a list of rights. The second fact is about who can speak both English and French.'],
    ['Free trade with the United States', 'The 1988 election was largely about one trade deal. People still disagree about what it did.'],
    ['Quebec votes, 1995', 'Quebec voted on sovereignty in 1980 and again in 1995.'],
    ['Child care in Quebec', 'Quebec began to offer low-cost child care. The fact compares mothers’ jobs in Quebec and in the rest of Canada.'],
  ]);
});
