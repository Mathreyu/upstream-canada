/** The cards beside the river. They only show content and report clicks; the trip decides what happens next. */
import { factCard } from './factCard.js';
import { verdict } from '../data/guesses.js';
import { STORY } from '../story.js';

const el = (tag, className = '', text = '', props = {}) => Object.assign(document.createElement(tag), { className, textContent: text, ...props });
const heading = (text) => el('h2', '', text, { tabIndex: -1 });
const go = (text, onClick) => { const b = el('button', 'go', text, { type: 'button' }); b.addEventListener('click', onClick); return b; };

const num = (n) => Number(n).toLocaleString('en-CA');

/** The question. onDone gets the option's index, the slider's number, or null when the visitor skips. steer: the answers also float ahead on the river, with letters. */
export function guessCard(stop, onDone, { steer = false } = {}) {
  const g = stop.guess; const card = el('form', 'card guess');
  card.append(el('p', 'tag', `${stop.year} · ${stop.place}`), heading(g.question));
  if (g.options) {
    const row = el('div', 'picks');
    g.options.forEach((text, i) => { const b = el('button', '', text, { type: 'button' }); if (steer) b.prepend(el('b', 'letter', 'ABC'[i]), ' '); b.dataset.pick = i; b.addEventListener('click', () => onDone(i)); row.append(b); });
    if (steer) { card.classList.add('steer'); card.append(el('p', 'how', 'Steer into A, B or C, or press one.')); }
    card.append(row);
  } else {
    const slider = el('input', '', '', { type: 'range', min: g.min, max: g.max, step: g.step ?? 1, value: g.start, id: 'guess' }); slider.setAttribute('value', g.start);
    const number = el('b', '', num(g.start)); const out = el('output', ''); out.htmlFor = 'guess'; out.setAttribute('aria-live', 'off');
    const unit = el('span'); out.replaceChildren(number, unit);
    const sync = () => { const word = Number(slider.value) === 1 && g.one ? g.one : g.label; number.textContent = num(slider.value); unit.textContent = ` ${word}`; slider.setAttribute('aria-valuetext', `${num(slider.value)} ${word}`); };
    slider.setAttribute('aria-label', 'Your guess'); slider.addEventListener('input', sync); sync();
    const row = el('div', 'slide'); row.append(out, slider, el('button', 'go', 'That is my guess', { type: 'submit' })); card.append(row);
  }
  card.addEventListener('submit', (e) => { e.preventDefault(); if (!g.options) onDone(Number(card.querySelector('input').value)); });
  const skip = el('button', 'link skip', 'Show me the answer', { type: 'button' }); skip.addEventListener('click', () => onDone(null)); card.append(skip);
  return card;
}

const low = (s) => s[0].toLowerCase() + s.slice(1);
/** A slider's number with its unit. */
export const amount = (g, n) => `${num(n)} ${n === 1 && g.one ? g.one : g.label}`;
/** The guess and the answer, above the answer card. It never judges them, and it gives the answer first because the fact may headline another figure. */
function said({ guess: g }, guess, basis) {
  if (!g) return '';
  if (g.options && guess === g.right) return `Yes: ${low(g.options[guess])}.`;
  const real = `${basis === 'estimate' ? 'The estimate' : 'The answer'}: ${g.options ? low(g.options[g.right]) : amount(g, g.answer)}.`;
  if (guess === null) return real;
  if (g.options) return `You guessed “${g.options[guess]}”. ${real}`;
  return `${verdict(g, guess) === 'close' ? 'Close. ' : ''}You guessed ${amount(g, guess)}. ${real}`;
}
function answer(tag, fact, button) {
  const card = factCard(fact); card.classList.add('card'); card.querySelector('.claim').tabIndex = -1;
  if (fact.claim.length + fact.catch.length > 420) card.classList.add('long'); // gets more of a small screen, so the catch is not cut off
  card.prepend(el('p', 'tag said', tag)); card.append(button); return card;
}
const onward = (stop) => (stop.sticker ? 'Take the sticker and paddle on' : 'Paddle on');
export function firstCard(stop, guess, fact, onNext) {
  const result = said(stop, guess, stop.guess?.measured ? 'measured' : fact.basis), card = answer(result || stop.line || `${stop.year} · ${stop.place}`, fact, go(stop.factIds[1] ? 'Next' : onward(stop), onNext));
  if (result && stop.line) card.querySelector('.said').after(el('p', 'tag', stop.line)); // a stop with a guess and a line shows both
  return card;
}
/** The second card (n = 1) or the third (n = 2). */
export const laterCard = (stop, n, fact, onNext) => answer(n === 1 ? stop.second : stop.third, fact, go(stop.factIds[n + 1] ? 'Next' : onward(stop), onNext));

/** The words that open a chapter without an end card before it: chapter 1, and every chapter of the short trip. */
export function chapterStart(n = 1) { const c = STORY.chapters[n - 1]; return [el('p', 'tag', `Chapter ${c.n}: ${c.title}`), el('p', '', c.intro)]; }

/** Between two chapters. stops: the stops of the next chapter, or none when it is not built. The end of the whole trip is in ending.js. */
export function endCard({ chapter, stops, onNext, onAgain, onText }) {
  const card = el('article', 'card end'), next = STORY.chapters[chapter]; const link = (text, fn) => { const b = el('button', 'link', text, { type: 'button' }); b.addEventListener('click', fn); return b; };
  card.append(el('p', 'tag', `End of chapter ${chapter}`), heading(`Next: ${next.title}`), el('p', '', next.intro));
  if (stops.length) card.append(el('p', '', `${stops.length} more stops, from ${stops[0].year} to ${stops.at(-1).year}.`), go(`Paddle on to ${stops[0].year}`, onNext), link('Travel this chapter again', onAgain), link('Read it as text', onText));
  else card.append(el('p', '', 'This chapter is not built yet. You can already read all of its facts as text.'), go('Read it as text', onText), link('Travel this chapter again', onAgain));
  return card;
}
