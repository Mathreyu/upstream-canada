/** Every reach by name. Loading this file also adds each chapter's pixel pictures and music to the shared lists. */
import { ICON } from './kit.js';
import { MOOD } from './sound.js';
import r1535 from './reaches/1535.js';
import r1639 from './reaches/1639.js';
import today from './reaches/today.js';
import r1640 from './reaches/1640.js';
import r1666 from './reaches/1666.js';
import { r1701, r1709 } from './reaches/montreal.js';
import r1840 from './reaches/1840.js';
import * as c3 from '../chapters/3/scenes.js';
import * as c4 from '../chapters/4/scenes.js';
import * as c5 from '../chapters/5/scenes.js';
import * as c6 from '../chapters/6/scenes.js';
import * as c7 from '../chapters/7/scenes.js';
import * as c8 from '../chapters/8/scenes.js';

export const REACHES = { 1535: r1535, 1639: r1639, today, 1640: r1640, 1666: r1666, 1701: r1701, 1709: r1709, 1840: r1840 };
/** Two chapters must not use the same name for different things. */
const add = (to, from) => { for (const [k, v] of Object.entries(from)) { if (k in to) throw new Error(`"${k}" is already used by another chapter`); to[k] = v; } };
for (const c of [c3, c4, c5, c6, c7, c8]) { add(REACHES, c.REACHES); add(MOOD, c.MOODS); add(ICON, c.ICONS); }
