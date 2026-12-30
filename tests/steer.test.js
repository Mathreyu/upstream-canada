// @vitest-environment jsdom
/** Shorter paddling, and questions that are answered by steering. */
import { test, expect, vi } from 'vitest';
import { STOPS } from '../src/data/stops.js';
import { guessCard } from '../src/ui/stopCards.js';
import { LANES, answersAt, askAt, drive, laneOf, nextStep, startAt, steerHint, steers, waitAt } from '../src/journey/steps.js';

const boat = (s = 0) => ({ s, lat: 0, v: 0, vx: 0 });
const paddle = (from, goal) => { const b = boat(from); let t = 0; while (t < 60 && !drive(b, { go: true, goal, dir: 0, room: 10, side: 1 }, 1 / 60)) t += 1 / 60; return t; };

test('only questions with three answers are asked on the water, and never at a quiet stop', () => {
  expect(STOPS.filter(steers).map((s) => s.year)).toEqual([1535, 1701, 1763, 1774, 1815, 1848, 1867, 1885, 1917, 1922, 1945, 1962, 1963, 1967, 1980]);
  for (const s of STOPS.filter(steers)) { expect(s.quiet).toBeUndefined(); expect(s.guess.options).toHaveLength(LANES.length); }
});
test('a stretch takes about half the time, unless there are things to pick up', () => {
  for (const s of STOPS) expect(startAt(s, 108) > 0, String(s.year)).toBe(!s.floating);
  expect(paddle(0, 108)).toBeGreaterThan(15); const short = paddle(startAt(STOPS[1], 108), 108); expect(short).toBeGreaterThan(6.5); expect(short).toBeLessThan(9);
});
test('the question comes before the answers, after the last thing to pick up, and leaves room to steer', async () => {
  await import('../src/journey/scenes.js'); const { REACHES } = await import('../src/journey/scenes.js');
  for (const s of STOPS.filter(steers)) {
    const { stop, w } = REACHES[s.reach], ask = askAt(s, stop); expect(ask).toBeLessThan(waitAt(stop)); expect(waitAt(stop)).toBeLessThan(answersAt(stop)); expect(answersAt(stop)).toBeLessThan(stop);
    for (const t of s.floating?.items ?? []) expect(t.s + 1.6).toBeLessThan(ask);
    expect(w(answersAt(stop)) - 2.1, s.reach).toBeGreaterThan(LANES[2] + 1.5);
  }
});
test('the canoe waits in front of the answers for as long as the visitor needs, and can reach each one', () => {
  const b = boat(60); for (let i = 0; i < 60 * 120; i++) drive(b, { go: true, goal: 82, dir: 0, room: 10, free: true }, 1 / 60); expect(b.s).toBeGreaterThan(81.5); expect(b.s).toBeLessThan(83); expect(b.lat).toBe(0);
  for (const [dir, lane] of [[-1, 0], [1, 2]]) { const c = { ...b }; for (let i = 0; i < 60; i++) drive(c, { go: true, goal: 82, dir, room: 10, free: true }, 1 / 60); expect(laneOf(c.lat)).toBe(lane); }
  expect(LANES.map(laneOf)).toEqual([0, 1, 2]);
});
test('with reduced motion, and for sliders, the question stays on a card', () => {
  const at = (year) => ({ phase: 'travel', i: STOPS.findIndex((s) => s.year === year) });
  expect(nextStep(at(1701), STOPS).phase).toBe('guess'); expect(nextStep(at(1701), STOPS, true).phase).toBe('ask'); expect(nextStep(at(1666), STOPS, true).phase).toBe('guess'); expect(nextStep(at(1755), STOPS, true).phase).toBe('first');
  expect(nextStep({ ...at(1701), phase: 'ask' }, STOPS, true).phase).toBe('first'); expect(nextStep(at(1848), STOPS, true).phase).toBe('ask'); expect(nextStep(at(1915), STOPS, true).phase).toBe('guess');
});
test('the answers can be pressed as well, and have the letters that float on the river', () => {
  const done = vi.fn(), s = STOPS.find((x) => x.year === 1763), card = guessCard(s, done, { steer: true }), picks = [...card.querySelectorAll('[data-pick]')];
  expect(picks.map((b) => b.textContent)).toEqual(['A At a public meeting', 'B In a London court', 'C At a trading post']); picks[2].click(); expect(done).toHaveBeenCalledWith(2);
  expect(card.querySelector('.how').textContent).toBe('Steer into A, B or C, or press one.'); expect(guessCard(s, done).querySelector('.how, .letter')).toBeNull();
});
test('the right answer is A, B and C about as often, and never three times in a row', () => {
  const right = STOPS.filter(steers).map((s) => s.guess.right);
  expect([0, 1, 2].map((n) => right.filter((r) => r === n).length)).toEqual([5, 5, 5]); expect(right.join('')).not.toMatch(/000|111|222/);
});
test('the start line says how to steer with keys, or with a finger', () => {
  expect(steerHint(false)).toBe('Your canoe paddles by itself. Steer with the arrow keys to pick up the words.');
  expect(steerHint(true)).toBe('Your canoe paddles by itself. Hold a finger on the left or right of the river to steer.');
});
test('nothing shows which answer is right before the visitor chooses', () => {
  for (const s of STOPS.filter(steers)) { const picks = [...guessCard(s, () => {}, { steer: true }).querySelectorAll('[data-pick]')]; expect(new Set(picks.map((b) => b.className)).size).toBe(1); }
});
