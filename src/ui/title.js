/** The title card: a short and a full trip with their real length, or a saved trip to carry on. */
import { STOPS } from '../data/stops.js';
import { lengthOf } from '../data/route.js';

const NAME = { short: 'Short trip', full: 'Full trip' }, $ = (s) => document.querySelector(s);
const say = (b, big, small = '') => { b.replaceChildren(big, ...(small ? [' ', Object.assign(document.createElement('small'), { textContent: small })] : [])); b.hidden = false; };

/** saved: the saved trip (see journey/progress.js). choose: show the two trips even when one is saved. onGo gets {} to carry on, or { route, fresh: true } for a new trip. */
export function showTitle({ saved, ready, choose = false, onGo = () => {} }) {
  const start = $('#start'), other = $('#other'), carry = $('#carry'), at = STOPS.find((s) => s.reach === saved.reach), on = (b, fn) => { b.onclick = fn; };
  start.disabled = !ready; other.hidden = carry.hidden = true; carry.previousElementSibling.textContent = 'You can stop and come back later.'; if (!ready) return say(start, 'Loading the river…');
  const back = at && (saved.ended ? 'Back to the end of your trip' : `Continue from ${at.year}`), go = (route) => () => onGo({ route, fresh: true });
  if (at && !choose) { say(start, back, NAME[saved.route]); on(start, () => onGo({})); say(other, 'Start again'); on(other, () => { showTitle({ saved, ready, choose: true, onGo }); start.focus(); }); return; }
  for (const [b, route] of [[start, 'short'], [other, 'full']]) { say(b, NAME[route], lengthOf(route, STOPS)); on(b, go(route)); }
  if (at) { carry.previousElementSibling.textContent = 'A new trip empties your suitcase. '; say(carry, back); on(carry, () => onGo({})); }
}
