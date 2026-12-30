/**
 * The end of the trip: a landing on a quiet river in our time, at the end of a summer day. It is not one real place or event, and the words on the screen say so.
 * Only ordinary things of today: a wooden dock with lamps, three cabins with their lights on, a small fire with people around it, canoes pulled up on the shore.
 * No flag, crowd, sign or ceremony, and nothing marks who belongs to which group.
 */
import { bend, few, makeCanoe, smooth } from '../kit.js';
import { MOOD, cricket, loon } from '../sound.js';
import { home, people } from '../../chapters/8/parts.js';

const STOP = 74, DOCK = STOP + 5; // the dock is just past the place where the canoe comes to rest
MOOD.closing = { pace: 0.5, chords: [[43, 55, 59, 62, 69], [48, 55, 60, 64, 67], [40, 55, 59, 62, 66], [38, 54, 57, 62, 69]], line: [1, null, 2, null, 4, null, 3, null], voice: 'sine', air: (t, n) => { if (n % 4 < 2) cricket(t); if (n % 44 === 9) loon(t); } };

export default {
  len: 176, stop: STOP, side: -1, view: { from: [-5.5, 5.4, 12.5], look: [6.5, 3.6, -13] }, tall: { from: [-2.6, 6, 13], look: [9.5, 3.8, -11] }, // side -1: the canoe comes to rest beside the dock
  c: bend(4, 2, 1.1), w: () => 13, hill: 11, seed: 58, trees: 330, ever: 0.62, lamp: 16,
  clear: (x, s, side) => (side > 0 ? smooth(34, 24, Math.abs(s - 88)) : 0),
  leaf: ['#4f7f4a', '#6a9450', '#3f6f4a', '#8a9a4c'], spruce: '#1f4f4a',
  ground: ['#c49a78', '#6f8a52', '#8a9058', '#4f6048'], grass: ['#7f9a50', '#98a85a', '#5f8650', '#b8a868'],
  water: ['#1a2a5a', '#5a5a94', '#ffb890', '#8a7a78'], sky: ['#1f2f6e', '#7a6aa8', '#ffb07a'], sun: [-0.2, 0.055, '#ffb46a'], disc: 0.045,
  cloud: ['#ffc09a', '#6a5a94'], cover: 0.62, range: '#4a4a82', shafts: 0.2, lift: '#4a4478', light: ['#ffb888', 2.2, [-10, 6, 6]], fill: ['#a8a0d8', '#7a6a5a', 1.35], fog: '#e8a48c',
  build(p) {
    const { r, scene, B, G, X, Y, fire, drift } = p, at = (s, off) => { const x = X(s, off); return [x, Y(x, s), -s]; };
    /* the dock: planks from the shore to the canoe, on posts, with a lamp at each end */
    const x1 = X(DOCK, 1.6), x0 = r.c(DOCK) + 3.6, z = -DOCK, lamp = (x, y, q) => { B.rod([x, y, q], [x, y + 1.9, q], 0.06, '#4a3a34', 0.05).box(0.3, 0.07, 0.3, '#4a3a34', x, y + 2.24, q); G.box(0.2, 0.32, 0.2, '#ffcf7a', x, y + 1.9, q, { boost: 2.2 }); };
    for (let x = x0, i = 0; x < x1; x += 0.42, i++) B.box(0.39, 0.12, 2.1, ['#a07a54', '#8f6c4a', '#ad8860'][i % 3], x, 0.62, z); for (let x = x0 + 0.2; x < x1; x += 2.2) for (const q of [-0.95, 0.95]) B.rod([x, -1.4, z + q], [x, 1.05, z + q], 0.1, '#5f4636');
    lamp(x0 + 0.2, 0.74, z - 0.95); lamp(x1 - 1.2, 0.74, z - 0.95);
    /* cabins among the trees, and a path to the dock */
    [[72, 14.5, '#8a5a44', '#3f4458'], [87, 17, '#6f7f8a', '#4a3a44'], [101, 14.5, '#a08458', '#3f4f4a']].forEach(([s, off, wall, roof], i) => { const [x, y, q] = at(s, off); home(p, x, y - 0.1, q, { wall, roof, lit: true, w: 5.6, d: 4.8, turn: (i - 1) * 0.12 }); });
    fire(91.5, 5.6, true);
    people(p, [[89.4, 5.2, {}], [90.2, 7.4, {}], [93.8, 5.4, {}], [93.2, 7.6, {}], [91.4, 8.2, {}, 1.3], [DOCK + 0.4, -3.4 + 2.2, {}]].slice(0, 5));
    for (const [s, off, a, c] of [[84.6, 1.7, 1.15, '#2f7f5f'], [98.2, 1.8, 1.3, '#d8a040'], [100.6, 1.9, 1.15, '#35558a']]) { const m = makeCanoe(c, false), [x, y, q] = at(s, off); m.position.set(x, y + 0.05, q); m.rotation.y = a; scene.add(m); }
    drift(few(46), { colours: ['#fff2a0', '#ffe070'], size: 0.13, vel: [0.12, 0.05, 0.06], box: [44, 7, 44], sway: 2.2, glow: 1.7, blink: true });
  },
};
