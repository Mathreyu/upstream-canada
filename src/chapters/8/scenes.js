/** Chapter 8: the pictures, the music and the small pixel pictures of its stops, by reach name. All music is made in code from single notes and puffs of noise. */
import { burst, tone } from '../../journey/sound.js';
import toronto from './toronto.js';
import homes from './homes.js';
import windsor from './windsor.js';
import chilcotin from './chilcotin.js';
import iqaluit from './iqaluit.js';
import calgary from './calgary.js';
import edmonton from './edmonton.js';

export { ICONS } from './parts.js';
export const REACHES = { 'c8-toronto': toronto, 'c8-homes': homes, 'c8-windsor': windsor, 'c8-chilcotin': chilcotin, 'c8-iqaluit': iqaluit, 'c8-calgary': calgary, 'c8-edmonton': edmonton };

/* small sounds of each place */
const gull = (t) => { for (let i = 0; i < 2; i++) tone(1500 - i * 120, t + i * 0.24, { type: 'sine', a: 0.03, d: 0.18, g: 0.022, quiet: true, wet: 0.4, bend: [[0.06, 1900 - i * 120], [0.2, 1250]] }); };
const rain = (t, n) => burst(t + ((n * 0.31) % 0.1), { f: 4200 + (n % 3) * 500, to: 3000, q: 0.8, d: 0.34, g: 0.022 });
const lapping = (t) => burst(t, { f: 700, to: 250, q: 1.2, d: 0.5, g: 0.05 });
const ice = (t) => { burst(t, { f: 1800, to: 500, q: 6, d: 0.12, g: 0.1 }); burst(t + 0.19, { f: 1400, to: 420, q: 6, d: 0.09, g: 0.06 }); };
const rumble = (t) => burst(t, { f: 90, to: 140, q: 1.4, d: 2.6, g: 0.16 });
const wind = (t, g = 0.09) => burst(t, { f: 240, to: 560, q: 1.8, d: 3.2, g });
const chirp = (t) => { for (let i = 0; i < 3; i++) tone(2900 + i * 180, t + i * 0.11, { type: 'sine', a: 0.01, d: 0.08, g: 0.022, quiet: true, bend: [[0.05, 3500]] }); };
const goose = (t) => { for (let i = 0; i < 3; i++) tone(420 + (i % 2) * 70, t + i * 0.32, { type: 'sawtooth', a: 0.03, d: 0.16, g: 0.011, quiet: true, wet: 0.5, bend: [[0.08, 520 + (i % 2) * 60]] }); };

export const MOODS = {
  'c8-toronto': { pace: 0.29, chords: [[48, 55, 59, 64, 67], [45, 55, 60, 64, 69], [41, 53, 57, 60, 64], [43, 53, 57, 62, 67]], line: [2, null, 3, 4, null, 3, 1, null], voice: 'triangle', air: (t, n) => { if (n % 8 === 3) lapping(t); if (n % 31 === 9) gull(t); } },
  'c8-homes': { pace: 0.4, chords: [[45, 52, 57, 60, 64], [41, 48, 57, 60, 64], [43, 50, 55, 59, 64], [40, 52, 55, 59, 64]], line: [3, null, 2, null, 1, null, 2, null], voice: 'sine', air: rain },
  'c8-windsor': { pace: 0.33, chords: [[50, 57, 62, 64, 69], [47, 54, 59, 62, 66], [43, 50, 59, 62, 66], [45, 52, 59, 62, 64]], line: [4, 2, null, 3, null, 1, 2, null], voice: 'sine', air: (t, n) => { if (n % 17 === 4) ice(t); if (n % 24 === 11) rumble(t); } },
  'c8-chilcotin': { pace: 0.35, chords: [[40, 52, 59, 64, 66], [45, 52, 57, 64, 71], [43, 50, 55, 62, 69], [38, 50, 57, 64, 66]], line: [1, 2, 4, null, 3, null, null, 2], voice: 'triangle', air: (t, n) => { if (n % 27 === 5) wind(t, 0.07); if (n % 19 === 12) chirp(t); } },
  'c8-iqaluit': { pace: 0.6, chords: [[42, 54, 61, 66, 68], [38, 50, 57, 66, 69], [40, 52, 59, 64, 71], [37, 49, 56, 64, 68]], line: [4, null, null, 3, null, null, 2, null], voice: 'sine', air: (t, n) => { if (n % 9 === 2) wind(t); } },
  'c8-calgary': { pace: 0.31, chords: [[45, 57, 61, 64, 69], [42, 54, 61, 64, 69], [50, 57, 62, 66, 69], [40, 56, 59, 64, 69]], line: [1, 2, null, 4, null, 3, 2, null], voice: 'triangle', air: (t, n) => { if (n % 6 === 2) lapping(t); if (n % 29 === 13) chirp(t); } },
  'c8-edmonton': { pace: 0.44, chords: [[43, 55, 59, 62, 69], [40, 52, 59, 62, 67], [48, 55, 59, 64, 67], [50, 57, 62, 64, 69]], line: [1, null, 2, null, 3, null, 4, null], voice: 'triangle', air: (t, n) => { if (n % 37 === 14) goose(t); if (n % 13 === 6) lapping(t); } },
};
