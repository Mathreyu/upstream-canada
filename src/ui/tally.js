import { GUESSES, verdict } from '../data/guesses.js';
const el = (tag, className = '', text = '') => Object.assign(document.createElement(tag), { className, textContent: text });
const SAID = { todo: 'not yet', seen: 'seen', close: 'close guess', better: 'better than guessed', worse: 'guess too hopeful', over: 'guess too high', under: 'guess too low' };

/** Stays on screen during the quiz: the baseline fact, and one stamp for each exhibit. */
export function createTally(root, baseline = '') {
  const stamps = el('ul', 'stamps'); const count = el('p', 'count'); const row = el('div', 'stamp-row'); row.append(count, stamps);
  root.replaceChildren(...(baseline ? [el('p', 'baseline', baseline)] : []), row);
  return {
    set(guesses) {
      count.textContent = `${guesses.size} of ${GUESSES.length} seen`;
      stamps.replaceChildren(...GUESSES.map((g) => { const v = guesses.get(g.factId); const kind = v === undefined ? 'todo' : v === null ? 'seen' : verdict(g, v); const li = el('li', kind); li.title = g.name; li.setAttribute('aria-label', `${g.name}: ${SAID[kind]}`); return li; }));
    },
  };
}
