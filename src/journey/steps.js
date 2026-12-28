/** The rules of the trip that need no picture: what comes next, and how the canoe moves. */

/**
 * title, travel, guess, first card, second and third card, then mist to the next stop, or the end of the chapter and mist to the next one.
 * A stop without a guess, a second fact or a third fact skips that card.
 */
export function nextStep({ phase, i }, stops) {
  const at = (p) => ({ phase: p, i }), last = stops[i + 1]?.chapter !== stops[i]?.chapter;
  switch (phase) {
    case 'title': return at('travel');
    case 'travel': return at(stops[i].guess ? 'guess' : 'first');
    case 'guess': return at('first');
    case 'first': if (stops[i].factIds[1]) return at('second'); // falls through
    case 'second': if (stops[i].factIds[2]) return at('third'); // falls through
    case 'third': return at(last ? 'end' : 'leave');
    case 'mist': return { phase: 'travel', i: i + 1 };
    default: return at('mist'); // leave, end
  }
}

/** Milliseconds between frames to a safe step in seconds: never negative, never a leap after the tab was hidden. */
export const safeDt = (ms) => (ms > 0 ? Math.min(0.05, ms / 1000) : 0);

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/**
 * Moves the canoe one step and says whether it is at the goal.
 * b: { s: distance, lat: distance from the middle, v: speed, vx: sideways speed }. room: how far it may go from the middle.
 * speed: a fixed speed instead of a goal. side: the bank the stop is on; the canoe moves to the other side to leave a view.
 */
export function drive(b, { go, goal = 0, dir = 0, fast, speed = 0, room, side = 1, calm }, dt) {
  if (go && calm) { Object.assign(b, { s: goal, v: 0, vx: 0, lat: clamp(-side * 1.5, -room, room) }); return true; }
  const want = go ? Math.min(fast ? 19 : 7.2, Math.max(0.6, (goal - b.s) * 1.1)) : speed;
  b.v += (want - b.v) * Math.min(1, dt * 2.2); b.s += b.v * dt;
  b.vx += ((go ? dir * 7.5 : 0) - b.vx) * Math.min(1, dt * 5); b.lat = clamp(b.lat + b.vx * dt, -room, room);
  if (go && goal - b.s < 16) b.lat = clamp(b.lat + (-side * 1.5 - b.lat) * Math.min(1, dt * 1.2), -room, room);
  return Boolean(go && b.s >= goal - 0.12);
}

/** The index of the floating word the canoe is touching, or -1. taken: indexes already collected. */
export const wordAt = (words, taken, b) => words.findIndex((w, i) => !taken.has(i) && Math.abs(w.s - b.s) < 1.6 && Math.abs(w.lat - b.lat) < 2.7);
