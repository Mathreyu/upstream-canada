/** How often to draw, and when to lower the detail. No picture needed, so it can be tested. */

/** While someone reads a card on a phone, half the pictures are enough: it saves battery and keeps the phone cool. */
export const READING = 30, SETTLED = 2600;
export const calmEnough = ({ lite, phase, since }) => lite && phase === 'stop' && since > SETTLED;

/**
 * Lowers the detail (level 0 to 3) on a device that cannot keep up. feed() gets the milliseconds of each frame and returns the level.
 * Some phones hold every page at 30 pictures a second, for example an iPhone in Low Power Mode. Less detail does not help there,
 * so when two steps down change nothing, the full detail comes back and 30 a second counts as good.
 */
export function makePace() {
  let level = 0, slow = 0, limit = 27, mid = 16, trial = null;
  return {
    get level() { return level; },
    feed(ms) {
      if (!(ms > 0) || ms >= 300) return level;
      mid += (ms - mid) * 0.08;
      if (trial && ++trial.n >= 50) {
        const { from, was } = trial; trial = null;
        if (mid > was * 0.9 && mid > 30 && mid < 37) { if (level - from >= 2 || level === 3) { level = from; limit = 40; slow = 0; return level; } trial = { from, was, n: -1000 }; }
      }
      slow = ms > limit ? slow + 1 : Math.max(0, slow - 0.6);
      if (slow > 40 && level < 3) { trial = trial ? { ...trial, n: 0 } : { from: level, was: mid, n: 0 }; level++; slow = 0; }
      return level;
    },
  };
}
