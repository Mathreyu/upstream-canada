/** Chapter 3: the pictures, the music and the small pixel pictures of its stops, by reach name. */
import { paint } from '../../journey/kit.js';
import { bird, burst, creak, crackle, cricket, tone, wind } from '../../journey/sound.js';
import grandpre from './grandpre.js';
import bawating from './bawating.js';
import quebec from './quebec.js';
import halifax from './halifax.js';
import queenston from './queenston.js';
import mackinac from './mackinac.js';

export const REACHES = { 'c3-1755': grandpre, 'c3-1763': bawating, 'c3-1774': quebec, 'c3-1792': halifax, 'c3-1793': queenston, 'c3-1815': mackinac };

/* small sounds of the places: fast water, a gull, a church bell of no known tune, a rope and a wooden hull */
const rush = (t) => burst(t, { f: 720, to: 980, q: 0.6, d: 1.5, g: 0.09 });
const gull = (t) => { for (let i = 0; i < 3; i++) tone(1250, t + i * 0.34, { type: 'sine', a: 0.03, d: 0.24, g: 0.026, quiet: true, wet: 0.5, bend: [[0.08, 1620], [0.26, 1080]] }); };
const bell = (t) => { for (const [f, g] of [[392, 0.05], [784, 0.024], [1064, 0.014], [1570, 0.008]]) tone(f, t, { type: 'sine', a: 0.004, d: 2.6, g, quiet: true, wet: 0.5 }); };
const wash = (t) => burst(t, { f: 520, to: 240, q: 0.8, d: 0.9, g: 0.07 });
const lap = (t) => burst(t, { f: 420, to: 240, q: 1.2, d: 0.7, g: 0.07 });
export const MOODS = {
  'c3-1755': { pace: 0.6, chords: [[40, 52, 55, 59, 64], [45, 52, 57, 60, 64], [36, 52, 55, 60, 64], [47, 54, 59, 62, 66]], line: [2, null, null, null, 1, null, null, null], voice: 'sine', air: (t, n) => { if (n % 12 === 5) wind(t); if (n % 9 === 2) lap(t); } },
  'c3-1763': { pace: 0.28, chords: [[45, 57, 61, 64, 69], [50, 57, 62, 66, 69], [42, 57, 61, 66, 69], [52, 56, 59, 64, 68]], line: [1, 2, 4, null, 3, null, 2, null], voice: 'triangle', air: (t, n) => { if (n % 4 === 0) rush(t); if (n % 31 === 12) bird(t, 1); } },
  'c3-1774': { pace: 0.25, chords: [[48, 60, 64, 67, 72], [43, 59, 62, 67, 71], [45, 60, 64, 69, 72], [41, 57, 60, 65, 69]], line: [1, 3, 2, null, 4, 3, null, 2], voice: 'triangle', air: (t, n) => { if (n % 27 === 8) gull(t); if (n % 64 === 0) bell(t); if (n % 13 === 6) lap(t); } },
  'c3-1792': { pace: 0.62, chords: [[43, 50, 55, 58, 62], [39, 51, 55, 58, 63], [36, 51, 55, 60, 63], [38, 50, 57, 60, 66]], line: [1, null, null, 2, null, null, null, null], voice: 'sine', air: (t, n) => { if (n % 13 === 6) wind(t); if (n % 17 === 9) creak(t); } },
  'c3-1793': { pace: 0.54, chords: [[40, 52, 55, 59, 64], [36, 52, 55, 60, 64], [45, 52, 57, 60, 64], [47, 54, 57, 62, 66]], line: [1, null, null, null, 3, null, null, null], voice: 'sine', air: (t, n) => { if (n % 13 === 5) wind(t); if (n % 9 === 2) wash(t); } },
  'c3-1815': { pace: 0.38, chords: [[42, 54, 57, 61, 66], [38, 54, 57, 62, 66], [45, 52, 57, 61, 64], [40, 52, 56, 59, 64]], line: [1, null, 3, null, 4, 2, null, null], voice: 'triangle', air: (t, n) => { if (n % 4 < 2) cricket(t); if (n % 5 === 3) crackle(t); if (n % 11 === 7) lap(t); } },
};

export const ICONS = {
  /** A whitefish over the water. */
  'c3-fish': () => paint(20, 20, (p) => {
    p(0, 0, 20, 20, '#8fd0ea'); p(0, 6, 20, 14, '#1c7c93'); p(1, 8, 5, 1, '#5fb3c6'); p(12, 17, 6, 1, '#5fb3c6'); p(2, 17, 4, 1, '#5fb3c6');
    p(5, 10, 9, 5, '#e4ebee'); p(4, 11, 1, 3, '#e4ebee'); p(3, 12, 1, 1, '#e4ebee'); p(6, 9, 6, 1, '#7f97a3'); p(5, 10, 9, 1, '#a9bcc6'); p(14, 11, 2, 3, '#c6d3d9'); p(16, 9, 2, 3, '#7f97a3'); p(16, 13, 2, 3, '#7f97a3'); p(8, 7, 3, 2, '#7f97a3'); p(8, 15, 2, 1, '#7f97a3'); p(5, 11, 1, 1, '#14213d'); p(7, 11, 1, 3, '#a9bcc6'); p(6, 14, 7, 1, '#ffffff');
  }),
  /** A church tower with a pointed roof, over the roofs of a town. */
  'c3-spire': () => paint(20, 20, (p) => {
    p(0, 0, 20, 20, '#6fbdf0'); p(1, 4, 4, 1, '#ffffff'); p(2, 3, 3, 1, '#ffffff'); p(14, 6, 5, 1, '#ffffff'); p(0, 17, 20, 3, '#7b746c');
    p(9, 1, 2, 2, '#b9c4cc'); p(8, 3, 4, 2, '#b9c4cc'); p(8, 5, 4, 1, '#8f99a3'); p(7, 6, 6, 11, '#efe6d4'); p(11, 6, 2, 11, '#cfc4ae'); p(9, 8, 2, 3, '#33445a'); p(9, 13, 2, 4, '#7a3f30');
    p(1, 13, 5, 4, '#d8cfbc'); p(1, 11, 5, 2, '#8a5a48'); p(2, 14, 1, 2, '#33445a'); p(4, 14, 1, 2, '#33445a'); p(14, 12, 5, 5, '#e2dac8'); p(14, 10, 5, 2, '#6f6a68'); p(15, 13, 1, 2, '#33445a'); p(17, 13, 1, 2, '#33445a');
  }),
};
