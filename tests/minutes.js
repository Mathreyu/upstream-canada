/**
 * How long a route takes, from the real movement code and the words on the cards. Used by the tests, so the times on the title card stay true.
 * Reading at 180 words a minute, 4 seconds to choose one of three answers and 6 for a slider. Nobody steers, hurries or rests. Sources are not read.
 */
import facts from '../src/data/facts.json';
import { REACHES } from '../src/journey/scenes.js';
import { EARLIER, askAt, drive, startAt, steers, waitAt } from '../src/journey/steps.js';
import { afterCard, bagCard } from '../src/ui/ending.js';
import { chapterStart, endCard, firstCard, guessCard, laterCard } from '../src/ui/stopCards.js';

const fact = (id) => facts.find((f) => f.id === id), nop = () => {};
const read = (node) => { const n = node.cloneNode(true); n.querySelectorAll('.sources, .skip, .link, .go').forEach((e) => e.remove()); return [...n.querySelectorAll('p, h2, h3, button, li, span, strong, b, output')].filter((e) => !e.children.length || e.matches('.catch, .figure') ? !e.parentElement.closest('.catch, .figure, button, output') : false).map((e) => e.textContent).join(' ').split(/\s+/).filter(Boolean).length / 3; };
const paddle = (from, to, opt = {}) => { const b = { s: from, lat: 0, v: 0, vx: 0 }; let t = 0; while (t < 90 && !drive(b, { go: true, goal: to, room: 10, side: 1, ...opt }, 1 / 60) && !(opt.until && b.s >= opt.until)) t += 1 / 60; return t; };
/** Seconds of mist between two stops, and of paddling away. */
const MIST = 2.3, LEAVE = 3;

/** light: the short trip. A new chapter is one line over the river; it is read while the canoe paddles, and the question waits for it. */
export function seconds(stops, { light = false } = {}) {
  let t = 0;
  stops.forEach((s, i) => {
    const { stop } = REACHES[s.reach], wet = steers(s), fresh = s.chapter !== stops[i - 1]?.chapter, line = document.createElement('div'); if (fresh && light && i) line.append(...chapterStart(s.chapter));
    const go = paddle(startAt(s, stop) - (fresh && light && i && wet ? EARLIER : 0), wet ? waitAt(stop) : stop, wet ? { free: true, until: fresh && light && i ? waitAt(stop) - 2 : askAt(s, stop) } : {});
    t += (i ? MIST : 0) + Math.max(go, read(line) - MIST);
    if (s.guess) t += read(guessCard(s, nop, { steer: wet })) + (wet ? 4 + paddle(waitAt(stop), stop) : 6);
    t += read(firstCard(s, null, fact(s.factIds[0]), nop)); s.factIds.slice(1).forEach((id, n) => { t += read(laterCard(s, n + 1, fact(id), nop)); });
    const next = stops[i + 1]; t += !light && next && next.chapter !== s.chapter ? read(endCard({ chapter: s.chapter, stops: stops.filter((x) => x.chapter === next.chapter), onNext: nop, onAgain: nop, onText: nop })) : LEAVE;
  });
  return t + MIST + 8 + read(bagCard([], nop)) + read(afterCard({ route: light ? 'short' : 'full', length: '', onFull: nop, onAgain: nop, onText: nop })); // 8: the canoe comes to rest. The lists in the suitcase and of the guesses are not timed
}
