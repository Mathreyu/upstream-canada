// @vitest-environment jsdom
import { test, expect, vi } from 'vitest';
import facts from '../src/data/facts.json';
import { GUESSES, tally, verdict } from '../src/data/guesses.js';
import { kindOf, PLACES } from '../src/places.js';
import { answerCard, questionCard, summaryCard } from '../src/ui/guessCard.js';
import { createTally } from '../src/ui/tally.js';

const fact = (id) => facts.find((f) => f.id === id);
test('every quiz exhibit has a question', () => {
  const chapters = PLACES.filter((p) => kindOf(p) === 'quiz').map((p) => p.chapter); expect(GUESSES.map((g) => g.factId).sort()).toEqual(facts.filter((f) => chapters.includes(f.chapter) && f.role === 'exhibit').map((f) => f.id).sort());
});
// If an answer is worked out from the value (a share, a ratio), replace this with the sum for that fact, not a looser check.
test('answers appear in the facts they come from', () => { for (const g of GUESSES) expect((fact(g.factId).value.match(/-?\d+(\.\d+)?/g) ?? []).map(Number)).toContain(g.answer); });
test('no question gives its answer away or blocks a guess in either direction', () => {
  for (const g of GUESSES) { expect(verdict(g, g.start)).not.toBe('close'); expect(g.question).not.toContain(g.show(g.answer)); const ends = [verdict(g, g.min), verdict(g, g.max)]; expect(ends).not.toContain('close'); expect(new Set(ends).size).toBe(2); }
});
test('verdicts work in both directions, and stay neutral when there is no good direction', () => {
  const g = { answer: 50, near: 5 }; expect([20, 52, 90].map((v) => verdict({ ...g, better: 1 }, v))).toEqual(['better', 'close', 'worse']); expect([20, 90].map((v) => verdict({ ...g, better: -1 }, v))).toEqual(['worse', 'better']); expect([20, 90].map((v) => verdict({ ...g, better: 0 }, v))).toEqual(['under', 'over']);
});
test('guessing hides the answer, then shows the guess, the answer, the catch and the sources', () => {
  for (const g of GUESSES) {
    const done = vi.fn(); const card = questionCard(g, done); document.body.replaceChildren(card); const f = fact(g.factId); expect(card.textContent).not.toContain(f.claim);
    const slider = card.querySelector('input'); slider.value = g.max; slider.dispatchEvent(new Event('input')); expect(slider.getAttribute('aria-valuetext')).toBe(g.show(g.max));
    card.requestSubmit(); expect(done).toHaveBeenCalledWith(g.max); card.querySelector('button.plain').click(); expect(done).toHaveBeenCalledWith(null);
    const a = answerCard(g, g.max, f); for (const t of [g.show(g.max), g.show(g.answer), f.catch]) expect(a.textContent).toContain(t); expect(a.querySelectorAll('a').length).toBeGreaterThan(0);
    if (f.basis === 'estimate') expect(a.querySelector('.result').textContent).not.toMatch(/\b(data|news|real)\b/i);
  }
});
test('the summary speaks about these questions, not the world', () => {
  expect(summaryCard(new Map()).textContent).toContain('You have not guessed yet'); expect(summaryCard(new Map(GUESSES.map((g) => [g.factId, g.max]))).querySelector('h2').textContent).toMatch(/^On these questions/);
  expect(tally(new Map([[GUESSES[0].factId, null]]))).toMatchObject({ skipped: 1, left: GUESSES.length - 1 });
});
test('the baseline stays on screen', () => { const root = document.createElement('div'); createTally(root, 'Baseline').set(new Map()); expect(root.textContent).toContain('Baseline'); expect(root.textContent).toContain(`0 of ${GUESSES.length}`); });
