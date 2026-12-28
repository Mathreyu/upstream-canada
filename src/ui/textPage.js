/** The whole story as one page, with the closing questions still played as guesses. */
import facts from '../data/facts.json';
import { PLACES } from '../places.js';
import { GUESSES } from '../data/guesses.js';
import { answerCard, questionCard, summaryCard } from './guessCard.js';
import { renderFallback } from './fallback.js';

export function showText(root, notice = '') {
  renderFallback(root, facts, PLACES, { notice }); const guesses = new Map(); const summary = document.createElement('div'); const questions = [...root.querySelectorAll('.question')];
  for (const line of questions) {
    const g = GUESSES.find((q) => q.question === line.textContent); const fact = facts.find((f) => f.id === g.factId); const slot = document.createElement('div');
    line.nextElementSibling.replaceWith(slot); line.remove();
    slot.append(questionCard(g, (guess) => { guesses.set(g.factId, guess); slot.replaceChildren(answerCard(g, guess, fact)); slot.querySelector('[tabindex="-1"]').focus({ preventScroll: true }); summary.replaceChildren(summaryCard(guesses)); }));
    if (line === questions.at(-1)) (slot.closest('section') ?? slot).after(summary);
  }
}
