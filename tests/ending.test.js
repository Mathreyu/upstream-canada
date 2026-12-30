// @vitest-environment jsdom
/** The end of the trip: the suitcase, the guesses beside the answers, a closing thought and where to go next. */
import { test, expect, vi } from 'vitest';
import { STOPS } from '../src/data/stops.js';
import { tripOf } from '../src/data/route.js';
import { STORY } from '../src/story.js';
import { afterCard, arrival, bagCard, count, recap, recapCard } from '../src/ui/ending.js';

const text = (n) => n.textContent.replace(/\s+/g, ' ').trim(), rows = (g) => recap(new Map(Object.entries(g)), STOPS), nop = () => {};
const all = (how) => new Map(STOPS.filter((s) => s.guess).map((s) => [s.reach, how(s.guess)]));

test('each guess stands beside its answer: right, close, off and skipped', () => {
  expect(rows({ 'c4-1867': 1, 1535: 0, 1666: 3000, 1840: 624220, 'c5-1911': 600000, 'c7-1967': null })).toMatchObject([
    { year: 1535, you: 'A great river', answer: 'A town', result: 'off', label: 'Answer' },
    { year: 1666, you: '3,000 colonists', answer: '3,215 colonists', result: 'close' },
    { year: 1840, result: 'right' },
    { year: 1867, you: 'Hospitals', answer: 'Hospitals', result: 'right' },
    { year: 1911, you: '600,000 people', answer: '1,328,121 people', result: 'off' },
    { year: 1967, you: null, answer: 'Their work skills', result: 'skipped' },
  ]);
});
test('an estimate is called an estimate, and a guess at a hard stop is listed but not counted', () => {
  const [r] = rows({ 1639: 32 }); expect(r).toMatchObject({ label: 'Estimate', result: 'right', counted: false }); expect(count([r]).made).toBe(0);
  const card = recapCard(rows({ 1639: 32, 1535: 1 }), nop); expect(card.querySelectorAll('.mark')).toHaveLength(1); expect(text(card)).toContain('The guess in 1639 is listed but not counted.');
});
test('only questions the visitor met are listed, on either trip', () => {
  expect(rows({})).toEqual([]); expect(rows({ 1535: 1, nowhere: 2, 1709: 1 })).toHaveLength(1); expect(recap(all((g) => g.right ?? g.answer), STOPS)).toHaveLength(STOPS.filter((s) => s.guess).length);
});
test('the count is plain and gives no praise, score or rank', () => {
  const say = (g) => text(recapCard(rows(g), nop).querySelector('h2'));
  expect(say({ 1535: 1, 1666: 3000, 1701: 0 })).toBe('2 of your 3 guesses were right or close.'); expect(say({ 1535: 1, 1701: 0 })).toBe('1 of your 2 guesses was right or close.');
  expect(say({ 1535: 1 })).toBe('Your guess was right or close.'); expect(say({ 1535: 0 })).toBe('You made 1 guess.'); expect(say({ 1535: 0, 1701: 0 })).toBe('You made 2 guesses.');
  expect(say({ 1535: null, 1701: null })).toBe('The questions you saw, with their answers'); expect(say({ 1639: 32 })).toBe('The questions you saw, with their answers');
  for (const g of [all((x) => x.right ?? x.answer), all(() => null), all((x) => (x.options ? 0 : x.max))]) expect(text(recapCard(recap(g, STOPS), nop))).not.toMatch(/\b(score|points? out|grade|rank|well done|great job|excellent|perfect|congratulations|sorry|wrong|failed|missed)\b/i);
});
test('a long list is folded by chapter, a short one as one list', () => {
  const long = recapCard(recap(all(() => null), STOPS), nop), folds = [...long.querySelectorAll('details')]; expect(folds.map((d) => d.open)).toEqual(folds.map(() => false));
  expect(folds.map((d) => Number(text(d.querySelector('summary')).match(/Chapter (\d)/)[1]))).toEqual([...new Set(STOPS.filter((s) => s.guess).map((s) => s.chapter))]); expect(long.querySelectorAll('li')).toHaveLength(STOPS.filter((s) => s.guess).length);
  const short = recapCard(rows({ 1535: 1, 1666: null }), nop); expect(short.querySelectorAll('details')).toHaveLength(1); expect(text(short.querySelector('summary'))).toBe('See 2 questions and answers'); expect(short.querySelectorAll('li')).toHaveLength(2);
});
test('the suitcase opens with what is there, and an empty one is not scolded', () => {
  const things = document.createElement('p'); things.textContent = 'Things'; const on = vi.fn(), card = bagCard([things], on);
  expect(card.textContent).toContain('Things'); expect(card.querySelector('h2').tabIndex).toBe(-1); card.querySelector('.go').click(); expect(on).toHaveBeenCalledTimes(1);
});
test('the arrival says plainly that this is not a real event', () => { expect(arrival().map(text)).toEqual(['Your canoe comes to rest.', 'This is a river in our time, drawn for this story. It is not one real place.']); });
test('the last card has the closing thought, then the links, then what to do next, in that order', () => {
  const on = { onFull: vi.fn(), onAgain: vi.fn(), onText: vi.fn() }, card = afterCard({ route: 'short', length: '52 stops, about 55 minutes', ...on }), t = text(card);
  const at = [STORY.takeaway, STORY.quizClosing, 'If you want to go further', STORY.further[0].name, 'Travel the full trip', 'Start again', 'Read it as text'].map((x) => t.indexOf(x)); expect(at).not.toContain(-1); expect(at).toEqual([...at].sort((a, b) => a - b));
  const b = [...card.querySelectorAll('button')]; b.forEach((x) => x.click()); for (const f of Object.values(on)) expect(f).toHaveBeenCalledTimes(1); expect(card.querySelectorAll('.go')).toHaveLength(1);
  const long = afterCard({ route: 'full', length: '', ...on }); expect(text(long)).not.toContain('Travel the full trip'); expect(text(long.querySelector('.go'))).toBe('Start again');
});
test('three to five practical links, each with a plain line, safe to open', () => {
  expect(STORY.further.length).toBeGreaterThanOrEqual(3); expect(STORY.further.length).toBeLessThanOrEqual(5);
  const links = [...afterCard({ route: 'full', length: '', onAgain: nop, onText: nop }).querySelectorAll('.further a')]; expect(links.map((a) => a.getAttribute('href'))).toEqual(STORY.further.map((l) => l.url));
  for (const a of links) { expect(a.href).toMatch(/^https:/); expect([a.target, a.rel]).toEqual(['_blank', 'noopener']); }
  for (const l of STORY.further) expect(l.about.length).toBeGreaterThan(15);
});
test('nothing at the end uses alarm wording or tells the reader what to feel or do', () => {
  const said = [STORY.takeaway, JSON.stringify(STORY.further), text(afterCard({ route: 'short', length: '', onFull: nop, onAgain: nop, onText: nop })), text(recapCard(recap(all(() => null), tripOf('full', STOPS)), nop)), arrival().map(text).join(' ')].join(' ');
  expect(said.match(new RegExp(`\\b(${STORY.bannedWords.join('|')})\\b`, 'gi'))).toBeNull(); expect(said).not.toMatch(/\b(proud|pride|ashamed|shame|grateful|gratitude|thankful|responsib\w*|should|must|duty)\b/i);
});
test('the text version ends with the same thought and links', async () => {
  const { showText } = await import('../src/ui/textPage.js'); const root = document.createElement('div'); showText(root); const t = text(root);
  expect(t).toContain(STORY.takeaway); expect([...root.querySelectorAll('.further a')].map((a) => a.getAttribute('href'))).toEqual(STORY.further.map((l) => l.url)); expect(t.indexOf(STORY.takeaway)).toBeGreaterThan(t.lastIndexOf('The catch'));
});
