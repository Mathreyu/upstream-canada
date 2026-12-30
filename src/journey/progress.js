/**
 * The saved trip, kept in this browser under one key and nowhere else. Stops are saved by reach name, picked-up tiles and chosen answers by their words, never by position, so stops can be added and answers reordered.
 * A state is { route: 'full' or 'short', ended: whether the end of the trip was reached, reach: the furthest stop reached or null, stickers: Set of reach, tiles: Map reach → Set of words, guesses: Map reach → option index, slider number, or null when skipped }.
 */
export const KEY = 'upstream-trip';
const VERSION = 2; // version 1 had no route and saved a chosen answer as its index
export const empty = () => ({ route: 'full', ended: false, reach: null, stickers: new Set(), tiles: new Map(), guesses: new Map() });

const list = (v) => (Array.isArray(v) ? v : []);
const pairs = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.entries(v) : []);
/** A saved guess as the trip uses it, or undefined when it does not fit the question. */
function guessOf(g, v, version) {
  if (v === null) return null;
  if (g.options) { const i = version === 1 ? v : typeof v === 'string' ? g.options.indexOf(v) : -1; return Number.isInteger(i) && i >= 0 && i < g.options.length ? i : undefined; }
  return Number.isFinite(v) && v >= g.min && v <= g.max ? v : undefined;
}

/** Reads saved text. Damaged or old data gives an empty trip, and anything about a stop or word that is not there is dropped. */
export function parse(text, stops) {
  const out = empty(); let data;
  try { data = JSON.parse(text); } catch { return out; }
  if (![1, VERSION].includes(data?.version)) return out;
  const byReach = new Map(stops.map((s) => [s.reach, s]));
  if (byReach.has(data.reach)) out.reach = data.reach;
  if (data.route === 'short') out.route = 'short';
  out.ended = data.ended === true && out.reach !== null;
  for (const r of list(data.stickers)) if (byReach.get(r)?.sticker) out.stickers.add(r);
  for (const [r, words] of pairs(data.tiles)) { const known = list(words).filter((w) => byReach.get(r)?.floating?.items.some((x) => x.word === w)); if (known.length) out.tiles.set(r, new Set(known)); }
  for (const [r, v] of pairs(data.guesses)) { const g = byReach.get(r)?.guess, known = g && guessOf(g, v, data.version); if (known !== undefined) out.guesses.set(r, known); }
  return out;
}
export function pack({ route, ended, reach, stickers, tiles, guesses }, stops) {
  const said = ([r, v]) => [r, stops.find((s) => s.reach === r)?.guess?.options?.[v] ?? v];
  return JSON.stringify({ version: VERSION, route, ended, reach, stickers: [...stickers], tiles: Object.fromEntries([...tiles].map(([r, w]) => [r, [...w]])), guesses: Object.fromEntries([...guesses].map(said)) });
}

// A browser may refuse storage, even to look at it; the trip then goes on without saving.
const own = () => localStorage;
export function load(stops, store = own) { try { return parse(store().getItem(KEY), stops); } catch { return empty(); } }
export function save(state, stops, store = own) { try { store().setItem(KEY, pack(state, stops)); } catch {} }
export function clear(store = own) { try { store().removeItem(KEY); } catch {} }

/** The reach to keep when the canoe is at stop i: going back to an earlier stop does not lose the place. */
export const furthest = (stops, saved, i) => (stops.findIndex((s) => s.reach === saved) > i ? saved : stops[i].reach);
