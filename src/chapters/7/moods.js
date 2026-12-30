/** Music and small sounds of chapter 7, all made from tone and burst in sound.js. No borrowed melodies. */
import { bird, burst, tone, wind } from '../../journey/sound.js';

const rush = (t) => burst(t, { f: 700, to: 420, q: 0.6, d: 1.6, g: 0.07 }); // water over the dam
const hum = (t) => tone(120, t, { type: 'sine', a: 0.7, d: 1.6, g: 0.02, quiet: true, wet: 0 }); // machines behind a wall
const plane = (t) => burst(t, { f: 180, to: 520, q: 0.8, d: 4.5, g: 0.09 }); // a jet, far away
const gull = (t, k) => { for (let i = 0; i < 2 + k; i++) tone(1300, t + i * 0.28, { type: 'triangle', a: 0.03, d: 0.18, g: 0.016, quiet: true, wet: 0.5, bend: [[0.08, 1500], [0.2, 1050]] }); };
const drops = (t, n) => { for (let i = 0; i < 2; i++) burst(t + ((n * 0.37 + i * 0.13) % 0.25), { f: 5200 - (n % 5) * 500, to: 3000, q: 3, d: 0.03, g: 0.035 }); };
const bell = (t) => { for (const [k, g] of [[1, 0.05], [2.4, 0.02], [3, 0.012]]) tone(196 * k, t, { type: 'sine', a: 0.01, d: 3.4 / k, g, quiet: true, wet: 0.5 }); }; // one stroke of a big bell
const goose = (t, k) => { for (let i = 0; i < 1 + k; i++) tone(560 + k * 40, t + i * 0.21, { type: 'sawtooth', a: 0.02, d: 0.12, g: 0.009, quiet: true, wet: 0.5, bend: [[0.05, 720], [0.13, 520]] }); };
const step = (t) => burst(t, { f: 1500, to: 700, q: 1.4, d: 0.09, g: 0.05 }); // feet on snow

const fair = (t, n) => { for (let i = 0; i < 3; i++) burst(t + i * 0.17 + (n % 3) * 0.05, { f: 520 + ((n * 7 + i * 5) % 6) * 90, to: 380, q: 2.4, d: 0.3, g: 0.022 }); }; // many voices, far away
const rail = (t) => burst(t, { f: 300, to: 460, q: 2.2, d: 2.4, g: 0.045 }); // the small train goes by
const pump = (t) => { burst(t, { f: 150, to: 95, q: 2, d: 0.7, g: 0.07 }); tone(74, t + 0.35, { type: 'sine', a: 0.05, d: 0.5, g: 0.03, quiet: true, wet: 0.2 }); }; // a slow machine that turns
const play = (t, k) => { for (let i = 0; i < 2; i++) tone(880 + ((k * 5 + i * 3) % 4) * 110, t + i * 0.2, { type: 'triangle', a: 0.02, d: 0.14, g: 0.012, quiet: true, wet: 0.5, bend: [[0.09, 1080 + k * 40]] }); }; // children, some way off

const swallow = (t, k) => { for (let i = 0; i < 3 + k; i++) tone(2600 + ((k * 3 + i * 5) % 4) * 260, t + i * 0.09, { type: 'sine', a: 0.01, d: 0.06, g: 0.012, quiet: true, wet: 0.5, bend: [[0.05, 3100 + k * 90]] }); }; // a small bird, some way off
const rise = (t) => burst(t, { f: 420, to: 260, q: 1.3, d: 1.1, g: 0.06 }); // water on a new shore
const blast = (t) => { for (const [f, g] of [[82, 0.05], [123, 0.03], [165, 0.014]]) tone(f, t, { type: 'triangle', a: 0.25, d: 2.4, g, quiet: true, wet: 0.7 }); }; // a ship's horn
const steel = (t) => { for (const [k, g] of [[1, 0.02], [2.76, 0.009], [5.4, 0.004]]) tone(310 * k, t, { type: 'sine', a: 0.003, d: 1.1 / k, g, quiet: true, wet: 0.6 }); }; // the bridge takes the load

