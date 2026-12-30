/**
 * The saved trip, kept in this browser under one key and nowhere else. Stops are saved by reach name and picked-up tiles by their word, never by position, so stops can be added.
 * A state is { reach: the furthest stop reached or null, stickers: Set of reach, tiles: Map reach → Set of words, guesses: Map reach → option index, slider number, or null when skipped }.
 */
export const KEY = 'upstream-trip';
const VERSION = 1;
export const empty = () => ({ reach: null, stickers: new Set(), tiles: new Map(), guesses: new Map() });

const list = (v) => (Array.isArray(v) ? v : []);
const pairs = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.entries(v) : []);
const fits = (g, v) => v === null || (g.options ? Number.isInteger(v) && v >= 0 && v < g.options.length : Number.isFinite(v) && v >= g.min && v <= g.max);

/** Reads saved text. Damaged or old data gives an empty trip, and anything about a stop or word that is not there is dropped. */
export function parse(text, stops) {
  const out = empty(); let data;
  try { data = JSON.parse(text); } catch { return out; }
  if (data?.version !== VERSION) return out;
  const byReach = new Map(stops.map((s) => [s.reach, s]));
  if (byReach.has(data.reach)) out.reach = data.reach;
  for (const r of list(data.stickers)) if (byReach.get(r)?.sticker) out.stickers.add(r);
  for (const [r, words] of pairs(data.tiles)) { const known = list(words).filter((w) => byReach.get(r)?.floating?.items.some((x) => x.word === w)); if (known.length) out.tiles.set(r, new Set(known)); }
  for (const [r, v] of pairs(data.guesses)) { const g = byReach.get(r)?.guess; if (g && fits(g, v)) out.guesses.set(r, v); }
  return out;
}
export const pack = ({ reach, stickers, tiles, guesses }) => JSON.stringify({ version: VERSION, reach, stickers: [...stickers], tiles: Object.fromEntries([...tiles].map(([r, w]) => [r, [...w]])), guesses: Object.fromEntries(guesses) });

// A browser may refuse storage, even to look at it; the trip then goes on without saving.
const own = () => localStorage;
export function load(stops, store = own) { try { return parse(store().getItem(KEY), stops); } catch { return empty(); } }
export function save(state, store = own) { try { store().setItem(KEY, pack(state)); } catch {} }
export function clear(store = own) { try { store().removeItem(KEY); } catch {} }

/** The reach to keep when the canoe is at stop i: going back to an earlier stop does not lose the place. */
export const furthest = (stops, saved, i) => (stops.findIndex((s) => s.reach === saved) > i ? saved : stops[i].reach);
