/** The rules of the trip that need no picture: what comes next, and how the canoe moves. */

/** The paddling is short, and a question with three answers is asked on the water. The canoe goes into the answer. */
export const steers = (stop) => stop.guess?.options?.length === 3;
/** How far before the stop the canoe sets off, how far before it the answers float, and how far before the answers it waits. */
const RUN = 52, ANSWERS = 10, WAIT = 16;
/** On the short trip a new chapter is a line over the river, so before a question on the water the canoe sets off this much earlier: about two more seconds to read. */
export const EARLIER = 14;
/** The line that says how to steer, for a finger or for the arrow keys. */
export const steerHint = (touch) => `Your canoe paddles by itself. ${touch ? 'Hold a finger on the left or right of the river to steer.' : 'Steer with the arrow keys to pick up the words.'}`;
/** Where the canoe sets off. A stretch with things to pick up keeps its full length. */
export const startAt = (stop, goal) => (stop.floating ? 0 : goal - RUN);
export const answersAt = (goal) => goal - ANSWERS;
export const waitAt = (goal) => goal - ANSWERS - WAIT;
/** Where the question appears: at once, or after the last thing to pick up. */
export const askAt = (stop, goal) => Math.min(waitAt(goal) - 0.3, stop.floating ? stop.floating.items.at(-1).s + 1.7 : startAt(stop, goal));
/** The middle of the three answers' lanes, and the lane the canoe is in. */
export const LANES = [-4, 0, 4];
export const laneOf = (lat) => (lat < -2 ? 0 : lat > 2 ? 2 : 1);
/** Seconds the canoe must stay in front of one answer, after steering, before it goes in. */
export const SETTLE = 1.4;

/**
 * title, travel, guess, first card, second and third card, then mist to the next stop, or the end of the chapter and mist to the next one.
 * A stop without a guess, a second fact or a third fact skips that card. steer: the visitor can steer, so some questions are asked on the water.
 * light: the short trip, with no card between chapters. After the last stop: mist (close), the canoe comes to rest (arrive), the suitcase (bag), the guesses (recap, left out when there are none) and the last card (after).
 */
export function nextStep({ phase, i }, stops, steer = false, { light = false, recap = true } = {}) {
  const at = (p) => ({ phase: p, i }), final = i === stops.length - 1, last = stops[i + 1]?.chapter !== stops[i]?.chapter;
  switch (phase) {
    case 'title': return at('travel');
    case 'travel': return at(!stops[i].guess ? 'first' : steer && steers(stops[i]) ? 'ask' : 'guess');
    case 'ask': case 'guess': return at('first');
    case 'first': if (stops[i].factIds[1]) return at('second'); // falls through
    case 'second': if (stops[i].factIds[2]) return at('third'); // falls through
    case 'third': return at(last && !final && !light ? 'end' : 'leave');
    case 'mist': return { phase: 'travel', i: i + 1 };
    case 'close': return at('arrive');
    case 'arrive': return at('bag');
    case 'bag': return at(recap ? 'recap' : 'after');
    case 'recap': return at('after');
    default: return at(phase === 'leave' && final ? 'close' : 'mist'); // leave, end
  }
}

/** Milliseconds between frames to a safe step in seconds: never negative, never a leap after the tab was hidden. */
export const safeDt = (ms) => (ms > 0 ? Math.min(0.05, ms / 1000) : 0);

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/**
 * Moves the canoe one step and says whether it is at the goal.
 * b: { s: distance, lat: distance from the middle, v: speed, vx: sideways speed }. room: how far it may go from the middle.
 * free: it may stay anywhere across the river, and it stops at the goal and waits there. speed: a fixed speed instead of a goal. side: the bank the stop is on; the canoe moves to the other side to leave a view.
 */
export function drive(b, { go, goal = 0, dir = 0, fast, speed = 0, room, side = 1, calm, free }, dt) {
  if (go && calm) { Object.assign(b, { s: goal, v: 0, vx: 0, lat: clamp(-side * 1.5, -room, room) }); return true; }
  const want = go && !(free && b.s >= goal - 0.12) ? Math.min(fast ? 19 : 7.2, Math.max(0.6, (goal - b.s) * 1.1)) : speed;
  b.v += (want - b.v) * Math.min(1, dt * 2.2); b.s += b.v * dt;
  b.vx += ((go ? dir * 7.5 : 0) - b.vx) * Math.min(1, dt * 5); b.lat = clamp(b.lat + b.vx * dt, -room, room);
  if (go && !free && goal - b.s < 16) b.lat = clamp(b.lat + (-side * 1.5 - b.lat) * Math.min(1, dt * 1.2), -room, room);
  return Boolean(go && b.s >= goal - 0.12);
}

/** The index of the floating word the canoe is touching, or -1. taken: indexes already collected. */
export const wordAt = (words, taken, b) => words.findIndex((w, i) => !taken.has(i) && Math.abs(w.s - b.s) < 1.6 && Math.abs(w.lat - b.lat) < 2.7);
