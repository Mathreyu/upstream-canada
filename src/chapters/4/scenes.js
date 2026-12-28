/** Chapter 4: the pictures, the music and the small pixel pictures of its stops, by reach name. */
import { paint } from '../../journey/kit.js';
import { bird, burst, chop, creak, tone, wind } from '../../journey/sound.js';
import r1793 from './1793.js';
import r1837 from './1837.js';
import r1847 from './1847.js';
import r1848 from './1848.js';
import r1867 from './1867.js';

export const REACHES = { 'c4-1793': r1793, 'c4-1837': r1837, 'c4-1847': r1847, 'c4-1848': r1848, 'c4-1867': r1867 };

/* small sounds of the places */
const lap = (t) => burst(t, { f: 520, to: 240, q: 0.8, d: 0.9, g: 0.07 });
const gull = (t) => { for (let i = 0; i < 3; i++) tone(1250 - i * 60, t + i * 0.3, { type: 'triangle', a: 0.03, d: 0.2, g: 0.014, quiet: true, wet: 0.7, bend: [[0.07, 1560 - i * 60], [0.22, 1080]] }); };
const harness = (t) => { for (let i = 0; i < 2; i++) tone(3150 + i * 420, t + i * 0.05, { type: 'sine', a: 0.003, d: 0.16, g: 0.011, quiet: true, wet: 0.2 }); };
const tick = (t) => tone(1900, t, { type: 'sine', a: 0.004, d: 0.06, g: 0.02, quiet: true, wet: 0.8, bend: [[0.04, 900]] });

export const MOODS = {
  'c4-1793': { pace: 0.54, chords: [[40, 52, 55, 59, 64], [36, 52, 55, 60, 64], [45, 52, 57, 60, 64], [47, 54, 57, 62, 66]], line: [1, null, null, null, 3, null, null, null], voice: 'sine', air: (t, n) => { if (n % 13 === 5) wind(t); if (n % 9 === 2) lap(t); } },
  'c4-1837': { pace: 0.6, chords: [[43, 50, 55, 58, 62], [39, 51, 55, 58, 63], [36, 51, 55, 60, 63], [38, 50, 54, 57, 62]], line: [4, null, null, 2, null, null, null, null], voice: 'sine', air: (t, n) => { if (n % 12 === 7) wind(t); } },
  'c4-1847': { pace: 0.5, chords: [[41, 53, 57, 60, 67], [38, 53, 57, 62, 65], [46, 53, 58, 62, 65], [36, 52, 55, 60, 67]], line: [null, null, 1, null, null, null, 2, null], voice: 'sine', air: (t, n) => { if (n % 7 === 3) lap(t); if (n % 31 === 12) gull(t); if (n % 22 === 17) creak(t); } },
  'c4-1848': { pace: 0.26, chords: [[45, 57, 61, 64, 69], [50, 57, 62, 66, 69], [42, 57, 61, 66, 69], [40, 56, 59, 64, 68]], line: [2, 3, 4, null, 3, 1, 2, null], voice: 'triangle', air: (t, n) => { if (n % 32 < 18 && n % 2 === 0) harness(t); if (n % 41 === 23) tick(t); } },
  'c4-1867': { pace: 0.29, chords: [[46, 58, 62, 65, 70], [51, 58, 63, 67, 70], [43, 58, 62, 67, 70], [41, 57, 60, 65, 69]], line: [1, null, 2, 4, 3, null, 1, 3], voice: 'triangle', air: (t, n) => { if (n % 33 === 8) bird(t, n % 3); if (n % 48 > 40 && n % 2) chop(t); if (n % 27 === 19) lap(t); } },
};

export const ICONS = {
  'c4-sleigh': () => paint(20, 20, (p) => {
    p(0, 0, 20, 20, '#7fc0ea'); p(0, 15, 20, 5, '#f4f8fd'); p(0, 15, 20, 1, '#d2e4f0'); p(3, 14, 14, 1, '#3a2a26'); p(17, 12, 1, 2, '#3a2a26'); p(18, 10, 1, 2, '#3a2a26'); p(5, 12, 1, 2, '#3a2a26'); p(13, 12, 1, 2, '#3a2a26');
    p(3, 9, 13, 3, '#b0372e'); p(2, 4, 3, 6, '#b0372e'); p(14, 7, 3, 3, '#b0372e'); p(2, 4, 1, 6, '#d8584c'); p(5, 8, 8, 1, '#6f5140'); p(3, 11, 13, 1, '#7d2520'); p(4, 2, 1, 1, '#fff'); p(12, 3, 1, 1, '#fff'); p(17, 5, 1, 1, '#fff'); p(9, 5, 1, 1, '#fff');
  }),
  'c4-raft': () => paint(20, 20, (p) => {
    p(0, 0, 20, 20, '#ffe2a0'); p(0, 9, 20, 11, '#2f8596'); p(12, 1, 4, 4, '#ffc23d'); for (let i = 0; i < 4; i++) p(2, 11 + i, 16, 1, i % 2 ? '#b98a50' : '#d6ab70'); p(2, 15, 16, 1, '#8a6440'); for (const x of [4, 10, 16]) p(x, 11, 1, 4, '#94693c');
    p(6, 7, 6, 4, '#c9a878'); p(5, 6, 8, 1, '#8d6a48'); p(6, 5, 6, 1, '#8d6a48'); p(8, 8, 2, 3, '#4a3428'); p(1, 17, 5, 1, '#6fb8c4'); p(11, 18, 7, 1, '#6fb8c4');
  }),
};
