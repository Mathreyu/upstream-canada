// @vitest-environment jsdom
/** The short trip: which stops, one card each, a fair share of good and hard, and the times on the title card. */
import { readFileSync } from 'node:fs';
import { test, expect } from 'vitest';
import facts from '../src/data/facts.json';
import { SHORT } from '../src/data/short.js';
import { STOPS } from '../src/data/stops.js';
import { lengthOf, minutes, tripOf } from '../src/data/route.js';
import { nextStep, steers } from '../src/journey/steps.js';
import { chapterStart } from '../src/ui/stopCards.js';
import { STORY } from '../src/story.js';
import { showTitle } from '../src/ui/title.js';
import { seconds } from './minutes.js';

const short = tripOf('short', STOPS), full = tripOf('full', STOPS), text = (n) => n.textContent.replace(/\s+/g, ' ').trim();
/** The phases a visitor goes through, from the first stretch to the last card. */
const walk = (stops, opt) => { const seen = []; let step = { phase: 'title', i: 0 }; for (let n = 0; n < 999; n++) { step = nextStep(step, stops, true, opt); if (step.phase === 'after') return [...seen, step]; seen.push(step); } return seen; };

test('the short trip has 12 to 15 known stops, each once, and the years only go forward', () => {
  expect(SHORT.length).toBeGreaterThanOrEqual(12); expect(SHORT.length).toBeLessThanOrEqual(15); expect(new Set(SHORT).size).toBe(SHORT.length);
  expect(short.map((s) => s.reach)).toEqual(SHORT); // the order of the list is the order of the river
  short.forEach((s, i) => { if (i) expect(s.year).toBeGreaterThanOrEqual(short[i - 1].year); });
});
test('every chapter has at least one stop on the short trip', () => { expect([...new Set(short.map((s) => s.chapter))]).toEqual(STORY.chapters.map((c) => c.n)); });
test('each short stop shows its first card only, with everything else as on the full trip', () => {
  for (const s of short) { const whole = STOPS.find((x) => x.reach === s.reach); expect(s.factIds).toEqual([whole.factIds[0]]); expect([s.second, s.third]).toEqual([undefined, undefined]); expect([s.guess, s.line, s.quiet, s.sticker, s.floating]).toEqual([whole.guess, whole.line, whole.quiet, whole.sticker, whole.floating]); }
  expect(full).toEqual(STOPS);
});
test('good, hard and neutral cards are mixed about as on the whole trip', () => {
  const share = (stops, d) => { const ids = stops.flatMap((s) => s.factIds); return ids.filter((id) => facts.find((f) => f.id === id).direction === d).length / ids.length; };
  for (const d of ['better', 'worse', 'neutral']) expect(Math.abs(share(short, d) - share(STOPS, d)), d).toBeLessThan(0.13);
  const quiet = (stops) => stops.filter((s) => s.quiet).length / stops.length; expect(Math.abs(quiet(short) - quiet(STOPS))).toBeLessThan(0.13);
});
test('a stop outside the short trip can be visited on the way, with all its cards', () => {
  const via = tripOf('short', STOPS, 'c6-1942'), i = via.findIndex((s) => s.reach === 'c6-1942');
  expect(via).toHaveLength(SHORT.length + 1); expect(via[i]).toEqual(STOPS.find((s) => s.reach === 'c6-1942')); expect([via[i - 1].reach, via[i + 1].reach]).toEqual(['c6-1917', 'c6-1945']);
  expect(tripOf('short', STOPS, '1535')).toEqual(short); expect(tripOf('full', STOPS, 'c6-1942')).toEqual(STOPS);
});
test('the short trip has no cards between chapters, the full trip has one, and both close in the same order', () => {
  const s = walk(short, { light: true }), f = walk(full), closing = ['close', 'arrive', 'bag', 'recap', 'after'];
  expect(s.filter((x) => x.phase === 'end')).toEqual([]); expect(f.filter((x) => x.phase === 'end').map((x) => full[x.i].chapter)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  for (const [seen, stops] of [[s, short], [f, full]]) { expect(seen.slice(-5).map((x) => x.phase)).toEqual(closing); expect(seen.filter((x) => x.phase === 'first').map((x) => x.i)).toEqual(stops.map((_, i) => i)); expect(seen.filter((x) => ['ask', 'guess'].includes(x.phase)).length).toBe(stops.filter((x) => x.guess).length); }
  expect(s.some((x) => ['second', 'third'].includes(x.phase))).toBe(false); expect(nextStep({ phase: 'bag', i: 0 }, short, true, { recap: false }).phase).toBe('after'); expect(short.some(steers)).toBe(true);
});
test('a new chapter on the short trip is one title and one sentence or two, the same words as on the full trip', () => {
  for (const c of STORY.chapters) { const [title, intro, ...more] = chapterStart(c.n); expect(more).toEqual([]); expect(text(title)).toBe(`Chapter ${c.n}: ${c.title}`); expect(text(intro)).toBe(c.intro); expect(c.intro.split(' ').length).toBeLessThan(32); }
});
test('the times on the title card agree with the movement code and the words on the cards', () => {
  const real = { full: seconds(full) / 60, short: seconds(short, { light: true }) / 60 };
  expect(Math.abs(minutes(full) - real.full)).toBeLessThan(1); expect(Math.abs(minutes(short, true) - real.short)).toBeLessThan(0.5);
  expect(lengthOf('full', STOPS)).toBe(`${STOPS.length} stops, about ${Math.round(minutes(full) / 5) * 5} minutes`); expect(lengthOf('short', STOPS)).toBe(`${SHORT.length} stops, about ${Math.round(minutes(short, true))} minutes`);
  process.stdout.write(`measured: full ${real.full.toFixed(1)}, short ${real.short.toFixed(1)}; estimate ${minutes(full).toFixed(1)} and ${minutes(short, true).toFixed(1)}; title card: ${lengthOf('full', STOPS)}; ${lengthOf('short', STOPS)}\n`);
});

const page = () => { document.body.innerHTML = readFileSync('index.html', 'utf8').split(/<body[^>]*>/)[1].split('<script')[0]; return { start: document.querySelector('#start'), other: document.querySelector('#other'), back: document.querySelector('#carry') }; };
const shown = (b) => (b.hidden ? null : text(b));
test('the title card offers two trips with their real length, the short one first', () => {
  const { start, other, back } = page(); showTitle({ saved: { reach: null }, ready: false }); expect([start.disabled, text(start), other.hidden, back.hidden]).toEqual([true, 'Loading the river…', true, true]);
  const on = []; showTitle({ saved: { reach: null }, ready: true, onGo: (h) => on.push(h) });
  expect([shown(start), shown(other), shown(back)]).toEqual([`Short trip ${lengthOf('short', STOPS)}`, `Full trip ${lengthOf('full', STOPS)}`, null]); start.click(); other.click(); expect(on).toEqual([{ route: 'short', fresh: true }, { route: 'full', fresh: true }]);
});
test('a saved trip is carried on, on its own route, and the choice comes back with "Start again"', () => {
  const { start, other, back } = page(), on = []; showTitle({ saved: { reach: 'c4-1867', route: 'short' }, ready: true, onGo: (h) => on.push(h) });
  expect([shown(start), shown(other), shown(back)]).toEqual(['Continue from 1867 Short trip', 'Start again', null]); start.click(); expect(on).toEqual([{}]);
  other.click(); expect([shown(start), shown(other), shown(back)]).toEqual([`Short trip ${lengthOf('short', STOPS)}`, `Full trip ${lengthOf('full', STOPS)}`, 'Continue from 1867']); expect(on).toHaveLength(1); back.click(); expect(on[1]).toEqual({});
  showTitle({ saved: { reach: 'c4-1867', route: 'full' }, ready: true }); expect(shown(start)).toBe('Continue from 1867 Full trip');
  showTitle({ saved: { reach: 'c8-edmonton', route: 'short', ended: true }, ready: true }); expect(shown(start)).toBe('Back to the end of your trip Short trip');
  showTitle({ saved: { reach: 'c4-1867', route: 'full' }, ready: true, choose: true }); expect([shown(start), shown(back)]).toEqual([`Short trip ${lengthOf('short', STOPS)}`, 'Continue from 1867']); // the address ?short
  expect(text(back.previousElementSibling)).toMatch(/^A new trip empties your suitcase\./);
});
