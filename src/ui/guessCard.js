import { factCard } from './factCard.js';
import { GUESSES, tally, verdict, VERDICTS } from '../data/guesses.js';
import { STORY } from '../story.js';

const el = (tag, className = '', text = '', props = {}) => Object.assign(document.createElement(tag), { className, textContent: text, ...props });

/** The question and a slider. onDone gets the number, or null when the visitor skips. */
export function questionCard(g, onDone) {
  const card = el('form', 'fact guess'); const id = `guess-${g.factId}`;
  const slider = el('input', '', '', { type: 'range', id, min: g.min, max: g.max, step: g.step, value: g.start });
  const out = el('output', 'guess-value'); out.htmlFor = id; out.setAttribute('aria-live', 'off'); // the slider already speaks its value
  const label = el('label', 'guess-label', 'Your guess', { htmlFor: id });
  const sync = () => { const text = g.show(Number(slider.value)); out.textContent = text; slider.setAttribute('aria-valuetext', text); };
  slider.addEventListener('input', sync); sync();
  const row = el('div', 'guess-row'); const skip = el('button', 'plain', 'Skip', { type: 'button' });
  row.append(el('button', 'main', 'Show me the data', { type: 'submit' }), skip);
  card.append(el('h2', 'claim', g.question), label, out, slider, el('p', 'starts', g.startsAt), row);
  card.addEventListener('submit', (e) => { e.preventDefault(); onDone(Number(slider.value)); });
  skip.addEventListener('click', () => onDone(null));
  return card;
}

/** The guess beside the data, then the full fact with its catch and sources. */
export function answerCard(g, guess, fact) {
  const wrap = el('div', 'answer'); const source = fact.basis === 'estimate' ? 'Estimate' : 'Data';
  if (guess !== null) {
    const box = el('section', 'result'); const bars = el('dl', 'compare');
    const at = (v) => `${((v - g.min) / (g.max - g.min)) * 100}%`;
    for (const [name, v, kind] of [['You', guess, 'you'], [source, g.answer, 'data']]) {
      const track = el('i', `track ${kind}`); track.setAttribute('aria-hidden', 'true'); track.style.setProperty('--at', at(v));
      bars.append(el('dt', '', name), track, el('dd', '', g.show(v)));
    }
    box.append(el('h2', 'verdict', VERDICTS[fact.basis][verdict(g, guess)], { tabIndex: -1 }), bars); wrap.append(box);
  }
  const card = factCard(fact, guess === null ? 'h2' : 'h3', { between: true }); if (guess === null) card.querySelector('.claim').tabIndex = -1;
  wrap.append(card); return wrap;
}

/** The end of the quiz: how the guesses compared. It speaks about these questions only, never about the world. */
export function summaryCard(guesses, onNext, nextTitle = '') {
  const n = tally(guesses); const card = el('article', 'fact summary'); const played = GUESSES.length - n.skipped - n.left;
  const lead = !played ? 'You have not guessed yet.' : n.better > played / 2 ? 'On these questions, the news is better than you guessed.' : n.worse > played / 2 ? 'On these questions, you are more hopeful than the data.' : `On these questions, ${n.close} of your ${played} guesses ${n.close === 1 ? 'was' : 'were'} close.`;
  const list = el('ul', 'recap');
  for (const g of GUESSES) {
    const v = guesses.get(g.factId); const li = el('li'); li.append(el('b', '', g.name));
    li.append(el('span', '', v === undefined ? 'Not visited yet' : v === null ? `Answer ${g.show(g.answer)}` : `You ${g.show(v)}, answer ${g.show(g.answer)}`)); list.append(li);
  }
  card.append(el('h2', 'claim', lead), list, el('p', 'catch', STORY.quizClosing));
  if (onNext) { const next = el('button', 'main', `Next: ${nextTitle}`, { type: 'button' }); next.addEventListener('click', onNext); card.append(next); }
  return card;
}
