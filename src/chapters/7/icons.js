/** The stickers of chapter 7: a light bulb and an airliner. No names, no company marks. */
import { paint } from '../../journey/kit.js';
export const ICONS = {
  'c7-bulb': () => paint(20, 20, (p) => { p(0, 0, 20, 20, '#2b4a78'); for (const [x, y, w, h] of [[2, 8, 2, 1], [16, 8, 2, 1], [9, 0, 2, 2], [3, 3, 1, 1], [16, 3, 1, 1], [4, 13, 1, 1], [15, 13, 1, 1]]) p(x, y, w, h, '#ffe9a8'); p(7, 3, 6, 9, '#ffd24a'); p(6, 4, 8, 6, '#ffd24a'); p(7, 4, 2, 4, '#fff4c8'); p(8, 12, 4, 1, '#ffb52e'); p(9, 8, 1, 4, '#a8621c'); p(10, 7, 1, 5, '#a8621c'); p(8, 13, 4, 1, '#c9ccd2'); p(8, 14, 4, 1, '#8f949c'); p(8, 15, 4, 1, '#c9ccd2'); p(9, 16, 2, 1, '#5a5f68'); }),
  'c7-plane': () => paint(20, 20, (p) => { p(0, 0, 20, 20, '#7cc4ec'); p(1, 15, 7, 2, '#ffffff'); p(12, 3, 6, 2, '#ffffff'); p(2, 9, 15, 3, '#ffffff'); p(17, 10, 2, 2, '#ffffff'); p(2, 11, 15, 1, '#d6322c'); p(1, 4, 2, 6, '#d6322c'); p(3, 6, 1, 3, '#d6322c'); for (let x = 5; x < 16; x += 2) p(x, 9, 1, 1, '#35506a'); p(8, 12, 5, 1, '#c4ccd4'); p(6, 13, 5, 1, '#c4ccd4'); p(5, 14, 3, 1, '#c4ccd4'); p(10, 13, 3, 1, '#5a6470'); }),
};
