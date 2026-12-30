/** The title card: how long the trip is, and whether to get in or to carry on a saved trip. saved: the furthest reach of a saved trip, or null. */
import { STOPS } from '../data/stops.js';

export function showTitle({ saved, ready }) {
  const start = document.querySelector('#start'), fresh = document.querySelector('#fresh'), at = STOPS.find((s) => s.reach === saved);
  document.querySelector('#length').textContent = `${STOPS.length} stops, about 45 minutes. You can stop and come back later.`;
  start.disabled = !ready; start.textContent = !ready ? 'Loading the river…' : at ? `Carry on from ${at.year}` : 'Get in the canoe';
  fresh.hidden = !(ready && at);
}
