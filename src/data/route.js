/** The two trips, full and short, and how long each one takes. */
import facts from './facts.json';
import { SHORT } from './short.js';

const firstCard = ({ second, third, ...stop }) => ({ ...stop, factIds: stop.factIds.slice(0, 1) });
/** The stops of a trip. extra: the reach of one more stop to visit on the short trip, with all its cards. */
export const tripOf = (route, stops, extra) => (route !== 'short' ? stops : stops.filter((s) => SHORT.includes(s.reach) || s.reach === extra).map((s) => (SHORT.includes(s.reach) ? firstCard(s) : s)));

const byId = new Map(facts.map((f) => [f.id, f])), words = (...t) => t.filter(Boolean).join(' ').split(/\s+/).length;
/** Minutes for a trip: words at 180 a minute, about 17 seconds of river and mist for each stop, 5 to choose an answer, 40 at the end, and 10 for each card between chapters, which the short trip does not have. A test holds it against the real movement code. */
export const minutes = (stops, light = false) => (40 + (light ? 0 : 10 * new Set(stops.map((s) => s.chapter)).size) + stops.reduce((t, s) => t + 17 + (s.guess ? 5 + words(s.guess.question, ...(s.guess.options ?? [])) / 3 : 0) + (s.line ? words(s.line) / 3 : 0) + s.factIds.map((id) => byId.get(id)).reduce((n, f) => n + words(f.claim, f.value, f.year, f.region, f.catch) / 3, 0), 0)) / 60;
/** "52 stops, about 55 minutes": the long trip to the nearest five minutes. */
export function lengthOf(route, stops) { const trip = tripOf(route, stops), m = minutes(trip, route === 'short'); return `${trip.length} stops, about ${route === 'short' ? Math.round(m) : Math.round(m / 5) * 5} minutes`; }
