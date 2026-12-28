/**
 * 1640, the town of the 1639 reach again, at the end of autumn. A hard stop: quiet, nothing to collect.
 * The town is the same on purpose: same houses, all in use, nobody sick, nothing burnt. No source read so far says how it looked that year.
 * Only the season, the light and the sound change. The cards say what happened.
 */
import r1639, { town } from './1639.js';

export default {
  ...r1639,
  view: { from: [-6, 6, 13], look: [13, 4.2, -14] },
  leaf: ['#8a6238', '#a3703a', '#6f5636', '#b08444', '#7d6242'], spruce: '#28503f', trees: 420, ever: 0.34,
  ground: ['#a8946e', '#8f8350', '#9a8450', '#5c5236'], grass: ['#a8935a', '#8f8350', '#b89f66', '#7d7446'],
  water: ['#16303f', '#3d6472', '#d8b48c', '#7f7458'], sky: ['#3b4a6e', '#8793a8', '#dcb48e'], sun: [-0.3, 0.09, '#f6c48a'], disc: 0.038,
  cloud: ['#c9b4a8', '#6b6a80'], cover: 0.56, range: '#4d566e', shafts: 0.1, lift: '#54546c', light: ['#f0bd8c', 2.1, [-10, 7, 8]], fill: ['#a8b2c4', '#6e5c44', 1.45], fog: '#c4a590',
  build: (parts) => town(parts, true),
};
