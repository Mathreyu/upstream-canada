/** Chapter 5: the pictures, the music and the small pixel pictures of its stops, by reach name. */
import { paint } from '../../journey/kit.js';
import { bird, burst, creak, cricket, tone, wind } from '../../journey/sound.js';
import redriver from './redriver.js';
import carlton from './carlton.js';
import batoche from './batoche.js';
import canyon from './canyon.js';
import harbour from './harbour.js';
import school from './school.js';
import farms from './farms.js';

export const REACHES = { 'c5-1870': redriver, 'c5-1876': carlton, 'c5-batoche': batoche, 'c5-1885': canyon, 'c5-1904': harbour, 'c5-1907': school, 'c5-1911': farms };

/** A paddle wheel turning over, a steam engine's four soft puffs, a drop of rain. */
const splash = (t) => { for (let i = 0; i < 3; i++) burst(t + i * 0.24, { f: 620, to: 260, d: 0.16, g: 0.035 }); };
const puff = (t) => { for (let i = 0; i < 4; i++) burst(t + i * 0.27, { f: 420, to: 180, q: 0.8, d: 0.2, g: i ? 0.05 : 0.08 }); };
const drops = (t, n) => { for (let i = 0; i < 3; i++) burst(t + ((n * 0.31 + i * 0.17) % 0.45), { f: 3200 + ((n + i) % 4) * 500, to: 2100, q: 3, d: 0.035, g: 0.016 }); };
const horn = (t) => tone(98, t, { type: 'sine', a: 0.7, d: 3.2, g: 0.05, quiet: true, wet: 0.7 });

export const MOODS = {
  'c5-1870': { pace: 0.29, chords: [[43, 55, 62, 67, 71], [48, 55, 60, 67, 72], [50, 57, 62, 66, 69], [40, 55, 59, 64, 67]], line: [1, 2, 3, null, 4, 2, null, 3], voice: 'triangle', air: (t, n) => { if (n % 12 === 5) splash(t); if (n % 31 === 9) bird(t, n % 3); if (n % 44 === 20) creak(t); } },
  'c5-1876': { pace: 0.4, chords: [[45, 57, 60, 64, 69], [41, 53, 60, 65, 69], [48, 55, 60, 64, 67], [43, 55, 59, 62, 67]], line: [1, null, 2, null, 3, null, 2, 4], voice: 'triangle', air: (t, n) => { if (n % 13 === 4 || n % 29 === 11) bird(t, n % 2); if (n % 40 === 25) wind(t); } },
  'c5-batoche': { pace: 0.55, chords: [[40, 52, 55, 59, 64], [45, 52, 57, 60, 64], [43, 50, 55, 59, 62], [47, 54, 59, 62, 66]], line: [1, null, null, 3, null, null, 2, null], voice: 'sine', air: (t, n) => n % 12 === 5 && wind(t) },
  'c5-1885': { pace: 0.27, chords: [[45, 57, 61, 64, 69], [40, 56, 59, 64, 68], [42, 54, 57, 61, 66], [50, 57, 62, 66, 69]], line: [1, 1, 3, 2, 4, 3, null, 2], voice: 'triangle', air: (t, n) => { if (n % 4 === 0) puff(t); if (n % 90 === 40) for (const f of [440, 523]) tone(f, t, { type: 'sine', a: 0.08, d: 1.1, g: 0.03, quiet: true, wet: 0.8 }); } },
  'c5-1904': { pace: 0.54, chords: [[38, 53, 57, 62, 65], [36, 52, 55, 60, 64], [34, 50, 53, 58, 62], [33, 52, 57, 61, 64]], line: [2, null, null, 1, null, null, null, null], voice: 'sine', air: (t, n) => { drops(t, n); if (n % 52 === 18) horn(t); } },
  'c5-1907': { pace: 0.66, chords: [[41, 53, 60, 65, 68], [36, 51, 55, 60, 63], [37, 53, 56, 61, 65], [36, 52, 55, 60, 64]], line: [1, null, null, null, null, null, null, null], voice: 'sine', air: (t, n) => n % 16 === 8 && wind(t) },
  'c5-1911': { pace: 0.26, chords: [[46, 58, 62, 65, 70], [41, 57, 60, 65, 69], [43, 55, 58, 62, 67], [51, 58, 63, 67, 70]], line: [1, 3, 2, null, 4, 3, 2, null], voice: 'triangle', air: (t, n) => { if (n % 5 < 2) cricket(t); if (n % 16 === 0) puff(t); } },
};

export const ICONS = {
  'c5-steamer': () => paint(20, 20, (p) => { p(0, 0, 20, 20, '#a5d6ea'); p(0, 15, 20, 5, '#4d8a86'); p(2, 13, 14, 2, '#8f4436'); p(3, 10, 11, 3, '#f4efe2'); p(4, 7, 9, 2, '#f4efe2'); p(3, 9, 12, 1, '#b9a888'); p(5, 5, 3, 2, '#f4efe2'); p(5, 11, 2, 1, '#3b4a5c'); p(8, 11, 2, 1, '#3b4a5c'); p(11, 11, 2, 1, '#3b4a5c'); p(9, 2, 1, 5, '#2c2d34'); p(8, 1, 3, 1, '#2c2d34'); p(10, 0, 4, 1, '#ffffff'); p(15, 10, 4, 5, '#c92a24'); p(16, 11, 2, 3, '#f4efe2'); p(1, 17, 5, 1, '#9fd0cc'); p(10, 18, 6, 1, '#9fd0cc'); }),
  'c5-train': () => paint(20, 20, (p) => { p(0, 0, 20, 20, '#f2c27a'); p(0, 16, 20, 4, '#7a6a50'); p(0, 15, 20, 1, '#4a4448'); p(4, 8, 9, 4, '#3a3c46'); p(12, 5, 5, 7, '#a5402e'); p(11, 4, 7, 1, '#5a2a22'); p(13, 6, 3, 3, '#ffe9b0'); p(5, 4, 3, 4, '#23242a'); p(4, 3, 5, 2, '#23242a'); p(9, 6, 2, 2, '#c79a48'); p(3, 12, 14, 1, '#23242a'); p(1, 13, 3, 2, '#a5402e'); for (const x of [4, 8, 12]) { p(x, 12, 3, 3, '#5a2a22'); p(x + 1, 13, 1, 1, '#f2c27a'); } p(8, 0, 5, 2, '#ffffff'); p(12, 1, 5, 2, '#fff4e0'); }),
  'c5-elevator': () => paint(20, 20, (p) => { p(0, 0, 20, 20, '#7cc0e6'); p(0, 15, 20, 5, '#e2b341'); p(6, 6, 7, 10, '#a5402e'); p(5, 5, 9, 1, '#5a4a44'); p(6, 4, 7, 1, '#5a4a44'); p(8, 1, 3, 4, '#a5402e'); p(7, 1, 5, 1, '#5a4a44'); p(9, 2, 1, 1, '#3b4a5c'); p(11, 6, 2, 10, '#7f2f22'); p(2, 11, 4, 5, '#8f382a'); p(1, 10, 6, 1, '#5a4a44'); p(3, 13, 2, 3, '#33262a'); p(14, 15, 6, 1, '#6b5240'); for (let x = 0; x < 20; x += 3) p(x, 17, 1, 3, '#c08f28'); }),
};
