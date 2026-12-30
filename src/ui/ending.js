/** The cards at the end of the trip. They only show content and report clicks; the trip decides what happens next. */
import facts from '../data/facts.json';
import { verdict } from '../data/guesses.js';
import { STORY } from '../story.js';
import { amount } from './stopCards.js';

const el = (tag, className = '', text = '', props = {}) => Object.assign(document.createElement(tag), { className, textContent: text, ...props });
const button = (className, text, onClick) => { const b = el('button', className, text, { type: 'button' }); b.addEventListener('click', onClick); return b; };
const card = (name, title, ...kids) => { const c = el('article', `card ${name}`); c.append(el('p', 'tag', 'The end of the trip'), el('h2', '', title, { tabIndex: -1 }), ...kids); return c; };
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** One row for each question the visitor met, in river order. guesses: Map reach → option index, slider number, or null when skipped. A guess at a hard stop is listed, but never counted. */
export function recap(guesses, stops) {
  return stops.filter((s) => s.guess && guesses.has(s.reach)).map(({ guess: g, reach, year, chapter, quiet, factIds }) => {
    const v = guesses.get(reach), show = (x) => (g.options ? g.options[x] : amount(g, x)), good = v === (g.right ?? g.answer) ? 'right' : !g.options && verdict(g, v) === 'close' && 'close';
    return { reach, year, chapter, question: g.question, you: v === null ? null : show(v), answer: show(g.right ?? g.answer), label: !g.measured && facts.find((f) => f.id === factIds[0]).basis === 'estimate' ? 'Estimate' : 'Answer', result: v === null ? 'skipped' : good || 'off', counted: v !== null && !quiet };
  });
}
export const count = (rows) => { const made = rows.filter((r) => r.counted); return { made: made.length, good: made.filter((r) => ['right', 'close'].includes(r.result)).length }; };
function sum(rows) {
  const { made, good } = count(rows);
  if (!made) return 'The questions you saw, with their answers';
  if (!good) return `You made ${plural(made, 'guess', 'guesses')}.`;
  return made === 1 ? 'Your guess was right or close.' : `${good} of your ${made} guesses ${good === 1 ? 'was' : 'were'} right or close.`;
}

/** The words shown while the canoe comes to rest. */
export const arrival = () => [el('p', 'tag', 'Your canoe comes to rest.'), el('p', '', 'This is a river in our time, drawn for this story. It is not one real place.')];
/** things: what is in the suitcase, already drawn. */
export const bagCard = (things, onNext) => card('bag', 'Your suitcase', ...things, button('go', 'Next', onNext));

/** More rows than this are folded by chapter; fewer are folded as one list. */
const OPEN = 10;
export function recapCard(rows, onNext) {
  const line = (r) => {
    const li = el('li'), said = (name, text, kind) => { const p = el('p', kind); p.append(el('span', '', `${name}: `), el('b', '', text)); return p; };
    li.append(el('p', 'asked', `${r.year} · ${r.question}`)); if (r.you !== null) { const p = said('You', r.you, 'you'); if (r.counted && r.result !== 'off') p.append(' ', el('span', 'mark', r.result === 'right' ? 'Right' : 'Close')); li.append(p); }
    li.append(said(r.label, r.answer, 'real')); return li;
  };
  const list = (part) => { const ul = el('ul', 'guesses'); ul.append(...part.map(line)); return ul; };
  const fold = (n) => { const part = rows.filter((r) => r.chapter === n), d = el('details'), s = el('summary'); s.append(el('span', '', `Chapter ${n}: ${STORY.chapters[n - 1].title}`), ' ', el('small', '', plural(part.length, 'question'))); d.append(s, list(part)); return d; };
  const whole = () => { const d = el('details'); d.append(el('summary', '', `See ${plural(rows.length, 'question')} and answer${rows.length === 1 ? '' : 's'}`), list(rows)); return d; };
  const aside = rows.filter((r) => r.you !== null && !r.counted).map((r) => r.year);
  return card('recap', sum(rows), ...(rows.length > OPEN ? [...new Set(rows.map((r) => r.chapter))].map(fold) : [whole()]), ...(aside.length ? [el('p', 'small', `The guess${aside.length > 1 ? 'es' : ''} in ${aside.join(' and ')} ${aside.length > 1 ? 'are' : 'is'} listed but not counted.`)] : []), button('go', 'Next', onNext));
}

/** Practical pages, each with one plain line. */
export function furtherList() { const ul = el('ul', 'further'); ul.append(...STORY.further.map((l) => { const li = el('li'); li.append(el('a', '', l.name, { href: l.url, target: '_blank', rel: 'noopener' }), el('span', '', l.about)); return li; })); return ul; }
/** route: the trip that just ended. length: how long the full trip is. */
export function afterCard({ route, length, onFull, onAgain, onText }) {
  const c = card('after', STORY.takeaway, el('p', '', STORY.quizClosing), el('h3', '', 'If you want to go further'), furtherList()), again = 'Start again';
  if (route === 'short') c.append(el('p', '', `The full trip has ${length}. Your suitcase stays with you.`), button('go', 'Travel the full trip', onFull), button('link', again, onAgain)); else c.append(button('go', again, onAgain));
  c.append(button('link', 'Read it as text', onText)); return c;
}
