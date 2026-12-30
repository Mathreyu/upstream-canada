/** Chapter 6: the pictures, the music and the small pixel pictures of its stops, by reach name. */
import { r1914, r1915, r1916, r1941 } from './harbours.js';
import { r1917, r1931 } from './cities.js';
import { r1922 } from './toronto.js';
import { r1939, r1942, r1948 } from './coast.js';
import { r1945 } from './holland.js';
import { MOODS } from './moods.js';
import { paint } from '../../journey/kit.js';
export const REACHES = { 'c6-1914': r1914, 'c6-1915': r1915, 'c6-1916': r1916, 'c6-1917': r1917, 'c6-1922': r1922, 'c6-1931': r1931, 'c6-1939': r1939, 'c6-1941': r1941, 'c6-1942': r1942, 'c6-1945': r1945, 'c6-1948': r1948 };
export { MOODS };
export const ICONS = {
  /** A small glass bottle with a grey rubber stopper, a plain label and clear liquid. */
  'c6-vial': () => paint(20, 20, (p) => {
    p(0, 0, 20, 20, '#f2c46a'); p(0, 17, 20, 3, '#c8803c'); p(7, 1, 6, 3, '#5a6470'); p(7, 1, 6, 1, '#7c8894'); p(8, 4, 4, 2, '#c8e6ee'); p(6, 6, 8, 1, '#c8e6ee'); p(5, 7, 10, 11, '#24506a'); p(6, 7, 8, 10, '#dff4f8'); p(6, 9, 8, 8, '#8fd0de'); p(6, 7, 1, 10, '#ffffff'); p(6, 11, 8, 4, '#fbf6e8'); p(7, 12, 6, 1, '#c8803c'); p(7, 13, 4, 1, '#d8c8a4'); p(13, 9, 1, 8, '#5fa8bc');
  }),
  /** An orange flower with a pointed cup, a stem and two long leaves. */
  'c6-tulip': () => paint(20, 20, (p) => {
    p(0, 0, 20, 20, '#a8d8ee'); p(0, 17, 20, 3, '#7a9c4a'); p(9, 9, 2, 9, '#4f8a3c'); p(5, 11, 2, 5, '#5fa048'); p(6, 13, 2, 4, '#5fa048'); p(7, 15, 2, 3, '#4f8a3c'); p(13, 10, 2, 5, '#5fa048'); p(12, 13, 2, 4, '#5fa048'); p(11, 15, 2, 3, '#4f8a3c');
    p(6, 3, 8, 6, '#f08a24'); p(7, 9, 6, 1, '#d8701a'); p(6, 1, 2, 2, '#f08a24'); p(9, 1, 2, 2, '#ffb04a'); p(12, 1, 2, 2, '#f08a24'); p(9, 3, 2, 6, '#ffb04a'); p(12, 3, 2, 6, '#d8701a');
  }),
  /** A yellow fishing dory with a green edge, on blue water. */
  'c6-dory': () => paint(20, 20, (p) => {
    p(0, 0, 20, 20, '#bfe3f0'); p(0, 13, 20, 7, '#24789c'); p(1, 7, 3, 2, '#3f7a54'); p(16, 7, 3, 2, '#3f7a54'); p(3, 9, 14, 1, '#3f7a54'); p(2, 9, 2, 2, '#e0b03c'); p(16, 9, 2, 2, '#e0b03c'); p(3, 10, 14, 3, '#e0b03c'); p(4, 13, 12, 2, '#c4922c'); p(6, 8, 8, 1, '#8a6a48'); p(8, 4, 1, 6, '#c9a878'); p(12, 5, 1, 5, '#c9a878'); p(2, 16, 5, 1, '#5fb3c6'); p(11, 17, 6, 1, '#5fb3c6');
  }),
};