export const MOODS = {
  'c7-1958': { pace: 0.62, chords: [[41, 53, 57, 60, 67], [38, 53, 57, 62, 64], [46, 53, 58, 62, 69], [43, 55, 58, 62, 65]], line: [2, null, null, null, null, null, 3, null], voice: 'sine', air: (t, n) => { if (n % 5 === 1) rise(t); if (n % 23 === 9) swallow(t, n % 3); } },
  'c7-1962': { pace: 0.28, chords: [[48, 60, 64, 67, 71], [45, 57, 60, 64, 69], [41, 57, 60, 65, 69], [43, 59, 62, 65, 71]], line: [1, null, 3, 2, 4, 3, null, 2], voice: 'triangle', air: (t, n) => { if (n % 27 === 6) bird(t, n % 2); } },
  'c7-1963': { pace: 0.33, chords: [[40, 55, 59, 64, 67], [45, 57, 60, 64, 69], [50, 57, 62, 66, 69], [43, 55, 59, 62, 67]], line: [1, 1, 3, null, 2, 2, 4, null], voice: 'triangle', air: (t, n) => { if (n % 4 === 0) rush(t); if (n % 8 === 3) hum(t); } },
  'c7-1967expo': { pace: 0.22, chords: [[48, 55, 64, 67, 72], [53, 60, 65, 69, 74], [50, 57, 62, 65, 69], [43, 55, 59, 65, 71]], line: [1, 3, 2, 4, 3, null, 4, 2], voice: 'triangle', air: (t, n) => { if (n % 5 === 2) fair(t, n); if (n % 56 === 24) rail(t); } },
  'c7-1967': { pace: 0.24, chords: [[53, 60, 65, 69, 72], [50, 57, 62, 65, 69], [46, 58, 62, 65, 70], [48, 58, 64, 67, 72]], line: [1, 2, 3, 4, null, 4, 3, null], voice: 'triangle', air: (t, n) => { if (n % 96 === 20) plane(t); if (n % 41 === 9) gull(t, n % 2); } },
  'c7-1970': { pace: 0.6, chords: [[40, 52, 55, 59, 64], [36, 52, 55, 60, 64], [45, 52, 57, 60, 64], [47, 54, 57, 62, 66]], line: [2, null, null, null, null, 1, null, null], voice: 'sine', air: (t, n) => n % 13 === 5 && wind(t) },
  'c7-1973': { pace: 0.42, chords: [[45, 57, 61, 64, 68], [42, 54, 57, 61, 66], [50, 57, 62, 66, 69], [40, 56, 59, 64, 68]], line: [1, null, 3, null, 4, null, 2, null], voice: 'triangle', air: (t, n) => { if (n % 19 === 4) wind(t); if (n % 32 > 27) step(t); } },
  'c7-1980': { pace: 0.45, chords: [[40, 52, 59, 62, 67], [45, 52, 57, 60, 67], [38, 50, 57, 62, 65], [43, 50, 59, 62, 69]], line: [2, null, 1, null, 3, 4, null, null], voice: 'triangle', air: (t, n) => { if (n % 6 === 0) pump(t); if (n % 31 === 17) wind(t); } },
  'c7-1982': { pace: 0.3, chords: [[43, 55, 59, 62, 69], [40, 55, 59, 64, 67], [48, 55, 60, 64, 71], [50, 57, 60, 66, 69]], line: [1, null, 2, 4, null, 3, 2, null], voice: 'triangle', air: (t, n) => { drops(t, n); if (n % 64 === 16) bell(t); } },
  'c7-1988': { pace: 0.26, chords: [[44, 56, 60, 63, 67], [41, 56, 60, 63, 68], [49, 56, 61, 65, 68], [51, 58, 61, 65, 67]], line: [1, 2, null, 2, 4, null, 3, null], voice: 'triangle', air: (t, n) => { if (n % 61 === 12) blast(t); if (n % 17 === 6) steel(t); if (n % 33 === 20) gull(t, n % 2); } },
  'c7-1995': { pace: 0.38, chords: [[46, 58, 62, 65, 69], [43, 58, 62, 67, 70], [51, 58, 63, 67, 70], [41, 57, 60, 65, 69]], line: [1, 3, null, 4, null, 3, 2, null], voice: 'triangle', air: (t, n) => { if (n % 9 === 2 || n % 14 === 5) goose(t, n % 3); } },
  'c7-1997': { pace: 0.27, chords: [[52, 59, 64, 68, 71], [49, 56, 61, 64, 68], [45, 57, 61, 64, 71], [47, 54, 59, 63, 66]], line: [4, 3, null, 2, 4, null, 3, 1], voice: 'triangle', air: (t, n) => { if (n % 11 === 4) play(t, n % 4); if (n % 32 > 28) step(t); } },
};
